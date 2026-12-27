import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  AVATAR_OPTIONS,
  BOARD_HALF,
  BOARD_TILES,
  DISTRICTS,
  TILE_SPACING,
  getTileWorldPos,
} from './boardData';
import type { AvatarId, DistrictId, PlayerState, PropertyState } from './types';
import { warmupShaders } from './shaderWarmup';

interface TokenVisual {
  playerId: string;
  root: THREE.Group;
  model: THREE.Object3D;
  shadow: THREE.Mesh;
  currentPos: THREE.Vector3;
  baseY: number;
  hopT: number;
  hopActive: boolean;
  hopStart: THREE.Vector3;
  hopEnd: THREE.Vector3;
  idlePhase: number;
}

interface BuildingSlot {
  tileIndex: number;
  anchor: THREE.Group;
  currentTier: number;
  mesh: THREE.Object3D | null;
  popTimer: number;
  ownerMarker: THREE.Mesh;
  blockadeRing: THREE.Mesh;
}

interface DieAnim {
  mesh: THREE.Group;
  shadow: THREE.Mesh;
  halfHeight: number;
  active: boolean;
  t: number;
  duration: number;
  vel: THREE.Vector3;
  angVel: THREE.Vector3;
  targetQuat: THREE.Quaternion;
  settleStartQuat: THREE.Quaternion;
  settling: boolean;
  value: number;
}

interface WildcardDisplaySlot {
  floatingCard: THREE.Mesh;
  cardMat: THREE.MeshStandardMaterial;
  variant: 'purple' | 'lime';
  baseY: number;
  phase: number;
  baseRotZ: number;
}

const BOARD_COURTYARD_Y = 0.125;
const DIE_FACE_QUATS: Record<number, THREE.Quaternion> = {
  1: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 0)),
  6: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, 0)),
  2: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0)),
  5: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)),
  3: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)),
  4: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)),
};

export class BoardScene {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly loader = new GLTFLoader();
  private readonly avatarTemplates = new Map<AvatarId, THREE.Object3D>();
  private readonly buildingTemplates = new Map<1 | 2 | 3, THREE.Object3D>();
  private dieTemplate: THREE.Object3D | null = null;
  private centerpieceMesh: THREE.Object3D | null = null;
  private centerOrbitRing: THREE.Object3D | null = null;
  private readonly wildcardDisplays: WildcardDisplaySlot[] = [];

  private readonly tokens = new Map<string, TokenVisual>();
  private readonly buildingSlots = new Map<number, BuildingSlot>();
  private readonly diceAnims: DieAnim[] = [];
  private readonly tileHighlightMesh: THREE.Mesh;
  private readonly contactShadowMat: THREE.ShaderMaterial;
  private readonly tmpMat4 = new THREE.Matrix4();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpAxis = new THREE.Vector3();

  // Camera state
  private camTargetPos = new THREE.Vector3(0, 17.5, 13.5);
  private camTargetLook = new THREE.Vector3(0, 0, 0.5);
  private camCurrentLook = new THREE.Vector3(0, 0, 0.5);
  private camMode: 'overview' | 'follow' | 'title' | 'focus_tile' = 'title';
  private followPlayerId: string | null = null;
  private focusTileIndex: number | null = null;
  private dragYawOffset = 0;
  private dragPitchOffset = 0;
  private isDragging = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private elapsed = 0;
  private slowMovements = false;

  private readonly onTileClick?: (tileIndex: number) => void;
  private readonly tilePickMeshes: THREE.Mesh[] = [];
  private readonly tileTopMaterials: Array<{ index: number; mat: THREE.MeshStandardMaterial }> = [];
  private courtMat: THREE.MeshStandardMaterial | null = null;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();

  constructor(canvas: HTMLCanvasElement, onTileClick?: (tileIndex: number) => void) {
    this.onTileClick = onTileClick;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#121216');
    this.scene.fog = new THREE.FogExp2('#121216', 0.015);

    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 90);
    this.camera.position.set(0, 17.5, 13.5);
    this.camera.lookAt(0, 0, 0.5);

    // Contact shadow shader material (reused across all tokens)
    this.contactShadowMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      uniforms: { uOpacity: { value: 0.52 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float alpha = (1.0 - smoothstep(0.15, 1.0, d)) * uOpacity;
          gl_FragColor = vec4(0.02, 0.02, 0.05, alpha);
        }
      `,
    });

    // Active tile neon highlight frame
    const hlGeo = new THREE.RingGeometry(0.86, 1.02, 4);
    hlGeo.rotateX(-Math.PI / 2);
    hlGeo.rotateY(Math.PI / 4);
    const hlMat = new THREE.MeshBasicMaterial({
      color: '#C1FC32',
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
    });
    this.tileHighlightMesh = new THREE.Mesh(hlGeo, hlMat);
    this.tileHighlightMesh.position.y = 0.27;
    this.tileHighlightMesh.visible = false;
    this.scene.add(this.tileHighlightMesh);

    this.setupLighting();
    this.setupStudioBackdrop();
    this.buildBoardBase();
    this.bindInput(canvas);
    this.handleResize();

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight('#f2f6ff', '#2a2038', 1.35);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#fff8eb', 2.4);
    key.position.set(11, 22, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 4;
    key.shadow.camera.far = 45;
    const d = 12.5;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    // Opposite electric purple rim fill
    const rim = new THREE.DirectionalLight('#7E50B5', 0.95);
    rim.position.set(-14, 10, -10);
    this.scene.add(rim);
  }

  private setupStudioBackdrop(): void {
    const floorGeo = new THREE.PlaneGeometry(70, 70);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#0d0d11',
      roughness: 0.92,
      metalness: 0.05,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.35;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  private drawFourPointStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, innerR: number): void {
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.quadraticCurveTo(cx + innerR, cy - innerR, cx + outerR, cy);
    ctx.quadraticCurveTo(cx + innerR, cy + innerR, cx, cy + outerR);
    ctx.quadraticCurveTo(cx - innerR, cy + innerR, cx - outerR, cy);
    ctx.quadraticCurveTo(cx - innerR, cy - innerR, cx, cy - outerR);
    ctx.closePath();
    ctx.fill();
  }

  private drawStarburst(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, innerR: number, spikes = 8): void {
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  private drawWireGlobe(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx - r * 0.86, cy - r * 0.48);
    ctx.lineTo(cx + r * 0.86, cy - r * 0.48);
    ctx.moveTo(cx - r * 0.86, cy + r * 0.48);
    ctx.lineTo(cx + r * 0.86, cy + r * 0.48);
    ctx.stroke();
    ctx.restore();
  }

  private drawOrbitStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.35);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.22, r * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(0.35);
    ctx.fillStyle = color;
    this.drawFourPointStar(ctx, 0, 0, r * 0.78, r * 0.16);
    ctx.restore();
  }

  private drawDiamondEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx + r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx + r, cy - r * 0.1);
    ctx.lineTo(cx, cy + r * 0.95);
    ctx.lineTo(cx - r, cy - r * 0.1);
    ctx.closePath();
    ctx.fillStyle = 'rgba(193, 252, 50, 0.14)';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy - r * 0.1);
    ctx.lineTo(cx + r, cy - r * 0.1);
    ctx.moveTo(cx - r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx - r * 0.3, cy - r * 0.1);
    ctx.lineTo(cx, cy + r * 0.95);
    ctx.lineTo(cx + r * 0.3, cy - r * 0.1);
    ctx.lineTo(cx + r * 0.65, cy - r * 0.65);
    ctx.stroke();
    ctx.restore();
  }

  private drawRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /**
   * Generates a clean, minimal Y2K sketch courtyard mat so the center of the board
   * stays calm, readable, and unobstructed for the 3D dice and centerpiece.
   */
  private createCourtyardTexture(): THREE.CanvasTexture {
    const size = 1024;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;

    // Clean matte dark ink background
    ctx.fillStyle = '#131318';
    ctx.fillRect(0, 0, size, size);

    // Subtle radial spotlight vignette
    const rad = ctx.createRadialGradient(size / 2, size / 2, 60, size / 2, size / 2, size * 0.56);
    rad.addColorStop(0, 'rgba(126, 80, 181, 0.10)');
    rad.addColorStop(0.55, 'rgba(19, 19, 24, 0)');
    rad.addColorStop(1, 'rgba(8, 8, 12, 0.38)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    // Very calm, sparse dot matrix
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    for (let y = 64; y <= size - 64; y += 64) {
      for (let x = 64; x <= size - 64; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Minimal outer double frame
    ctx.strokeStyle = 'rgba(126, 80, 181, 0.45)';
    ctx.lineWidth = 3;
    this.drawRoundRect(ctx, 42, 42, size - 84, size - 84, 34);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1.5;
    this.drawRoundRect(ctx, 64, 64, size - 128, size - 128, 22);
    ctx.stroke();

    // Minimal Y2K 4-point stars in each corner
    const corners = [
      [104, 104],
      [size - 104, 104],
      [104, size - 104],
      [size - 104, size - 104],
    ];
    for (let i = 0; i < corners.length; i++) {
      const [cx, cy] = corners[i];
      ctx.fillStyle = i % 2 === 0 ? 'rgba(193, 252, 50, 0.72)' : 'rgba(126, 80, 181, 0.85)';
      this.drawFourPointStar(ctx, cx, cy, 18, 4);
    }

    // Clean concentric center ring around pedestal
    ctx.strokeStyle = 'rgba(193, 252, 50, 0.24)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 195, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([12, 14]);
    ctx.strokeStyle = 'rgba(126, 80, 181, 0.45)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 232, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Subtle cardinal ticks on the center ring
    ctx.strokeStyle = 'rgba(193, 252, 50, 0.45)';
    ctx.lineWidth = 3;
    const dirs = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ];
    for (const [dx, dy] of dirs) {
      ctx.beginPath();
      ctx.moveTo(size / 2 + dx * 204, size / 2 + dy * 204);
      ctx.lineTo(size / 2 + dx * 246, size / 2 + dy * 246);
      ctx.stroke();
    }

    // Tasteful minimal watermark text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.font = 'bold 34px "SpaceMono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('KIRAKU', size / 2, 128);
    ctx.fillText('BOARD GAME', size / 2, size - 124);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private createWildcardCardTexture(variant: 'purple' | 'lime'): THREE.CanvasTexture {
    const w = 384;
    const h = 512;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d')!;

    const isPurple = variant === 'purple';
    const primary = isPurple ? '#7E50B5' : '#C1FC32';
    const accent = isPurple ? '#C1FC32' : '#7E50B5';
    const inkText = isPurple ? '#FFFFFF' : '#121214';

    // Card dark Y2K base
    ctx.fillStyle = '#15151e';
    ctx.fillRect(0, 0, w, h);

    // Subtle dot grid
    ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
    for (let y = 24; y < h; y += 28) {
      for (let x = 24; x < w; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Thick neon outer frame
    ctx.strokeStyle = primary;
    ctx.lineWidth = 14;
    this.drawRoundRect(ctx, 14, 14, w - 28, h - 28, 28);
    ctx.stroke();

    // Inner dashed sketch border
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    this.drawRoundRect(ctx, 34, 34, w - 68, h - 68, 18);
    ctx.stroke();
    ctx.restore();

    // Top sticker header pill
    ctx.fillStyle = primary;
    this.drawRoundRect(ctx, 52, 54, w - 104, 58, 16);
    ctx.fill();
    ctx.strokeStyle = '#121214';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = inkText;
    ctx.font = 'bold 28px "SpaceMono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('WILDCARD', w / 2, 84);

    // Center emblem
    if (isPurple) {
      ctx.fillStyle = primary;
      this.drawStarburst(ctx, w / 2, 236, 94, 46, 10);
      ctx.fillStyle = accent;
      this.drawFourPointStar(ctx, w / 2, 236, 56, 13);
    } else {
      ctx.fillStyle = accent;
      this.drawStarburst(ctx, w / 2, 236, 94, 46, 10);
      ctx.fillStyle = primary;
      this.drawFourPointStar(ctx, w / 2, 236, 56, 13);
    }

    // Corner sparkles
    ctx.fillStyle = accent;
    this.drawFourPointStar(ctx, 64, 152, 14, 3.2);
    this.drawFourPointStar(ctx, w - 64, 326, 14, 3.2);

    // Bottom title & barcode
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px "LilitaOne", sans-serif';
    ctx.fillText(isPurple ? 'CHAOS DECK' : 'EVENT DECK', w / 2, 378);

    // Mini barcode
    const barW = [6, 3, 8, 4, 3, 9, 4, 7, 3, 6, 4, 8];
    let bx = w / 2 - 78;
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    for (const bw of barW) {
      ctx.fillRect(bx, 412, bw, 36);
      bx += bw + 6;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private buildWildcardDisplays(): void {
    const configs: Array<{ x: number; z: number; yaw: number; variant: 'purple' | 'lime'; phase: number }> = [
      { x: -3.1, z: -0.2, yaw: 0.24, variant: 'purple', phase: 0 },
      { x: 3.1, z: -0.2, yaw: -0.24, variant: 'lime', phase: Math.PI },
    ];

    for (const cfg of configs) {
      const group = new THREE.Group();
      group.position.set(cfg.x, BOARD_COURTYARD_Y, cfg.z);
      group.rotation.y = cfg.yaw;

      const accentColor = cfg.variant === 'purple' ? '#7E50B5' : '#C1FC32';

      // Dark beveled display tray
      const trayGeo = new THREE.BoxGeometry(1.62, 0.14, 2.08);
      const trayMat = new THREE.MeshStandardMaterial({
        color: '#191924',
        roughness: 0.5,
        metalness: 0.22,
      });
      const tray = new THREE.Mesh(trayGeo, trayMat);
      tray.position.y = 0.07;
      tray.castShadow = true;
      tray.receiveShadow = true;
      group.add(tray);

      // Neon rim strip around display tray
      const rimGeo = new THREE.BoxGeometry(1.7, 0.055, 2.16);
      const rimMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.55,
        roughness: 0.35,
        metalness: 0.15,
      });
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.y = 0.04;
      group.add(rim);

      // Stacked 3D card deck (5 thin staggered card slabs)
      const deckCardGeo = new THREE.BoxGeometry(1.24, 0.042, 1.66);
      const edgeMatA = new THREE.MeshStandardMaterial({ color: '#262634', roughness: 0.55 });
      const edgeMatB = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.28,
        roughness: 0.4,
      });
      for (let layer = 0; layer < 5; layer++) {
        const slab = new THREE.Mesh(deckCardGeo, layer % 2 === 0 ? edgeMatA : edgeMatB);
        slab.position.set((layer - 2) * 0.012, 0.165 + layer * 0.046, (layer - 2) * 0.01);
        slab.rotation.y = (layer - 2) * 0.025;
        slab.castShadow = true;
        slab.receiveShadow = true;
        group.add(slab);
      }

      // Floating hero 3D Wildcard display card hovering above the stack
      const cardTex = this.createWildcardCardTexture(cfg.variant);
      const cardFaceMat = new THREE.MeshStandardMaterial({
        map: cardTex,
        roughness: 0.38,
        metalness: 0.1,
      });
      const cardSideMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.45,
        roughness: 0.35,
      });
      const cardGeo = new THREE.BoxGeometry(1.3, 0.055, 1.74);
      const cardMats = [cardSideMat, cardSideMat, cardFaceMat, cardFaceMat, cardSideMat, cardSideMat];
      const floatingCard = new THREE.Mesh(cardGeo, cardMats);
      const baseY = 0.72;
      floatingCard.position.set(0, baseY, 0);
      floatingCard.rotation.x = 0.28; // tilted gently toward the camera for crisp readability
      floatingCard.rotation.z = cfg.variant === 'purple' ? -0.08 : 0.08;
      floatingCard.castShadow = true;
      group.add(floatingCard);

      this.scene.add(group);
      this.wildcardDisplays.push({
        floatingCard,
        cardMat: cardFaceMat,
        variant: cfg.variant,
        baseY,
        phase: cfg.phase,
        baseRotZ: floatingCard.rotation.z,
      });
    }
  }

  private createTileCanvasTexture(tileIdx: number): THREE.CanvasTexture {
    const tile = BOARD_TILES[tileIdx];
    const isCorner = tile.index % 6 === 0;
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d')!;

    if (isCorner) {
      // ============================================================
      // DISTINCT CORNER SQUARE LAND DESIGN (Full-frame Y2K Badge)
      // ============================================================
      const bgTint =
        tile.kind === 'start' || tile.kind === 'market'
          ? '#18210f'
          : tile.kind === 'perk'
            ? '#1c1428'
            : '#1d1d24';
      ctx.fillStyle = bgTint;
      ctx.fillRect(0, 0, size, size);

      // Radial glow behind emblem
      const glow = ctx.createRadialGradient(size / 2, 190, 20, size / 2, 190, 210);
      glow.addColorStop(0, tile.color === '#FFFFFF' ? 'rgba(255,255,255,0.16)' : `${tile.color}33`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      // Outer thick accent frame + inner dashed sketch frame
      ctx.strokeStyle = tile.color;
      ctx.lineWidth = 14;
      this.drawRoundRect(ctx, 16, 16, size - 32, size - 32, 34);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([16, 12]);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 3;
      this.drawRoundRect(ctx, 38, 38, size - 76, size - 76, 20);
      ctx.stroke();
      ctx.restore();

      // Corner accent ticks
      ctx.fillStyle = tile.color;
      this.drawFourPointStar(ctx, 68, 68, 16, 3.5);
      this.drawFourPointStar(ctx, size - 68, 68, 16, 3.5);

      // Distinct custom Y2K emblem per corner
      if (tile.kind === 'start') {
        ctx.fillStyle = '#C1FC32';
        this.drawFourPointStar(ctx, size / 2, 168, 72, 16);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(size / 2, 168, 92, 36, -0.32, 0, Math.PI * 2);
        ctx.stroke();
      } else if (tile.kind === 'perk') {
        this.drawOrbitStar(ctx, size / 2, 168, 64, '#C1FC32');
      } else if (tile.kind === 'lounge') {
        this.drawWireGlobe(ctx, size / 2, 168, 60, '#FFFFFF');
      } else {
        this.drawDiamondEmblem(ctx, size / 2, 168, 62, '#C1FC32');
      }

      // Bold angled sticker plate for corner title
      ctx.save();
      ctx.translate(size / 2, 316);
      ctx.rotate(-0.04);
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, -184, -44, 368, 88, 22);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#121214';
      ctx.stroke();

      ctx.fillStyle = tile.color === '#7E50B5' ? '#FFFFFF' : '#121214';
      ctx.font = 'bold 50px "LilitaOne", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tile.shortName, 0, 3);
      ctx.restore();

      // Corner reward pill at bottom
      const subText =
        tile.kind === 'start'
          ? '+$400 & +5% DIST'
          : tile.kind === 'perk'
            ? 'PICK 1 PERK'
            : tile.kind === 'market'
              ? '+$200 DIVIDEND'
              : '+$150 REST GRANT';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px "SpaceMono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(subText, size / 2, 424);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    }

    // ============================================================
    // SIDE PROPERTY & SPECIAL LANDS (Sleek Y2K Streetwear Deed Card)
    // ============================================================
    ctx.fillStyle = '#15151c';
    ctx.fillRect(0, 0, size, size);

    // Subtle diagonal dot texture
    ctx.fillStyle = 'rgba(255,255,255,0.032)';
    for (let y = 32; y < size; y += 36) {
      for (let x = 32; x < size; x += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp outer card frame
    ctx.strokeStyle = '#2d2d3d';
    ctx.lineWidth = 10;
    this.drawRoundRect(ctx, 10, 10, size - 20, size - 20, 26);
    ctx.stroke();

    // Inner subtle accent hairline
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 2.5;
    this.drawRoundRect(ctx, 26, 26, size - 52, size - 52, 18);
    ctx.stroke();

    const darkTextOnHeader = tile.color !== '#7E50B5';

    if (tile.kind === 'property') {
      // Top rounded district header banner
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, 28, 28, size - 56, 108, 18);
      ctx.fill();
      ctx.strokeStyle = '#121214';
      ctx.lineWidth = 6;
      ctx.stroke();

      // Tiny Y2K 4-point star on left of header
      ctx.fillStyle = darkTextOnHeader ? '#121214' : '#C1FC32';
      this.drawFourPointStar(ctx, 74, 82, 18, 4);

      // Price tag centered in header
      ctx.fillStyle = darkTextOnHeader ? '#121214' : '#FFFFFF';
      ctx.font = 'bold 48px "SpaceMono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`$${tile.price}`, size / 2, 84);

      // Mini streetwear barcode motif on right of header
      const bx = size - 102;
      const widths = [5, 3, 7, 3, 6, 4];
      let curX = bx;
      ctx.fillStyle = darkTextOnHeader ? 'rgba(18,18,20,0.65)' : 'rgba(255,255,255,0.75)';
      for (const w of widths) {
        ctx.fillRect(curX, 62, w, 40);
        curX += w + 5;
      }

      // Property Name
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 56px "LilitaOne", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tile.shortName, size / 2, 232);

      // Rent pill
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      this.drawRoundRect(ctx, 106, 290, size - 212, 62, 31);
      ctx.fill();
      ctx.strokeStyle = tile.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.fillStyle = '#EAEAF4';
      ctx.font = 'bold 30px "SpaceMono", monospace';
      ctx.fillText(`RENT $${tile.baseRent}`, size / 2, 323);

      // 3 Tier pips along bottom
      for (let t = 0; t < 3; t++) {
        const px = size / 2 + (t - 1) * 44;
        const py = 414;
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, py - 12);
        ctx.lineTo(px + 12, py);
        ctx.lineTo(px, py + 12);
        ctx.lineTo(px - 12, py);
        ctx.closePath();
        ctx.stroke();
      }
    } else {
      // Side Special Tiles: WILDCARD, AUDIT, Side PERK LAB
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, 28, 28, size - 56, 86, 18);
      ctx.fill();
      ctx.strokeStyle = '#121214';
      ctx.lineWidth = 6;
      ctx.stroke();

      ctx.fillStyle = darkTextOnHeader ? '#121214' : '#FFFFFF';
      ctx.font = 'bold 34px "SpaceMono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const headerTag = tile.kind === 'event' ? 'CARD DROP' : tile.kind === 'tax' ? '8% AUDIT' : 'PERK DROP';
      ctx.fillText(headerTag, size / 2, 72);

      // Center Y2K graphic
      if (tile.kind === 'event') {
        ctx.fillStyle = '#7E50B5';
        this.drawStarburst(ctx, size / 2, 214, 70, 32, 9);
        ctx.fillStyle = '#C1FC32';
        this.drawFourPointStar(ctx, size / 2, 214, 34, 8);
      } else if (tile.kind === 'tax') {
        ctx.strokeStyle = '#FF5E9C';
        ctx.lineWidth = 8;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(size / 2, 152);
        ctx.lineTo(size / 2 + 64, 262);
        ctx.lineTo(size / 2 - 64, 262);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#FF5E9C';
        ctx.font = 'bold 60px "SpaceMono", monospace';
        ctx.fillText('!', size / 2, 224);
      } else {
        this.drawOrbitStar(ctx, size / 2, 212, 54, '#C1FC32');
      }

      // Tile title
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 52px "LilitaOne", sans-serif';
      ctx.fillText(tile.shortName, size / 2, 342);

      ctx.fillStyle = tile.kind === 'event' ? '#C1FC32' : tile.color;
      ctx.font = 'bold 26px "SpaceMono", monospace';
      const foot = tile.kind === 'event' ? 'DRAW WILDCARD' : tile.kind === 'tax' ? 'CITY TAX' : 'PICK PERK';
      ctx.fillText(foot, size / 2, 404);
    }

    // Subtle tile index stamp bottom-right
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.font = 'bold 22px "SpaceMono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`#${String(tile.index + 1).padStart(2, '0')}`, size - 34, size - 32);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private buildBoardBase(): void {
    const outerSpan = BOARD_HALF * 2 + TILE_SPACING + 0.7;
    // Main beveled tabletop slab
    const baseGeo = new THREE.BoxGeometry(outerSpan, 0.42, outerSpan);
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#16161e',
      roughness: 0.65,
      metalness: 0.18,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.11;
    baseMesh.receiveShadow = true;
    this.scene.add(baseMesh);

    // Subtle purple neon rim border around outer board edge
    const rimGeo = new THREE.BoxGeometry(outerSpan + 0.16, 0.12, outerSpan + 0.16);
    const rimMat = new THREE.MeshStandardMaterial({
      color: '#231c30',
      emissive: '#7E50B5',
      emissiveIntensity: 0.35,
      roughness: 0.4,
      metalness: 0.35,
    });
    const rimMesh = new THREE.Mesh(rimGeo, rimMat);
    rimMesh.position.y = -0.18;
    this.scene.add(rimMesh);

    // Simplified, minimal Y2K center courtyard mat
    const innerSpan = BOARD_HALF * 2 - TILE_SPACING - 0.18;
    const courtyardTex = this.createCourtyardTexture();
    const courtGeo = new THREE.PlaneGeometry(innerSpan, innerSpan);
    courtGeo.rotateX(-Math.PI / 2);
    const courtMat = new THREE.MeshStandardMaterial({
      map: courtyardTex,
      roughness: 0.78,
      metalness: 0.06,
    });
    this.courtMat = courtMat;
    const courtMesh = new THREE.Mesh(courtGeo, courtMat);
    courtMesh.position.y = 0.12;
    courtMesh.receiveShadow = true;
    this.scene.add(courtMesh);

    // 3D Wildcard displays flanking the left and right sides of the center Crystal
    this.buildWildcardDisplays();

    // Build all 24 3D tiles (corners get distinct elevated pedestal + accent trim)
    const tileW = TILE_SPACING - 0.1;
    const tileSideMat = new THREE.MeshStandardMaterial({
      color: '#22222e',
      roughness: 0.55,
      metalness: 0.15,
    });

    for (const tile of BOARD_TILES) {
      const pos = getTileWorldPos(tile.index);
      const isCorner = tile.index % 6 === 0;
      const topTex = this.createTileCanvasTexture(tile.index);
      const topMat = new THREE.MeshStandardMaterial({
        map: topTex,
        roughness: 0.5,
        metalness: 0.08,
      });
      this.tileTopMaterials.push({ index: tile.index, mat: topMat });

      const h = isCorner ? 0.25 : 0.2;
      const w = isCorner ? tileW + 0.06 : tileW;
      const tileGeo = new THREE.BoxGeometry(w, h, w);
      const cornerSideMat = isCorner
        ? new THREE.MeshStandardMaterial({
            color: '#252534',
            emissive: tile.color,
            emissiveIntensity: 0.18,
            roughness: 0.45,
            metalness: 0.25,
          })
        : tileSideMat;
      const mats = [cornerSideMat, cornerSideMat, topMat, tileSideMat, cornerSideMat, cornerSideMat];
      const mesh = new THREE.Mesh(tileGeo, mats);
      mesh.position.set(pos.x, isCorner ? 0.145 : 0.12, pos.z);
      mesh.rotation.y = pos.yaw;
      mesh.receiveShadow = true;
      mesh.userData.tileIndex = tile.index;
      this.scene.add(mesh);
      this.tilePickMeshes.push(mesh);

      if (tile.kind === 'property') {
        const anchor = new THREE.Group();
        // Place building slightly toward the inner side of the tile so tokens have clear standing room
        const inwardX = pos.side === 'left' ? 0.52 : pos.side === 'right' ? -0.52 : 0;
        const inwardZ = pos.side === 'top' ? 0.52 : pos.side === 'bottom' ? -0.52 : 0;
        anchor.position.set(pos.x + inwardX, 0.22, pos.z + inwardZ);
        anchor.rotation.y = pos.yaw;
        this.scene.add(anchor);

        // Owner deed glow strip along the outer rim of the tile
        const markerGeo = new THREE.BoxGeometry(tileW * 0.88, 0.06, 0.16);
        const markerMat = new THREE.MeshStandardMaterial({
          color: '#ffffff',
          emissive: '#ffffff',
          emissiveIntensity: 0.75,
          roughness: 0.25,
        });
        const ownerMarker = new THREE.Mesh(markerGeo, markerMat);
        const outX = pos.side === 'left' ? -0.86 : pos.side === 'right' ? 0.86 : 0;
        const outZ = pos.side === 'top' ? -0.86 : pos.side === 'bottom' ? 0.86 : 0;
        ownerMarker.position.set(pos.x + outX, 0.24, pos.z + outZ);
        ownerMarker.rotation.y = pos.yaw;
        ownerMarker.visible = false;
        this.scene.add(ownerMarker);

        // Blockade Riot pulsing ring
        const blockGeo = new THREE.RingGeometry(0.75, 0.94, 4);
        blockGeo.rotateX(-Math.PI / 2);
        blockGeo.rotateY(Math.PI / 4);
        const blockMat = new THREE.MeshBasicMaterial({
          color: '#FF3B7F',
          transparent: true,
          opacity: 0.88,
          side: THREE.DoubleSide,
        });
        const blockadeRing = new THREE.Mesh(blockGeo, blockMat);
        blockadeRing.position.set(pos.x, 0.245, pos.z);
        blockadeRing.visible = false;
        this.scene.add(blockadeRing);

        this.buildingSlots.set(tile.index, {
          tileIndex: tile.index,
          anchor,
          currentTier: 0,
          mesh: null,
          popTimer: 0,
          ownerMarker,
          blockadeRing,
        });
      }
    }
  }

  public refreshBoardTextures(): void {
    if (this.courtMat) {
      const prev = this.courtMat.map;
      this.courtMat.map = this.createCourtyardTexture();
      this.courtMat.needsUpdate = true;
      prev?.dispose();
    }
    for (const slot of this.wildcardDisplays) {
      const prev = slot.cardMat.map;
      slot.cardMat.map = this.createWildcardCardTexture(slot.variant);
      slot.cardMat.needsUpdate = true;
      prev?.dispose();
    }
    for (const entry of this.tileTopMaterials) {
      const prev = entry.mat.map;
      entry.mat.map = this.createTileCanvasTexture(entry.index);
      entry.mat.needsUpdate = true;
      prev?.dispose();
    }
  }

  public async loadModels(): Promise<void> {
    const loadGlb = (url: string): Promise<THREE.Group> =>
      new Promise((resolve, reject) => {
        this.loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject);
      });

    const [
      crown,
      sneaker,
      cat,
      boombox,
      t1,
      t2,
      t3,
      die,
      centerpiece,
    ] = await Promise.all([
      loadGlb(AVATAR_OPTIONS[0].modelPath),
      loadGlb(AVATAR_OPTIONS[1].modelPath),
      loadGlb(AVATAR_OPTIONS[2].modelPath),
      loadGlb(AVATAR_OPTIONS[3].modelPath),
      loadGlb('assets/models/bldg_tier1_kiosk.glb'),
      loadGlb('assets/models/bldg_tier2_loft.glb'),
      loadGlb('assets/models/bldg_tier3_tower.glb'),
      loadGlb('assets/models/dice.glb'),
      loadGlb('assets/models/centerpiece.glb'),
    ]);

    const prep = (obj: THREE.Object3D) => {
      obj.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    };

    [crown, sneaker, cat, boombox, t1, t2, t3, die, centerpiece].forEach(prep);

    // Enforce fully opaque, high-contrast dark pips with zero alpha blending or z-fighting
    die.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
        if (child.material.name === 'DiePip' || child.material.name === 'DiePipLime') {
          child.material.color.set('#0a0a12');
          child.material.emissive.set('#000000');
          child.material.emissiveIntensity = 0;
          child.material.roughness = 0.42;
          child.material.metalness = 0.0;
          child.material.transparent = false;
          child.material.opacity = 1.0;
          child.material.depthWrite = true;
          child.material.side = THREE.FrontSide;
          child.material.polygonOffset = true;
          child.material.polygonOffsetFactor = -2;
          child.material.polygonOffsetUnits = -2;
        } else if (child.material.name === 'DieBody') {
          child.material.color.set('#f4f4f8');
          child.material.roughness = 0.28;
          child.material.metalness = 0.04;
          child.material.transparent = false;
          child.material.opacity = 1.0;
        }
      }
    });

    this.avatarTemplates.set('crown', crown);
    this.avatarTemplates.set('sneaker', sneaker);
    this.avatarTemplates.set('cat', cat);
    this.avatarTemplates.set('boombox', boombox);
    this.buildingTemplates.set(1, t1);
    this.buildingTemplates.set(2, t2);
    this.buildingTemplates.set(3, t3);
    this.dieTemplate = die;

    // Place centerpiece in the courtyard
    this.centerpieceMesh = centerpiece;
    this.centerpieceMesh.position.set(0, 0.13, 0);
    this.centerpieceMesh.scale.setScalar(1.05);
    this.scene.add(this.centerpieceMesh);
    this.centerOrbitRing = this.centerpieceMesh.getObjectByName('OrbitRing') ?? null;

    // Measure die model bounds so we can center each die at its true geometric pivot
    const dieBox = new THREE.Box3().setFromObject(die);
    const dieCenter = dieBox.getCenter(new THREE.Vector3());
    const dieSize = dieBox.getSize(new THREE.Vector3());
    const dieScale = 1.05;
    const halfHeight = (dieSize.y * 0.5) * dieScale;

    // Create 2 physical 3D dice in the courtyard with centered pivots & grounded shadows
    this.diceAnims.length = 0;
    const shGeo = new THREE.PlaneGeometry(1.18, 1.18);
    shGeo.rotateX(-Math.PI / 2);

    for (let i = 0; i < 2; i++) {
      const pivot = new THREE.Group();
      const dMesh = die.clone(true);
      dMesh.position.set(-dieCenter.x, -dieCenter.y, -dieCenter.z);
      pivot.add(dMesh);
      pivot.scale.setScalar(dieScale);

      const restX = i === 0 ? -1.4 : 1.4;
      const restZ = 2.25;
      const restY = BOARD_COURTYARD_Y + halfHeight;
      pivot.position.set(restX, restY, restZ);
      pivot.quaternion.copy(DIE_FACE_QUATS[1]);
      pivot.visible = true;
      this.scene.add(pivot);

      const shadow = new THREE.Mesh(shGeo, this.contactShadowMat);
      shadow.position.set(restX, BOARD_COURTYARD_Y + 0.008, restZ);
      this.scene.add(shadow);

      this.diceAnims.push({
        mesh: pivot,
        shadow,
        halfHeight,
        active: false,
        t: 1,
        duration: 0.86,
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        targetQuat: DIE_FACE_QUATS[1].clone(),
        settleStartQuat: DIE_FACE_QUATS[1].clone(),
        settling: false,
        value: 1,
      });
    }

    // Warm up shaders with all templates staged
    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      deferredObjects: [crown, sneaker, cat, boombox, t1, t2, t3],
    });
  }

  public syncPlayers(players: PlayerState[]): void {
    // Clear previous tokens
    for (const tv of this.tokens.values()) {
      this.scene.remove(tv.root);
    }
    this.tokens.clear();

    players.forEach((p, idx) => {
      const template = this.avatarTemplates.get(p.avatar) ?? this.avatarTemplates.get('crown');
      if (!template) return;

      const root = new THREE.Group();
      const model = template.clone(true);
      model.scale.setScalar(1.08);

      // Tint AccentGlow material to player's accent color
      const accentCol = new THREE.Color(p.color);
      model.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          if (child.material.name === 'AccentGlow') {
            const mat = child.material.clone();
            mat.color.copy(accentCol);
            mat.emissive.copy(accentCol);
            mat.emissiveIntensity = 0.55;
            child.material = mat;
          }
        }
      });

      // Contact shadow decal under token (no animated border rings around tokens)
      const shGeo = new THREE.PlaneGeometry(1.05, 1.05);
      shGeo.rotateX(-Math.PI / 2);
      const shadow = new THREE.Mesh(shGeo, this.contactShadowMat);
      shadow.position.y = 0.015;
      root.add(shadow);

      root.add(model);

      const pos = this.getTokenSlotPos(p.tileIndex, idx, players.length);
      root.position.copy(pos);
      this.scene.add(root);

      this.tokens.set(p.id, {
        playerId: p.id,
        root,
        model,
        shadow,
        currentPos: pos.clone(),
        baseY: 0.22,
        hopT: 1,
        hopActive: false,
        hopStart: pos.clone(),
        hopEnd: pos.clone(),
        idlePhase: idx * 1.4,
      });
    });
  }

  private getTokenSlotPos(tileIndex: number, playerIdx: number, totalPlayers: number): THREE.Vector3 {
    const tPos = getTileWorldPos(tileIndex);
    // Offset tokens slightly toward the outer edge of property tiles so they never clip buildings
    const outerX = tPos.side === 'left' ? -0.32 : tPos.side === 'right' ? 0.32 : 0;
    const outerZ = tPos.side === 'top' ? -0.32 : tPos.side === 'bottom' ? 0.32 : 0;
    const angle = (playerIdx / Math.max(totalPlayers, 1)) * Math.PI * 2 + Math.PI / 4;
    const spread = totalPlayers > 1 ? 0.45 : 0;
    return new THREE.Vector3(
      tPos.x + outerX + Math.cos(angle) * spread,
      0.22,
      tPos.z + outerZ + Math.sin(angle) * spread,
    );
  }

  public hopTokenToTile(
    playerId: string,
    targetTileIndex: number,
    playerIdx: number,
    totalPlayers: number,
  ): void {
    const tv = this.tokens.get(playerId);
    if (!tv) return;
    tv.hopStart.copy(tv.root.position);
    tv.hopEnd.copy(this.getTokenSlotPos(targetTileIndex, playerIdx, totalPlayers));
    tv.hopT = 0;
    tv.hopActive = true;

    // Face direction of travel
    const dx = tv.hopEnd.x - tv.hopStart.x;
    const dz = tv.hopEnd.z - tv.hopStart.z;
    if (dx * dx + dz * dz > 0.01) {
      tv.model.rotation.y = Math.atan2(dx, dz);
    }
  }

  public setTokenVisibility(playerId: string, visible: boolean): void {
    const tv = this.tokens.get(playerId);
    if (tv) tv.root.visible = visible;
  }

  public rollDiceVisual(d1: number, d2: number): void {
    const vals = [d1, d2];
    this.diceAnims.forEach((anim, i) => {
      anim.active = true;
      anim.t = 0;
      anim.duration = 0.86;
      anim.value = vals[i];
      anim.settling = false;

      // Launch from slightly outside & above the front courtyard with realistic arc & tumble
      const sign = i === 0 ? -1 : 1;
      const startX = sign * (2.25 + Math.random() * 0.45);
      const startY = BOARD_COURTYARD_Y + anim.halfHeight + 2.15 + i * 0.32;
      const startZ = 3.05 + (Math.random() - 0.5) * 0.3;
      anim.mesh.position.set(startX, startY, startZ);

      anim.vel.set(
        -sign * (1.25 + Math.random() * 0.55),
        1.8 + Math.random() * 0.65,
        -(1.15 + Math.random() * 0.5),
      );
      anim.angVel.set(
        (9.5 + Math.random() * 5.0) * (Math.random() < 0.5 ? 1 : -1),
        (6.0 + Math.random() * 4.5) * sign,
        (9.0 + Math.random() * 5.0) * (Math.random() < 0.5 ? 1 : -1),
      );

      // Randomize initial tumble orientation
      anim.mesh.quaternion.setFromEuler(
        new THREE.Euler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2),
      );

      // Target quaternion: exact face on top + slight natural random yaw around world Y
      const faceQ = DIE_FACE_QUATS[vals[i]] ?? DIE_FACE_QUATS[1];
      const yawQ = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        (Math.random() - 0.5) * 0.65,
      );
      anim.targetQuat.copy(yawQ).multiply(faceQ);
      anim.settleStartQuat.copy(anim.mesh.quaternion);

      anim.shadow.position.set(startX, BOARD_COURTYARD_Y + 0.008, startZ);
    });
  }

  public syncProperties(
    properties: Map<number, PropertyState>,
    players: PlayerState[],
    blockadedDistrict?: DistrictId,
  ): void {
    const playerMap = new Map(players.map((p) => [p.id, p]));

    for (const [tileIdx, slot] of this.buildingSlots.entries()) {
      const prop = properties.get(tileIdx);
      const tileDef = BOARD_TILES[tileIdx];
      const owner = prop?.ownerId ? playerMap.get(prop.ownerId) : null;

      // Owner neon strip
      if (owner) {
        slot.ownerMarker.visible = true;
        const m = slot.ownerMarker.material as THREE.MeshStandardMaterial;
        m.color.set(owner.color);
        m.emissive.set(owner.color);
      } else {
        slot.ownerMarker.visible = false;
      }

      // Blockade ring
      slot.blockadeRing.visible = Boolean(blockadedDistrict && tileDef.district === blockadedDistrict);

      const targetTier = prop?.tier ?? 0;
      if (slot.currentTier !== targetTier) {
        if (slot.mesh) {
          slot.anchor.remove(slot.mesh);
          slot.mesh = null;
        }
        slot.currentTier = targetTier;
        if (targetTier > 0) {
          const tpl = this.buildingTemplates.get(targetTier as 1 | 2 | 3);
          if (tpl) {
            const bMesh = tpl.clone(true);
            const scale = targetTier === 1 ? 0.92 : targetTier === 2 ? 0.94 : 0.92;
            bMesh.scale.setScalar(scale);

            // Tint DistrictAccent to match the district's signature color
            const distColor = tileDef.district ? DISTRICTS[tileDef.district].color : tileDef.color;
            const dCol = new THREE.Color(distColor);
            bMesh.traverse((child) => {
              if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
                if (child.material.name === 'DistrictAccent') {
                  const mat = child.material.clone();
                  mat.color.copy(dCol);
                  if (targetTier === 3) {
                    mat.emissive.copy(dCol);
                    mat.emissiveIntensity = 0.6;
                  }
                  child.material = mat;
                }
              }
            });

            slot.anchor.add(bMesh);
            slot.mesh = bMesh;
            slot.popTimer = 0.001; // triggers juicy pop-in animation
          }
        }
      }
    }
  }

  public setHighlightTile(tileIndex: number | null, color = '#C1FC32'): void {
    if (tileIndex === null) {
      this.tileHighlightMesh.visible = false;
      return;
    }
    const pos = getTileWorldPos(tileIndex);
    const isCorner = tileIndex % 6 === 0;
    this.tileHighlightMesh.position.set(pos.x, isCorner ? 0.28 : 0.24, pos.z);
    (this.tileHighlightMesh.material as THREE.MeshBasicMaterial).color.set(color);
    this.tileHighlightMesh.visible = true;
  }

  public setCameraMode(mode: 'title' | 'overview' | 'follow', playerId?: string): void {
    this.camMode = mode;
    this.focusTileIndex = null;
    if (playerId) this.followPlayerId = playerId;
    if (mode !== 'overview') {
      this.dragYawOffset *= 0.2;
      this.dragPitchOffset *= 0.2;
    }
    this.tileHighlightMesh.visible = false;
  }

  public focusTile(tileIndex: number): void {
    if (tileIndex < 0 || tileIndex >= BOARD_TILES.length) return;
    this.camMode = 'focus_tile';
    this.focusTileIndex = tileIndex;
    this.setHighlightTile(tileIndex, '#C1FC32');
  }

  private bindInput(canvas: HTMLCanvasElement): void {
    let downX = 0;
    let downY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      downX = e.clientX;
      downY = e.clientY;
    });

    window.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      if (this.camMode === 'focus_tile') {
        const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moveDist > 10) {
          this.setCameraMode('overview');
        }
        return;
      }
      if (this.camMode !== 'overview') return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.dragYawOffset = THREE.MathUtils.clamp(this.dragYawOffset - dx * 0.004, -0.55, 0.55);
      this.dragPitchOffset = THREE.MathUtils.clamp(this.dragPitchOffset + dy * 0.003, -0.18, 0.24);
    });

    window.addEventListener('pointerup', (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist < 8 && this.onTileClick && this.camMode !== 'title') {
        const rect = canvas.getBoundingClientRect();
        this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointerNdc, this.camera);
        const hits = this.raycaster.intersectObjects(this.tilePickMeshes, false);
        if (hits.length > 0 && typeof hits[0].object.userData.tileIndex === 'number') {
          this.onTileClick(hits[0].object.userData.tileIndex);
        }
      }
    });
  }

  public handleResize(): void {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  public setSlowMovements(enabled: boolean): void {
    this.slowMovements = enabled;
  }

  public update(dt: number): void {
    this.elapsed += dt;

    // Gentle centerpiece rotation
    if (this.centerpieceMesh) {
      const crystal = this.centerpieceMesh.getObjectByName('CenterCrystal');
      if (crystal) {
        crystal.rotation.y += dt * 0.65;
        crystal.position.y = 0.85 + Math.sin(this.elapsed * 2.1) * 0.08;
      }
      if (this.centerOrbitRing) {
        this.centerOrbitRing.rotation.y -= dt * 0.9;
        this.centerOrbitRing.rotation.x = 0.45 + Math.sin(this.elapsed * 1.4) * 0.12;
      }
    }

    // Gentle floating hover on left & right 3D Wildcard displays
    for (const slot of this.wildcardDisplays) {
      slot.floatingCard.position.y = slot.baseY + Math.sin(this.elapsed * 2.2 + slot.phase) * 0.07;
      slot.floatingCard.rotation.z = slot.baseRotZ + Math.sin(this.elapsed * 1.6 + slot.phase) * 0.04;
    }

    // Update token hops and subtle idle bob
    const hopDuration = this.slowMovements ? 0.52 : 0.24;
    for (const tv of this.tokens.values()) {
      if (tv.hopActive) {
        tv.hopT = Math.min(1, tv.hopT + dt / hopDuration);
        const t = tv.hopT;
        const smooth = t * t * (3 - 2 * t);
        tv.root.position.lerpVectors(tv.hopStart, tv.hopEnd, smooth);
        const arcY = Math.sin(t * Math.PI) * 1.15;
        tv.model.position.y = arcY;
        // Squash & stretch juice
        const stretch = 1 + Math.sin(t * Math.PI) * 0.18;
        const squash = 1 / Math.sqrt(stretch);
        tv.model.scale.set(1.08 * squash, 1.08 * stretch, 1.08 * squash);
        // Contact shadow shrinks as token rises
        const shScale = Math.max(0.45, 1 - arcY * 0.35);
        tv.shadow.scale.setScalar(shScale);

        if (tv.hopT >= 1) {
          tv.hopActive = false;
          tv.model.position.y = 0;
          tv.model.scale.setScalar(1.08);
          tv.shadow.scale.setScalar(1);
        }
      } else {
        // Subtle alive breathing bob
        tv.model.position.y = Math.sin(this.elapsed * 2.4 + tv.idlePhase) * 0.035;
      }
    }

    // Update building pop-in animations & blockade pulse
    for (const slot of this.buildingSlots.values()) {
      if (slot.popTimer > 0 && slot.mesh) {
        slot.popTimer += dt * 3.4;
        if (slot.popTimer >= 1) {
          slot.popTimer = 0;
          slot.mesh.scale.setScalar(0.92);
        } else {
          // Overshoot elastic pop
          const p = slot.popTimer;
          const elastic = p < 0.7 ? (p / 0.7) * 1.12 : 1.12 - ((p - 0.7) / 0.3) * 0.2;
          slot.mesh.scale.set(0.92 * elastic, 0.92 * elastic, 0.92 * elastic);
        }
      }
      if (slot.blockadeRing.visible) {
        const pulse = 0.55 + Math.sin(this.elapsed * 6) * 0.35;
        (slot.blockadeRing.material as THREE.MeshBasicMaterial).opacity = pulse;
      }
    }

    // Update realistic 3D dice roll physics (zero board clipping at any orientation)
    let anyDiceActive = false;
    for (const anim of this.diceAnims) {
      if (!anim.active) continue;
      anyDiceActive = true;
      anim.t = Math.min(1, anim.t + dt / anim.duration);
      const t = anim.t;

      // Apply gravity and integrate velocity
      anim.vel.y -= 28.0 * dt;
      anim.mesh.position.addScaledVector(anim.vel, dt);

      // Keep dice cleanly inside the front courtyard zone (clear of crystal & tiles)
      if (anim.mesh.position.x < -3.4) {
        anim.mesh.position.x = -3.4;
        anim.vel.x = Math.abs(anim.vel.x) * 0.55;
      } else if (anim.mesh.position.x > 3.4) {
        anim.mesh.position.x = 3.4;
        anim.vel.x = -Math.abs(anim.vel.x) * 0.55;
      }
      if (anim.mesh.position.z < 1.55) {
        anim.mesh.position.z = 1.55;
        anim.vel.z = Math.abs(anim.vel.z) * 0.55;
      } else if (anim.mesh.position.z > 3.45) {
        anim.mesh.position.z = 3.45;
        anim.vel.z = -Math.abs(anim.vel.z) * 0.55;
      }

      // Spin freely while airborne, then smoothly slerp into exact target face
      if (t < 0.68) {
        const speed = anim.angVel.length();
        if (speed > 0.001) {
          this.tmpAxis.copy(anim.angVel).divideScalar(speed);
          this.tmpQuat.setFromAxisAngle(this.tmpAxis, speed * dt);
          anim.mesh.quaternion.premultiply(this.tmpQuat).normalize();
        }
      } else {
        if (!anim.settling) {
          anim.settling = true;
          anim.settleStartQuat.copy(anim.mesh.quaternion);
        }
        const settleU = Math.min(1, (t - 0.68) / 0.32);
        const eased = 1 - Math.pow(1 - settleU, 3);
        anim.mesh.quaternion.slerpQuaternions(anim.settleStartQuat, anim.targetQuat, eased);
      }

      // Exact rotation-aware lowest vertex offset so corners never dip below the courtyard surface
      this.tmpMat4.makeRotationFromQuaternion(anim.mesh.quaternion);
      const e = this.tmpMat4.elements;
      const minExtentY = (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) * anim.halfHeight;
      const floorY = BOARD_COURTYARD_Y + minExtentY;

      if (anim.mesh.position.y <= floorY) {
        anim.mesh.position.y = floorY;
        if (anim.vel.y < -0.55 && t < 0.85) {
          anim.vel.y = -anim.vel.y * 0.44;
          anim.vel.x *= 0.62;
          anim.vel.z *= 0.62;
          anim.angVel.multiplyScalar(0.58);
        } else {
          anim.vel.y = 0;
          anim.vel.x *= Math.exp(-dt * 9);
          anim.vel.z *= Math.exp(-dt * 9);
        }
      }

      // Update grounded contact shadow
      const heightAboveFloor = Math.max(0, anim.mesh.position.y - floorY);
      const shScale = Math.max(0.45, 1.0 - heightAboveFloor * 0.22);
      anim.shadow.position.set(anim.mesh.position.x, BOARD_COURTYARD_Y + 0.008, anim.mesh.position.z);
      anim.shadow.scale.setScalar(shScale);

      if (t >= 1) {
        anim.active = false;
        anim.mesh.quaternion.copy(anim.targetQuat);
        anim.mesh.position.y = BOARD_COURTYARD_Y + anim.halfHeight;
        anim.shadow.position.set(anim.mesh.position.x, BOARD_COURTYARD_Y + 0.008, anim.mesh.position.z);
        anim.shadow.scale.setScalar(1);
      }
    }

    // Keep the two dice from overlapping each other during bounces
    if (anyDiceActive && this.diceAnims.length === 2) {
      const a = this.diceAnims[0];
      const b = this.diceAnims[1];
      const dx = b.mesh.position.x - a.mesh.position.x;
      const dz = b.mesh.position.z - a.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      const minSep = (a.halfHeight + b.halfHeight) * 1.45;
      if (dist > 0.0001 && dist < minSep) {
        const push = (minSep - dist) * 0.5;
        const nx = dx / dist;
        const nz = dz / dist;
        a.mesh.position.x -= nx * push;
        a.mesh.position.z -= nz * push;
        b.mesh.position.x += nx * push;
        b.mesh.position.z += nz * push;
        a.shadow.position.x = a.mesh.position.x;
        a.shadow.position.z = a.mesh.position.z;
        b.shadow.position.x = b.mesh.position.x;
        b.shadow.position.z = b.mesh.position.z;
      }
    }

    // Update dynamic camera framing
    this.updateCamera(dt);
  }

  private updateCamera(dt: number): void {
    const aspect = this.camera.aspect;
    // Pull back gracefully on portrait phones so full 7x7 board stays inside view
    const portraitPull = aspect < 1.0 ? Math.min(1.55, 1.0 / Math.max(aspect, 0.45) * 0.72) : 1.0;

    if (this.camMode === 'title') {
      const ang = this.elapsed * 0.18;
      const radius = 16.5 * portraitPull;
      this.camTargetPos.set(Math.sin(ang) * radius, 14.5 * portraitPull, Math.cos(ang) * radius);
      this.camTargetLook.set(0, 0.3, 0);
    } else if (this.camMode === 'focus_tile' && this.focusTileIndex !== null) {
      const p = getTileWorldPos(this.focusTileIndex);
      const distScale = aspect < 1.0 ? 1.2 : 1.0;
      this.camTargetPos.set(p.x * 0.88, 6.2 * distScale, p.z * 0.88 + 5.2 * distScale);
      this.camTargetLook.set(p.x, 0.35, p.z);
    } else if (this.camMode === 'follow' && this.followPlayerId) {
      const tv = this.tokens.get(this.followPlayerId);
      if (tv) {
        const p = tv.root.position;
        // Zoom cleanly onto the moving character token from a top-down angled perspective!
        const distScale = aspect < 1.0 ? 1.25 : 1.0;
        this.camTargetPos.set(p.x * 0.85, 7.6 * distScale, p.z * 0.85 + 6.4 * distScale);
        this.camTargetLook.set(p.x, 0.55, p.z);
      }
    } else {
      // Overview top-down angled view with optional subtle drag orbit
      const baseR = 13.8 * portraitPull;
      const baseY = 17.6 * portraitPull + this.dragPitchOffset * 10;
      this.camTargetPos.set(
        Math.sin(this.dragYawOffset) * baseR,
        THREE.MathUtils.clamp(baseY, 12, 28),
        Math.cos(this.dragYawOffset) * baseR,
      );
      this.camTargetLook.set(0, 0.1, 0.35);
    }

    const speed = this.camMode === 'focus_tile' ? 6.8 : this.camMode === 'follow' ? 6.2 : 4.2;
    const lerpRate = 1 - Math.exp(-dt * speed);
    this.camera.position.lerp(this.camTargetPos, lerpRate);
    this.camCurrentLook.lerp(this.camTargetLook, lerpRate);
    this.camera.lookAt(this.camCurrentLook);
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }
}
