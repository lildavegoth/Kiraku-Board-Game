import * as THREE from 'three';
import { deleteState, loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { SoundController } from './audioManager';
import { BoardScene } from './boardScene';
import { GameEngine, MAX_ROUNDS } from './gameEngine';
import { UIController } from './uiController';
import { ACCENT_COLORS, AVATAR_OPTIONS } from './boardData';
import { ROUND_PRESETS } from './types';
import type { AvatarId, GameConfig, GameHandle, RoundPresetId, SavedMatchState } from './types';

const SAVE_SLOT_KEY = 'kiraku_active_match_v1';
const SETTINGS_KEY = 'kiraku_settings_v1';
const MENU_PREFS_KEY = 'kiraku_menu_prefs_v1';

interface SavedSettings {
  slowMovements: boolean;
  muted: boolean;
}

const DEFAULT_MENU_PREFS: GameConfig = {
  mode: 'bots',
  botCount: 1,
  localPlayerCount: 2,
  playerAvatar: 'crown',
  playerColor: '#C1FC32',
  maxRounds: 20,
  roundPreset: 'basic',
  botDifficulty: 'normal',
};

function sanitizeMenuPrefs(raw: unknown): GameConfig {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_MENU_PREFS };
  const obj = raw as Partial<GameConfig>;
  const mode = obj.mode === 'local' ? 'local' : 'bots';
  const botCount: 1 | 2 | 3 = obj.botCount === 2 ? 2 : obj.botCount === 3 ? 3 : 1;
  const localPlayerCount: 2 | 3 | 4 =
    obj.localPlayerCount === 3 ? 3 : obj.localPlayerCount === 4 ? 4 : 2;
  const validPresetId: RoundPresetId =
    obj.roundPreset === 'pro' || obj.roundPreset === 'businessman' ? obj.roundPreset : 'basic';
  const preset = ROUND_PRESETS.find((r) => r.id === validPresetId) ?? ROUND_PRESETS[0];
  const playerAvatar: AvatarId = AVATAR_OPTIONS.some((a) => a.id === obj.playerAvatar)
    ? (obj.playerAvatar as AvatarId)
    : DEFAULT_MENU_PREFS.playerAvatar;
  const playerColor =
    typeof obj.playerColor === 'string' && ACCENT_COLORS.some((c) => c.hex === obj.playerColor)
      ? obj.playerColor
      : DEFAULT_MENU_PREFS.playerColor;
  return {
    mode,
    botCount,
    localPlayerCount,
    playerAvatar,
    playerColor,
    maxRounds: preset.rounds,
    roundPreset: preset.id,
    botDifficulty: preset.botDifficulty,
  };
}

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const sound = new SoundController();
  const engine = new GameEngine();
  const boardScene = new BoardScene(canvas, (tileIndex) => {
    // Clicking an owned property tile on your turn opens upgrade drawer
    const human = engine.humanPlayer;
    if (
      engine.screen === 'playing' &&
      engine.phase === 'await_roll' &&
      engine.activePlayer.isHuman &&
      human &&
      engine.properties.get(tileIndex)?.ownerId === human.id
    ) {
      engine.openUpgradeDrawer();
    }
  });

  let saveTimer: number | null = null;
  let lastSavedMatch: SavedMatchState | null = null;
  let currentSettings: SavedSettings = {
    slowMovements: false,
    muted: sound.isMuted(),
  };

  const persistSettings = (settings: SavedSettings) => {
    currentSettings = { ...settings };
    void saveState(SETTINGS_KEY, currentSettings);
    try {
      window.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(currentSettings));
    } catch {
      // Sandboxed iframe without localStorage access; platform storage handles persistence
    }
  };

  const persistMenuPrefs = (prefs: GameConfig) => {
    const clean = sanitizeMenuPrefs(prefs);
    void saveState(MENU_PREFS_KEY, clean);
    try {
      window.localStorage?.setItem(MENU_PREFS_KEY, JSON.stringify(clean));
    } catch {
      // Sandboxed iframe without localStorage access; platform storage handles persistence
    }
  };

  const applySlowMovements = (enabled: boolean, save = true) => {
    engine.slowMovements = enabled;
    boardScene.setSlowMovements(enabled);
    if (save) {
      persistSettings({ ...currentSettings, slowMovements: enabled });
    } else {
      currentSettings.slowMovements = enabled;
    }
    syncWindowGameState();
  };

  const flushSaveNow = () => {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    const snap = engine.exportSaveState();
    if (!snap) return;
    lastSavedMatch = snap;
    void saveState(SAVE_SLOT_KEY, snap);
    try {
      window.localStorage?.setItem(SAVE_SLOT_KEY, JSON.stringify(snap));
    } catch {
      // Sandboxed iframe without localStorage access; platform storage handles persistence
    }
  };

  const scheduleSave = () => {
    if (engine.screen !== 'playing') return;
    if (saveTimer !== null) return;
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      flushSaveNow();
    }, 180);
  };

  const clearSavedMatch = () => {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    lastSavedMatch = null;
    void deleteState(SAVE_SLOT_KEY);
    try {
      window.localStorage?.removeItem(SAVE_SLOT_KEY);
    } catch {
      // Ignore if sandboxed
    }
    ui.setSavedMatch(null);
  };

  const ui = new UIController(engine, sound, {
    onFocusTile: (tileIndex: number) => {
      boardScene.focusTile(tileIndex);
    },
    onStartNewMatch: () => {
      boardScene.syncPlayers(engine.players);
      flushSaveNow();
    },
    onResumeMatch: () => {
      if (!lastSavedMatch) return;
      if (engine.restoreSavedGame(lastSavedMatch)) {
        boardScene.syncPlayers(engine.players);
        const blockDist =
          engine.activeEvent?.id === 'blockade_riot' ? engine.activeEvent.targetDistrict : undefined;
        boardScene.syncProperties(engine.properties, engine.players, blockDist);
        flushSaveNow();
      }
    },
    onResetSavedMatch: () => {
      clearSavedMatch();
    },
    onQuitToMenu: () => {
      flushSaveNow();
      ui.setSavedMatch(lastSavedMatch);
    },
    onToggleSlowMovements: (enabled: boolean) => {
      applySlowMovements(enabled, true);
    },
    onToggleMute: (muted: boolean) => {
      persistSettings({ ...currentSettings, muted });
    },
    onMenuPrefsChanged: (prefs: GameConfig) => {
      persistMenuPrefs(prefs);
    },
  });

  // Wire engine events to 3D board & audio
  engine.on('sfx', (key) => sound.play(key));
  engine.on('diceRolled', (d1, d2) => boardScene.rollDiceVisual(d1, d2));
  engine.on('tokenHop', (pid, tileIdx, pIdx, total) => {
    boardScene.hopTokenToTile(pid, tileIdx, pIdx, total);
  });
  engine.on('cameraMode', (mode, pid) => boardScene.setCameraMode(mode, pid));
  engine.on('highlightTile', (tileIdx, col) => boardScene.setHighlightTile(tileIdx, col));
  engine.on('propertiesChanged', () => {
    const blockDist =
      engine.activeEvent?.id === 'blockade_riot' ? engine.activeEvent.targetDistrict : undefined;
    boardScene.syncProperties(engine.properties, engine.players, blockDist);
    scheduleSave();
  });
  engine.on('matchFinished', () => {
    clearSavedMatch();
  });
  engine.on('stateChanged', () => {
    for (const p of engine.players) {
      boardScene.setTokenVisibility(p.id, !p.bankrupt);
    }
    syncWindowGameState();
    if (engine.screen === 'playing') {
      scheduleSave();
    }
  });

  // Auto-save on tab close / visibility hide / periodic host checkpoint
  registerAutoSave(() => engine.exportSaveState(), {
    key: SAVE_SLOT_KEY,
    intervalMs: 10000,
  });
  window.addEventListener('pagehide', () => flushSaveNow());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushSaveNow();
  });

  // Expose window.game handle for deterministic playtesting
  const syncWindowGameState = () => {
    const human = engine.humanPlayer;
    const netWorth = human ? engine.getNetWorth(human) : 0;
    const handle = window.game;
    if (!handle) return;
    handle.state.screen = engine.screen;
    handle.state.score = netWorth;
    handle.state.lives = human && !human.bankrupt ? 1 : 0;
    handle.state.round = engine.round;
    handle.state.maxRounds = engine.maxRounds;
    handle.state.botDifficulty = engine.botDifficulty;
    handle.state.mode = engine.currentConfig.mode;
    handle.state.slowMovements = engine.slowMovements;
    handle.state.phase = engine.phase;
    handle.state.activePlayerId = engine.activePlayer?.id ?? '';
    handle.state.playersCount = engine.players.length;
    handle.state.activeEvent = engine.activeEvent?.name ?? null;
    handle.state.winnerName = engine.winner?.name ?? null;
    handle.state.player = {
      cash: human?.cash ?? 0,
      netWorth,
      tileIndex: human?.tileIndex ?? 0,
      properties: human ? engine.getOwnedProperties(human.id).length : 0,
      districts: human ? engine.getOwnedDistricts(human.id).length : 0,
      perks: human?.perks.length ?? 0,
    };
  };

  const gameHandle: GameHandle = {
    state: {
      screen: 'title',
      score: 0,
      lives: 1,
      round: 1,
      maxRounds: MAX_ROUNDS,
      botDifficulty: 'normal',
      mode: 'bots',
      slowMovements: false,
      phase: 'await_roll',
      activePlayerId: '',
      player: { cash: 0, netWorth: 0, tileIndex: 0, properties: 0, districts: 0, perks: 0 },
      playersCount: 0,
      activeEvent: null,
      winnerName: null,
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        engine.update(dt);
        boardScene.update(dt);
        ui.update(dt);
      }
      syncWindowGameState();
    },
    pause() {
      engine.paused = true;
    },
    resume() {
      engine.paused = false;
    },
    triggerRoll() {
      engine.rollDice();
    },
    startMatch(
      botCount: 1 | 2 | 3 = 1,
      maxRounds: 20 | 40 | 60 = 20,
      mode: 'bots' | 'local' = 'bots',
      localPlayerCount: 2 | 3 | 4 = 2,
    ) {
      const roundPreset = maxRounds === 60 ? 'pro' : maxRounds === 40 ? 'businessman' : 'basic';
      const botDifficulty = maxRounds === 60 ? 'medium' : 'normal';
      engine.startNewGame({
        mode,
        botCount,
        localPlayerCount,
        playerAvatar: 'crown',
        playerColor: '#C1FC32',
        maxRounds,
        roundPreset,
        botDifficulty,
      });
      boardScene.syncPlayers(engine.players);
      flushSaveNow();
      syncWindowGameState();
    },
  };
  window.game = gameHandle;

  // Responsive resize handling
  const onResize = () => boardScene.handleResize();
  window.addEventListener('resize', onResize);

  // Load any saved mid-game match alongside fonts, 3D GLB models, and audio
  const loadSavedMatchSafe = async (): Promise<SavedMatchState | null> => {
    const fromPlatform = await loadState<SavedMatchState | null>(SAVE_SLOT_KEY, null);
    if (fromPlatform && fromPlatform.schemaVersion === 1 && Array.isArray(fromPlatform.players)) {
      return fromPlatform;
    }
    try {
      const raw = window.localStorage?.getItem(SAVE_SLOT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedMatchState;
        if (parsed && parsed.schemaVersion === 1 && Array.isArray(parsed.players)) {
          return parsed;
        }
      }
    } catch {
      // Ignore localStorage parse or security errors
    }
    return null;
  };

  const loadSettingsSafe = async (): Promise<SavedSettings> => {
    const defaultMuted = sound.isMuted();
    const parseSettings = (obj: unknown): SavedSettings | null => {
      if (!obj || typeof obj !== 'object') return null;
      const rec = obj as Partial<SavedSettings>;
      if (typeof rec.slowMovements !== 'boolean' && typeof rec.muted !== 'boolean') return null;
      return {
        slowMovements: typeof rec.slowMovements === 'boolean' ? rec.slowMovements : false,
        muted: typeof rec.muted === 'boolean' ? rec.muted : defaultMuted,
      };
    };

    const fromPlatform = parseSettings(await loadState<SavedSettings | null>(SETTINGS_KEY, null));
    if (fromPlatform) return fromPlatform;
    try {
      const raw = window.localStorage?.getItem(SETTINGS_KEY);
      if (raw) {
        const parsed = parseSettings(JSON.parse(raw));
        if (parsed) return parsed;
      }
    } catch {
      // Ignore localStorage parse or security errors
    }
    return { slowMovements: false, muted: defaultMuted };
  };

  const loadMenuPrefsSafe = async (): Promise<GameConfig> => {
    const fromPlatform = await loadState<Partial<GameConfig> | null>(MENU_PREFS_KEY, null);
    if (fromPlatform && typeof fromPlatform === 'object') {
      return sanitizeMenuPrefs(fromPlatform);
    }
    try {
      const raw = window.localStorage?.getItem(MENU_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return sanitizeMenuPrefs(parsed);
        }
      }
    } catch {
      // Ignore localStorage parse or security errors
    }
    return { ...DEFAULT_MENU_PREFS };
  };

  const [, , , savedMatch, savedSettings, savedMenuPrefs] = await Promise.all([
    document.fonts.ready,
    boardScene.loadModels(),
    sound.preload(),
    loadSavedMatchSafe(),
    loadSettingsSafe(),
    loadMenuPrefsSafe(),
  ]);

  currentSettings = { ...savedSettings };
  sound.setMuted(savedSettings.muted);
  applySlowMovements(savedSettings.slowMovements, false);
  lastSavedMatch = savedMatch;
  boardScene.refreshBoardTextures();
  ui.applyMenuPrefs(savedMenuPrefs);
  ui.syncMuteUI();
  ui.setSavedMatch(lastSavedMatch);
  ui.setSlowMovements(savedSettings.slowMovements);
  ui.setReady();
  ui.render();
  syncWindowGameState();

  // Main render loop with THREE.Timer
  const timer = new THREE.Timer();
  const tick = (now: number) => {
    requestAnimationFrame(tick);
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05);
    engine.update(dt);
    boardScene.update(dt);
    ui.update(dt);
    boardScene.render();
  };
  requestAnimationFrame(tick);
}

bootstrap().catch((err) => {
  console.error('Kiraku Board Game boot error:', err);
});
