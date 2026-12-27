import { EventEmitter } from 'eventemitter3';
import {
  ACCENT_COLORS,
  AVATAR_OPTIONS,
  BOARD_TILES,
  BOT_ROSTER,
  DISTRICTS,
  PERKS,
  TIER_NAMES,
  TIER_RENT_MULT,
} from './boardData';
import type {
  ActiveWorldEvent,
  AvatarId,
  BotDifficulty,
  DistrictId,
  GameConfig,
  LogEntry,
  ModalPrompt,
  PerkDef,
  PerkId,
  PlayerState,
  PropertyState,
  RoundPresetId,
  SavedMatchState,
  ScreenState,
  TurnPhase,
  WildcardEventId,
  WildcardRevealPayload,
} from './types';

export interface EngineEvents {
  stateChanged: () => void;
  diceRolled: (d1: number, d2: number) => void;
  tokenHop: (playerId: string, tileIndex: number, playerIdx: number, totalPlayers: number) => void;
  sfx: (key: 'click' | 'hop' | 'dice' | 'cash' | 'buy' | 'upgrade' | 'event' | 'win' | 'bankrupt') => void;
  cameraMode: (mode: 'title' | 'overview' | 'follow', playerId?: string) => void;
  highlightTile: (tileIndex: number | null, color?: string) => void;
  propertiesChanged: () => void;
  toast: (text: string, accent: string) => void;
  matchFinished: () => void;
}

const STARTING_CASH = 1500;
const PAYDAY_BASE = 400;
export const MAX_ROUNDS = 20;

export class GameEngine extends EventEmitter<EngineEvents> {
  public screen: ScreenState = 'title';
  public players: PlayerState[] = [];
  public properties = new Map<number, PropertyState>();
  public activePlayerIndex = 0;
  public round = 1;
  public maxRounds: 20 | 40 | 60 = 20;
  public roundPreset: RoundPresetId = 'basic';
  public botDifficulty: BotDifficulty = 'normal';
  public currentConfig: GameConfig = {
    mode: 'bots',
    botCount: 1,
    localPlayerCount: 2,
    playerAvatar: 'crown',
    playerColor: '#C1FC32',
    maxRounds: 20,
    roundPreset: 'basic',
    botDifficulty: 'normal',
  };
  public slowMovements = false;
  public phase: TurnPhase = 'await_roll';
  public lastDice: [number, number] = [1, 1];
  public activeEvent: ActiveWorldEvent | null = null;
  public wildcardReveal: WildcardRevealPayload | null = null;
  public modal: ModalPrompt | null = null;
  public logs: LogEntry[] = [];
  public botStatusBanner: string | null = null;
  public winner: PlayerState | null = null;
  public paused = false;

  private logSeq = 1;
  private phaseTimer = 0;
  private pendingSteps = 0;
  private stepCooldown = 0;
  private botSecretTimer = 0;
  private pendingBotAction: (() => void) | null = null;

  constructor() {
    super();
    this.initEmptyBoard();
  }

  private initEmptyBoard(): void {
    this.properties.clear();
    for (const t of BOARD_TILES) {
      if (t.kind === 'property') {
        this.properties.set(t.index, {
          tileIndex: t.index,
          ownerId: null,
          tier: 0,
          coInvestors: [],
        });
      }
    }
  }

  public startNewGame(config: GameConfig): void {
    this.initEmptyBoard();
    const mode = config.mode === 'local' ? 'local' : 'bots';
    const localPlayerCount = (config.localPlayerCount === 3 || config.localPlayerCount === 4 ? config.localPlayerCount : 2) as 2 | 3 | 4;
    this.currentConfig = { ...config, mode, localPlayerCount };
    this.round = 1;
    this.maxRounds = config.maxRounds ?? 20;
    this.roundPreset = config.roundPreset ?? 'basic';
    this.botDifficulty = config.botDifficulty ?? (this.maxRounds === 60 ? 'medium' : 'normal');
    this.activePlayerIndex = 0;
    this.phase = 'await_roll';
    this.activeEvent = null;
    this.wildcardReveal = null;
    this.modal = null;
    this.botStatusBanner = null;
    this.winner = null;
    this.paused = false;
    this.logs = [];
    this.pendingSteps = 0;
    this.pendingBotAction = null;

    const remainingAvatars = AVATAR_OPTIONS.map((a) => a.id).filter((id) => id !== config.playerAvatar);
    const remainingColors = ACCENT_COLORS.map((c) => c.hex).filter((hex) => hex !== config.playerColor);

    if (mode === 'local') {
      const locals: PlayerState[] = [
        {
          id: 'player_1',
          name: 'P1',
          isHuman: true,
          avatar: config.playerAvatar,
          color: config.playerColor,
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0,
        },
      ];
      for (let i = 1; i < localPlayerCount; i++) {
        locals.push({
          id: `player_${i + 1}`,
          name: `P${i + 1}`,
          isHuman: true,
          avatar: remainingAvatars[(i - 1) % remainingAvatars.length] as AvatarId,
          color: remainingColors[(i - 1) % remainingColors.length],
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0,
        });
      }
      this.players = locals;
    } else {
      // Solo vs AI Bots
      const human: PlayerState = {
        id: 'human',
        name: 'YOU',
        isHuman: true,
        avatar: config.playerAvatar,
        color: config.playerColor,
        cash: STARTING_CASH,
        tileIndex: 0,
        bankrupt: false,
        perks: [],
        lapsCompleted: 0,
      };

      const bots: PlayerState[] = [];
      for (let i = 0; i < config.botCount; i++) {
        const roster = BOT_ROSTER[i];
        bots.push({
          id: `bot_${i + 1}`,
          name: roster.name,
          isHuman: false,
          avatar: remainingAvatars[i % remainingAvatars.length] as AvatarId,
          color: remainingColors[i % remainingColors.length],
          personality: roster.personality,
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0,
        });
      }
      this.players = [human, ...bots];
    }

    this.screen = 'playing';

    if (mode === 'local') {
      this.addLog(`Local Match started! ${this.players.length}-Player Pass & Play (${this.maxRounds} Rounds).`, '#C1FC32');
    } else {
      const modeTag = this.botDifficulty === 'medium' ? `${this.maxRounds} Rounds · Medium Bots` : `${this.maxRounds} Rounds`;
      this.addLog(`Match started! ${config.botCount === 1 ? '1v1 Duel' : `${this.players.length}-Player Tycoon Cup`} (${modeTag}).`, '#C1FC32');
    }
    this.emit('propertiesChanged');
    this.emit('cameraMode', 'overview');
    this.emit('highlightTile', null);
    this.emit('stateChanged');
  }

  public exportSaveState(): SavedMatchState | null {
    if (this.screen !== 'playing' || this.players.length === 0) return null;
    const isHumanDecision = this.phase === 'decision' && Boolean(this.activePlayer?.isHuman);
    return {
      schemaVersion: 1,
      savedAt: Date.now(),
      config: { ...this.currentConfig },
      players: this.players.map((p) => ({ ...p, perks: [...p.perks] })),
      properties: Array.from(this.properties.values()).map((pr) => ({
        ...pr,
        coInvestors: [...pr.coInvestors],
      })),
      activePlayerIndex: this.activePlayerIndex,
      round: this.round,
      maxRounds: this.maxRounds,
      roundPreset: this.roundPreset,
      botDifficulty: this.botDifficulty,
      lastDice: [this.lastDice[0], this.lastDice[1]],
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
      phase: isHumanDecision ? 'decision' : 'await_roll',
      modal: isHumanDecision && this.modal ? structuredClone(this.modal) : null,
      wildcardReveal: isHumanDecision && this.wildcardReveal ? { ...this.wildcardReveal } : null,
    };
  }

  public restoreSavedGame(saved: SavedMatchState): boolean {
    if (!saved || saved.schemaVersion !== 1 || !Array.isArray(saved.players) || saved.players.length < 2) {
      return false;
    }

    this.initEmptyBoard();
    const validMaxRounds: 20 | 40 | 60 =
      saved.maxRounds === 60 ? 60 : saved.maxRounds === 40 ? 40 : 20;
    const validPreset: RoundPresetId =
      saved.roundPreset === 'pro' || saved.roundPreset === 'businessman' ? saved.roundPreset : 'basic';
    const validDiff: BotDifficulty =
      saved.botDifficulty === 'medium' ? 'medium' : validMaxRounds === 60 ? 'medium' : 'normal';

    this.maxRounds = validMaxRounds;
    this.roundPreset = validPreset;
    this.botDifficulty = validDiff;
    this.round = Number.isFinite(saved.round) ? Math.max(1, Math.min(validMaxRounds, Math.floor(saved.round))) : 1;

    const validPerkIds = new Set<PerkId>(PERKS.map((pk) => pk.id));
    this.players = saved.players.map((p) => ({
      id: String(p.id),
      name: String(p.name),
      isHuman: Boolean(p.isHuman),
      avatar: AVATAR_OPTIONS.some((a) => a.id === p.avatar) ? p.avatar : 'crown',
      color: typeof p.color === 'string' ? p.color : '#C1FC32',
      personality: p.personality,
      cash: Number.isFinite(p.cash) ? Math.round(p.cash) : STARTING_CASH,
      tileIndex: Number.isFinite(p.tileIndex)
        ? ((Math.floor(p.tileIndex) % BOARD_TILES.length) + BOARD_TILES.length) % BOARD_TILES.length
        : 0,
      bankrupt: Boolean(p.bankrupt),
      perks: Array.isArray(p.perks) ? p.perks.filter((pk): pk is PerkId => validPerkIds.has(pk)) : [],
      lapsCompleted: Number.isFinite(p.lapsCompleted) ? Math.max(0, Math.floor(p.lapsCompleted)) : 0,
    }));

    const validPlayerIds = new Set(this.players.map((p) => p.id));
    if (Array.isArray(saved.properties)) {
      for (const pr of saved.properties) {
        const slot = this.properties.get(pr.tileIndex);
        if (!slot) continue;
        slot.ownerId = typeof pr.ownerId === 'string' && validPlayerIds.has(pr.ownerId) ? pr.ownerId : null;
        slot.tier = pr.tier === 1 || pr.tier === 2 || pr.tier === 3 ? pr.tier : 0;
        slot.coInvestors = Array.isArray(pr.coInvestors)
          ? pr.coInvestors.filter((id): id is string => typeof id === 'string' && validPlayerIds.has(id))
          : [];
      }
    }

    const activeIdx = Number.isFinite(saved.activePlayerIndex)
      ? Math.max(0, Math.min(this.players.length - 1, Math.floor(saved.activePlayerIndex)))
      : 0;
    this.activePlayerIndex = activeIdx;
    const inferredMode = saved.config?.mode === 'local' || this.players.every((p) => p.isHuman) ? 'local' : 'bots';
    const inferredLocalCount = Math.max(2, Math.min(4, this.players.length)) as 2 | 3 | 4;
    this.currentConfig = {
      mode: inferredMode,
      botCount: Math.max(1, Math.min(3, this.players.length - 1)) as 1 | 2 | 3,
      localPlayerCount: saved.config?.localPlayerCount ?? inferredLocalCount,
      playerAvatar: this.players[0]?.avatar ?? 'crown',
      playerColor: this.players[0]?.color ?? '#C1FC32',
      maxRounds: validMaxRounds,
      roundPreset: validPreset,
      botDifficulty: validDiff,
    };

    this.lastDice =
      Array.isArray(saved.lastDice) && saved.lastDice.length === 2
        ? [
            Math.max(1, Math.min(6, Number(saved.lastDice[0]) || 1)),
            Math.max(1, Math.min(6, Number(saved.lastDice[1]) || 1)),
          ]
        : [1, 1];
    const validEvents: WildcardEventId[] = ['market_crash', 'tax_audit', 'blockade_riot', 'neon_boom'];
    this.activeEvent =
      saved.activeEvent &&
      validEvents.includes(saved.activeEvent.id) &&
      typeof saved.activeEvent.name === 'string' &&
      Number.isFinite(saved.activeEvent.turnsLeft) &&
      saved.activeEvent.turnsLeft > 0
        ? {
            ...saved.activeEvent,
            turnsLeft: Math.max(1, Math.min(5, Math.floor(saved.activeEvent.turnsLeft))),
          }
        : null;
    this.winner = null;
    this.paused = false;
    this.botStatusBanner = null;
    this.pendingSteps = 0;
    this.pendingBotAction = null;
    this.logs = [];

    const active = this.activePlayer;
    if (saved.phase === 'decision' && active?.isHuman && (saved.modal || saved.wildcardReveal)) {
      this.phase = 'decision';
      this.modal = saved.modal ? structuredClone(saved.modal) : null;
      this.wildcardReveal = saved.wildcardReveal ? { ...saved.wildcardReveal } : null;
      this.phaseTimer = 0;
    } else {
      this.phase = 'await_roll';
      this.modal = null;
      this.wildcardReveal = null;
      this.phaseTimer = active?.isHuman ? 0 : 0.7;
    }

    this.screen = 'playing';
    this.addLog(`Resumed match at Round ${this.round}/${this.maxRounds}!`, '#C1FC32');
    this.emit('propertiesChanged');
    this.emit('cameraMode', 'overview');
    this.emit('highlightTile', null);
    this.emit('stateChanged');
    return true;
  }

  public returnToTitle(): void {
    this.screen = 'title';
    this.paused = false;
    this.modal = null;
    this.wildcardReveal = null;
    this.botStatusBanner = null;
    this.emit('cameraMode', 'title');
    this.emit('highlightTile', null);
    this.emit('stateChanged');
  }

  public get activePlayer(): PlayerState {
    return this.players[this.activePlayerIndex] ?? this.players[0];
  }

  public get isLocalMultiplayer(): boolean {
    return this.currentConfig.mode === 'local' || (this.players.length >= 2 && this.players.every((p) => p.isHuman));
  }

  public get humanPlayer(): PlayerState | undefined {
    const active = this.activePlayer;
    if (active?.isHuman) return active;
    return this.players.find((p) => p.isHuman);
  }

  public getOwnedProperties(playerId: string): PropertyState[] {
    const out: PropertyState[] = [];
    for (const p of this.properties.values()) {
      if (p.ownerId === playerId) out.push(p);
    }
    return out;
  }

  public getOwnedDistricts(playerId: string): DistrictId[] {
    const owned: DistrictId[] = [];
    for (const d of Object.values(DISTRICTS)) {
      const allOwned = d.propertyIndices.every((idx) => this.properties.get(idx)?.ownerId === playerId);
      if (allOwned) owned.push(d.id);
    }
    return owned;
  }

  public getNetWorth(player: PlayerState): number {
    let total = player.cash;
    for (const prop of this.properties.values()) {
      const def = BOARD_TILES[prop.tileIndex];
      if (prop.ownerId === player.id) {
        const base = def.price ?? 0;
        const upg = (def.upgradeCost ?? 0) * prop.tier;
        total += base + upg;
      }
      if (prop.coInvestors.includes(player.id)) {
        total += Math.round(((def.price ?? 0) + (def.upgradeCost ?? 0) * 3) * 0.4);
      }
    }
    return Math.round(total);
  }

  public getEffectivePrice(tileIndex: number): number {
    const def = BOARD_TILES[tileIndex];
    let price = def.price ?? 200;
    if (this.activeEvent?.id === 'market_crash') {
      price = Math.round(price * 0.7);
    }
    return price;
  }

  public getEffectiveUpgradeCost(tileIndex: number, player: PlayerState): number {
    const def = BOARD_TILES[tileIndex];
    let cost = def.upgradeCost ?? 150;
    if (player.perks.includes('renovation_coupon')) {
      cost = Math.round(cost * 0.75);
    }
    return cost;
  }

  public getEffectiveRent(tileIndex: number): number {
    const def = BOARD_TILES[tileIndex];
    const prop = this.properties.get(tileIndex);
    if (!def.baseRent || !prop || !prop.ownerId) return 0;

    // Blockade Riot freezes tolls on the target district
    if (this.activeEvent?.id === 'blockade_riot' && this.activeEvent.targetDistrict === def.district) {
      return 0;
    }

    let rent = def.baseRent * TIER_RENT_MULT[prop.tier];
    // Full district bonus adds +25% rent power
    if (def.district && this.getOwnedDistricts(prop.ownerId).includes(def.district)) {
      rent *= 1.25;
    }
    if (this.activeEvent?.id === 'market_crash') {
      rent *= 0.7;
    } else if (this.activeEvent?.id === 'neon_boom' && this.activeEvent.targetDistrict === def.district) {
      rent *= 1.4;
    }
    return Math.round(rent);
  }

  public addLog(text: string, accent = '#FFFFFF'): void {
    this.logs.unshift({ id: this.logSeq++, text, accent });
    while (this.logs.length > 3) this.logs.pop();
    this.emit('toast', text, accent);
  }

  public rollDice(): void {
    if (this.screen !== 'playing' || this.phase !== 'await_roll') return;
    const p = this.activePlayer;
    if (!p || p.bankrupt) return;

    this.modal = null;
    const d1 = 1 + Math.floor(Math.random() * 6);
    const d2 = 1 + Math.floor(Math.random() * 6);
    this.lastDice = [d1, d2];
    this.pendingSteps = d1 + d2;
    this.phase = 'rolling';
    this.phaseTimer = 0.90;

    this.emit('sfx', 'dice');
    this.emit('diceRolled', d1, d2);
    this.emit('cameraMode', 'overview');
    this.addLog(`${p.name} rolled ${d1} + ${d2} = ${d1 + d2}!`, p.color);
    this.emit('stateChanged');
  }

  public update(dt: number): void {
    if (this.paused || this.screen !== 'playing') return;

    if (this.phase === 'rolling') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.phase = 'moving';
        this.stepCooldown = 0.06;
        // Zoom camera smoothly onto active moving token!
        this.emit('cameraMode', 'follow', this.activePlayer.id);
        this.emit('stateChanged');
      }
      return;
    }

    if (this.phase === 'moving') {
      this.stepCooldown -= dt;
      if (this.stepCooldown <= 0) {
        if (this.pendingSteps > 0) {
          this.stepOneTile();
          this.pendingSteps--;
          this.stepCooldown = this.slowMovements ? 0.58 : 0.28;
        } else {
          this.onLandedOnTile();
        }
      }
      return;
    }

    if (this.phase === 'bot_thinking') {
      this.botSecretTimer -= dt;
      if (this.botSecretTimer <= 0) {
        const fn = this.pendingBotAction;
        this.pendingBotAction = null;
        this.botStatusBanner = null;
        if (fn) fn();
      }
      return;
    }

    if (this.phase === 'event_banner') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.modal = null;
        this.wildcardReveal = null;
        this.advanceTurn();
      }
      return;
    }

    // Auto-roll for bots when it's their turn
    if (this.phase === 'await_roll' && !this.activePlayer.isHuman) {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.rollDice();
      }
    }
  }

  private stepOneTile(): void {
    const p = this.activePlayer;
    const prevTile = p.tileIndex;
    p.tileIndex = (p.tileIndex + 1) % BOARD_TILES.length;

    this.emit('sfx', 'hop');
    this.emit('tokenHop', p.id, p.tileIndex, this.activePlayerIndex, this.players.length);

    // Passed Start / Payday Plaza!
    if (p.tileIndex === 0 && prevTile !== 0) {
      p.lapsCompleted++;
      const ownedDistricts = this.getOwnedDistricts(p.id).length;
      const ratePerDistrict = p.perks.includes('district_magnate') ? 0.075 : 0.05;
      const districtBonus = Math.round(this.getNetWorth(p) * ownedDistricts * ratePerDistrict);
      const totalPay = PAYDAY_BASE + districtBonus;
      p.cash += totalPay;
      this.emit('sfx', 'cash');
      if (ownedDistricts > 0) {
        this.addLog(`${p.name} passed Payday! +$${PAYDAY_BASE} + $${districtBonus} (${ownedDistricts}x District Bonus)!`, '#C1FC32');
      } else {
        this.addLog(`${p.name} passed Payday Plaza! +$${PAYDAY_BASE}`, '#C1FC32');
      }
    }

    // Pass-By Toll perk check when hopping past an upgraded rival property (not final tile)
    if (this.pendingSteps > 1) {
      const prop = this.properties.get(p.tileIndex);
      if (prop && prop.ownerId && prop.ownerId !== p.id && prop.tier > 0) {
        const owner = this.players.find((o) => o.id === prop.ownerId && !o.bankrupt);
        if (owner && owner.perks.includes('pass_by_toll')) {
          const toll = Math.max(8, Math.round(this.getNetWorth(p) * 0.003));
          p.cash -= toll;
          owner.cash += toll;
          this.addLog(`Pass-By Toll (0.3%): ${p.name} paid $${toll} to ${owner.name}`, '#7E50B5');
        }
      }
    }

    this.emit('stateChanged');
  }

  private onLandedOnTile(): void {
    const p = this.activePlayer;
    const tile = BOARD_TILES[p.tileIndex];

    // Check Landing Tithe perk for any rival who owns a property on or adjacent to this tile
    this.triggerLandingTithe(p, tile.index);

    if (tile.kind === 'start') {
      p.cash += 150;
      this.emit('sfx', 'cash');
      this.addLog(`${p.name} landed directly on Payday Plaza! Extra +$150!`, '#C1FC32');
      this.finishActionBrief();
      return;
    }

    if (tile.kind === 'lounge') {
      p.cash += 150;
      this.emit('sfx', 'cash');
      this.addLog(`${p.name} chilled at Sketch Lounge! +$150 Street Grant.`, '#FFFFFF');
      this.finishActionBrief();
      return;
    }

    if (tile.kind === 'market') {
      const bonus = 200;
      p.cash += bonus;
      this.emit('sfx', 'cash');
      this.addLog(`${p.name} hit Market Hub! +$${bonus} Dividend.`, '#C1FC32');
      this.finishActionBrief();
      return;
    }

    if (tile.kind === 'tax') {
      const rate = p.perks.includes('audit_shield') ? 0.04 : 0.08;
      const fee = Math.max(40, Math.round(Math.max(0, p.cash) * rate));
      p.cash -= fee;
      this.emit('sfx', 'event');
      this.addLog(`Tax Audit! ${p.name} paid $${fee} (${Math.round(rate * 100)}%).`, '#FF5E9C');
      this.checkBankruptcy(p);
      this.finishActionBrief();
      return;
    }

    if (tile.kind === 'event') {
      this.triggerWildcardEvent(p);
      return;
    }

    if (tile.kind === 'perk') {
      this.triggerPerkLab(p);
      return;
    }

    // Property tile
    const prop = this.properties.get(tile.index)!;
    if (!prop.ownerId) {
      if (p.isHuman) {
        this.phase = 'decision';
        this.modal = { type: 'buy_property', tileIndex: tile.index };
        this.emit('stateChanged');
      } else {
        this.scheduleBotSecretDecision(`${p.name} is evaluating ${tile.name}...`, () => {
          this.botDecideUnowned(p, tile.index);
        });
      }
      return;
    }

    if (prop.ownerId === p.id) {
      if (prop.tier < 3) {
        if (p.isHuman) {
          this.phase = 'decision';
          this.modal = { type: 'land_owned', tileIndex: tile.index };
          this.emit('stateChanged');
        } else {
          this.scheduleBotSecretDecision(`${p.name} is inspecting blueprints...`, () => {
            this.botDecideUpgrade(p, tile.index);
          });
        }
      } else {
        this.addLog(`${p.name} visited their maxed Skyscraper at ${tile.name}.`, p.color);
        this.finishActionBrief();
      }
      return;
    }

    // Opponent's property!
    const rent = this.getEffectiveRent(tile.index);
    const buyoutCost = Math.round((this.getEffectivePrice(tile.index) + (tile.upgradeCost ?? 0) * prop.tier) * 1.55);
    const canCoInvest = prop.tier === 3 && !prop.coInvestors.includes(p.id);
    const coInvestCost = Math.round(((tile.price ?? 200) + (tile.upgradeCost ?? 150) * 3) * 0.4);

    if (p.isHuman) {
      this.phase = 'decision';
      this.modal = {
        type: 'opponent_property',
        tileIndex: tile.index,
        rentDue: rent,
        buyoutCost,
        coInvestCost,
        canCoInvest,
      };
      this.emit('stateChanged');
    } else {
      this.scheduleBotSecretDecision(`${p.name} landed on rival turf — making secret move...`, () => {
        this.botDecideOpponentTile(p, tile.index, rent, buyoutCost, canCoInvest, coInvestCost);
      });
    }
  }

  private triggerLandingTithe(mover: PlayerState, landedIndex: number): void {
    const adjacent = [
      landedIndex,
      (landedIndex + 1) % BOARD_TILES.length,
      (landedIndex + BOARD_TILES.length - 1) % BOARD_TILES.length,
    ];
    const paidOwners = new Set<string>();
    for (const idx of adjacent) {
      const prop = this.properties.get(idx);
      if (!prop || !prop.ownerId || prop.ownerId === mover.id || paidOwners.has(prop.ownerId)) continue;
      const owner = this.players.find((o) => o.id === prop.ownerId && !o.bankrupt);
      if (owner && owner.perks.includes('landing_tithe')) {
        paidOwners.add(owner.id);
        const tithe = Math.max(12, Math.round(this.getNetWorth(owner) * 0.005));
        owner.cash += tithe;
        this.addLog(`Landing Tithe (+0.5%): ${owner.name} earned +$${tithe}!`, '#C1FC32');
      }
    }
  }

  private triggerPerkLab(p: PlayerState): void {
    const unownedPerks = PERKS.filter((pk) => !p.perks.includes(pk.id));
    const pool = unownedPerks.length > 0 ? unownedPerks : PERKS;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);

    if (p.isHuman) {
      this.phase = 'decision';
      this.modal = { type: 'perk_pick', perkChoices: shuffled };
      this.emit('sfx', 'upgrade');
      this.emit('stateChanged');
    } else {
      this.scheduleBotSecretDecision(`${p.name} is picking a secret Perk...`, () => {
        const priority: PerkId[] = [
          'district_magnate',
          'renovation_coupon',
          'landing_tithe',
          'pass_by_toll',
          'co_invest_boost',
          'audit_shield',
        ];
        const chosen =
          this.botDifficulty === 'medium'
            ? [...shuffled].sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id))[0]
            : shuffled[0];
        if (chosen && !p.perks.includes(chosen.id)) {
          p.perks.push(chosen.id);
        } else {
          p.cash += 180;
        }
        this.emit('sfx', 'upgrade');
        this.addLog(`${p.name} equipped Perk: ${chosen.name}!`, '#7E50B5');
        this.finishActionBrief();
      });
    }
  }

  private triggerWildcardEvent(triggerPlayer: PlayerState): void {
    const events: WildcardEventId[] = ['market_crash', 'tax_audit', 'blockade_riot', 'neon_boom'];
    const pick = events[Math.floor(Math.random() * events.length)];
    const districtIds = Object.keys(DISTRICTS) as DistrictId[];
    const randDist = districtIds[Math.floor(Math.random() * districtIds.length)];
    const distName = DISTRICTS[randDist].name;

    this.emit('sfx', 'event');

    let accent = '#7E50B5';
    let targetDistrictName: string | undefined;

    if (pick === 'market_crash') {
      accent = '#FF5E9C';
      this.activeEvent = {
        id: 'market_crash',
        name: 'MARKET CRASH',
        description: 'Property prices & rents drop -30% for 3 rounds! Great time to scoop up streets.',
        turnsLeft: 3,
      };
      this.addLog(`WILDCARD: Market Crash! Prices & rents -30% for 3 rounds.`, '#FF5E9C');
    } else if (pick === 'tax_audit') {
      accent = '#FF5E9C';
      for (const pl of this.players) {
        if (pl.bankrupt) continue;
        const rate = pl.perks.includes('audit_shield') ? 0.03 : 0.06;
        const tax = Math.max(30, Math.round(Math.max(0, pl.cash) * rate));
        pl.cash -= tax;
        this.checkBankruptcy(pl);
      }
      this.activeEvent = {
        id: 'tax_audit',
        name: 'CITYWIDE TAX AUDIT',
        description: 'All tycoons paid a 6% cash audit fee (3% with Audit Shield)!',
        turnsLeft: 1,
      };
      this.addLog(`WILDCARD: Citywide Tax Audit hit all players!`, '#FF5E9C');
    } else if (pick === 'blockade_riot') {
      accent = '#7E50B5';
      targetDistrictName = distName;
      this.activeEvent = {
        id: 'blockade_riot',
        name: 'BLOCKADE RIOT',
        description: `${distName} is blockaded for 3 rounds! All tolls in ${distName} are waived.`,
        turnsLeft: 3,
        targetDistrict: randDist,
      };
      this.addLog(`WILDCARD: Blockade Riot froze tolls in ${distName}!`, '#7E50B5');
    } else {
      accent = '#C1FC32';
      targetDistrictName = distName;
      this.activeEvent = {
        id: 'neon_boom',
        name: 'NEON DISTRICT BOOM',
        description: `${distName} surges +40% rent for 3 rounds!`,
        turnsLeft: 3,
        targetDistrict: randDist,
      };
      this.addLog(`WILDCARD: Neon Boom boosted ${distName} rents +40%!`, '#C1FC32');
    }

    this.wildcardReveal = {
      id: pick,
      title: this.activeEvent.name,
      description: this.activeEvent.description,
      tag: triggerPlayer.isHuman ? 'WILDCARD DROP' : `DRAWN BY ${triggerPlayer.name}`,
      accent,
      triggeredBy: triggerPlayer.name,
      isHuman: triggerPlayer.isHuman,
      turnsLeft: this.activeEvent.turnsLeft,
      targetDistrictName,
    };

    this.emit('propertiesChanged');
    if (triggerPlayer.isHuman) {
      this.phase = 'decision';
      this.modal = null;
      this.emit('stateChanged');
    } else {
      this.phase = 'event_banner';
      this.phaseTimer = 2.6;
      this.emit('stateChanged');
    }
  }

  public dismissWildcardReveal(): void {
    if (!this.wildcardReveal) return;
    this.wildcardReveal = null;
    this.modal = null;
    if (this.phase === 'decision' || this.phase === 'event_banner') {
      this.advanceTurn();
    } else {
      this.emit('stateChanged');
    }
  }

  // --- Human Decision Handlers ---

  public humanBuyProperty(tileIndex: number): void {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== 'decision') return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    const price = this.getEffectivePrice(tileIndex);
    if (!prop || prop.ownerId || p.cash < price) return;

    p.cash -= price;
    prop.ownerId = p.id;
    prop.tier = 1; // Automatically builds Tier 1 Street Kiosk on purchase so 3D board pops immediately!
    this.emit('sfx', 'buy');
    this.addLog(`${p.name} bought ${def.name} for $${price} (Street Kiosk built)!`, p.color);
    this.checkDistrictCompleteToast(p, def.district);
    this.modal = null;
    this.emit('propertiesChanged');
    this.advanceTurn();
  }

  public humanUpgradeProperty(tileIndex: number, closeModal = true): boolean {
    const p = this.humanPlayer;
    if (!p || p.bankrupt) return false;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || prop.ownerId !== p.id || prop.tier >= 3) return false;
    const cost = this.getEffectiveUpgradeCost(tileIndex, p);
    if (p.cash < cost) return false;

    p.cash -= cost;
    prop.tier = (prop.tier + 1) as 1 | 2 | 3;
    this.emit('sfx', 'upgrade');
    this.addLog(`${p.name} renovated ${def.name} -> ${TIER_NAMES[prop.tier]}!`, p.color);
    if (prop.tier === 3) {
      this.addLog(`${def.name} reached MAX TOWER! Co-Investment unlocked!`, '#7E50B5');
    }
    this.emit('propertiesChanged');
    if (closeModal && this.phase === 'decision') {
      this.modal = null;
      this.advanceTurn();
    } else {
      this.emit('stateChanged');
    }
    return true;
  }

  public humanPayRent(tileIndex: number): void {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== 'decision') return;
    this.executeRentPayment(p, tileIndex);
    this.modal = null;
    this.advanceTurn();
  }

  public humanAttemptBuyout(tileIndex: number): void {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== 'decision') return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId || prop.ownerId === p.id) return;
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (!owner) return;

    const buyoutCost = Math.round((this.getEffectivePrice(tileIndex) + (def.upgradeCost ?? 0) * prop.tier) * 1.55);
    if (p.cash < buyoutCost) return;

    // Local Multiplayer: ask the human property owner directly face-to-face
    if (owner.isHuman) {
      this.modal = {
        type: 'buyout_offer',
        tileIndex,
        buyoutCost,
        rentDue: this.getEffectiveRent(tileIndex),
        offerFromPlayerId: p.id,
      };
      this.emit('sfx', 'click');
      this.emit('stateChanged');
      return;
    }

    this.modal = null;
    // Secret bot decision: does the bot accept the buyout or block it?
    this.scheduleBotSecretDecision(`${owner.name} is secretly reviewing ${p.name}'s $${buyoutCost} buyout...`, () => {
      const ownsDistrict = Boolean(def.district && this.getOwnedDistricts(owner.id).includes(def.district));
      const acceptChance = this.botDifficulty === 'medium'
        ? (ownsDistrict ? 0.12 : owner.cash < 320 ? 0.85 : 0.32)
        : (owner.personality === 'cautious' || owner.cash < 500 ? 1 : 0.62);
      const botAccepts = Math.random() < acceptChance;
      if (botAccepts) {
        p.cash -= buyoutCost;
        owner.cash += buyoutCost;
        prop.ownerId = p.id;
        this.emit('sfx', 'buy');
        this.addLog(`BUYOUT ACCEPTED! ${owner.name} sold ${def.name} to ${p.name} for $${buyoutCost}!`, '#C1FC32');
        this.checkDistrictCompleteToast(p, def.district);
        this.emit('propertiesChanged');
      } else {
        this.addLog(`BUYOUT REJECTED! ${owner.name} defended ${def.name} — paying rent instead.`, '#FF5E9C');
        this.executeRentPayment(p, tileIndex);
      }
      this.advanceTurn();
    });
  }

  public humanRespondBuyout(accept: boolean): void {
    const modal = this.modal;
    if (!modal || modal.type !== 'buyout_offer' || modal.tileIndex === undefined) return;
    const tileIndex = modal.tileIndex;
    const buyer = this.activePlayer;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId) {
      this.modal = null;
      this.advanceTurn();
      return;
    }
    const owner = this.players.find((o) => o.id === prop.ownerId);
    const buyoutCost = modal.buyoutCost ?? 0;

    this.modal = null;
    if (accept && owner && buyer.cash >= buyoutCost) {
      buyer.cash -= buyoutCost;
      owner.cash += buyoutCost;
      prop.ownerId = buyer.id;
      this.emit('sfx', 'buy');
      this.addLog(`BUYOUT ACCEPTED! ${owner.name} sold ${def.name} to ${buyer.name} for $${buyoutCost}!`, '#C1FC32');
      this.checkDistrictCompleteToast(buyer, def.district);
      this.emit('propertiesChanged');
    } else {
      this.addLog(`BUYOUT REJECTED! ${owner?.name ?? 'Owner'} defended ${def.name} — paying rent instead.`, '#FF5E9C');
      this.executeRentPayment(buyer, tileIndex);
    }
    this.advanceTurn();
  }

  public humanCoInvest(tileIndex: number): void {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== 'decision') return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || prop.tier < 3 || prop.coInvestors.includes(p.id)) return;
    const cost = Math.round(((def.price ?? 200) + (def.upgradeCost ?? 150) * 3) * 0.4);
    if (p.cash < cost) return;

    p.cash -= cost;
    prop.coInvestors.push(p.id);
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (owner) owner.cash += Math.round(cost * 0.5);
    this.emit('sfx', 'upgrade');
    this.addLog(`${p.name} CO-INVESTED in ${def.name} Tower! Earning +0.4% returns every turn!`, '#4AE8FF');
    this.modal = null;
    this.advanceTurn();
  }

  public humanPickPerk(perkId: PerkId): void {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== 'decision') return;
    const perk = PERKS.find((pk) => pk.id === perkId);
    if (perk && !p.perks.includes(perkId)) {
      p.perks.push(perkId);
      this.addLog(`${p.name} equipped Perk: ${perk.name} (${perk.badge})!`, perk.color);
    } else {
      p.cash += 200;
      this.addLog(`${p.name}'s duplicate Perk converted to +$200 Cash!`, '#C1FC32');
    }
    this.emit('sfx', 'buy');
    this.modal = null;
    this.advanceTurn();
  }

  public humanPassOrCloseModal(): void {
    if (this.modal?.type === 'upgrade_drawer') {
      this.modal = null;
      this.emit('stateChanged');
      return;
    }
    if (this.phase === 'decision') {
      this.modal = null;
      this.advanceTurn();
    }
  }

  public openUpgradeDrawer(): void {
    if (
      this.screen !== 'playing' ||
      !this.activePlayer.isHuman ||
      this.phase !== 'await_roll' ||
      this.activePlayer.tileIndex !== 0
    ) {
      return;
    }
    this.modal = { type: 'upgrade_drawer' };
    this.emit('sfx', 'click');
    this.emit('stateChanged');
  }

  // --- Bot Secret Decision AI ---

  private scheduleBotSecretDecision(banner: string, action: () => void): void {
    this.phase = 'bot_thinking';
    this.botStatusBanner = banner;
    this.botSecretTimer = 0.72;
    this.pendingBotAction = action;
    this.emit('stateChanged');
  }

  private wouldCompleteDistrict(playerId: string, tileIndex: number): boolean {
    const def = BOARD_TILES[tileIndex];
    if (!def.district) return false;
    const dist = DISTRICTS[def.district];
    return dist.propertyIndices.every((idx) => idx === tileIndex || this.properties.get(idx)?.ownerId === playerId);
  }

  private blocksRivalDistrict(botId: string, tileIndex: number): boolean {
    const def = BOARD_TILES[tileIndex];
    if (!def.district) return false;
    const dist = DISTRICTS[def.district];
    const rivalCounts = new Map<string, number>();
    for (const idx of dist.propertyIndices) {
      if (idx === tileIndex) continue;
      const oid = this.properties.get(idx)?.ownerId;
      if (oid && oid !== botId) {
        rivalCounts.set(oid, (rivalCounts.get(oid) ?? 0) + 1);
      }
    }
    for (const count of rivalCounts.values()) {
      if (count >= dist.propertyIndices.length - 1) return true;
    }
    return false;
  }

  private botDecideUnowned(bot: PlayerState, tileIndex: number): void {
    const prop = this.properties.get(tileIndex)!;
    const def = BOARD_TILES[tileIndex];
    const price = this.getEffectivePrice(tileIndex);
    const isMedium = this.botDifficulty === 'medium';
    let reserve = bot.personality === 'cautious' ? 420 : bot.personality === 'builder' ? 250 : 120;

    if (isMedium) {
      reserve = Math.max(80, reserve - 100);
      if (this.wouldCompleteDistrict(bot.id, tileIndex) || this.blocksRivalDistrict(bot.id, tileIndex)) {
        reserve = 40;
      }
    }

    if (bot.cash - price >= reserve) {
      bot.cash -= price;
      prop.ownerId = bot.id;
      prop.tier = 1;
      this.emit('sfx', 'buy');
      this.addLog(`${bot.name} bought ${def.name} for $${price}!`, bot.color);
      this.checkDistrictCompleteToast(bot, def.district);
      this.emit('propertiesChanged');
    } else {
      this.addLog(`${bot.name} passed on ${def.name}.`, '#9999aa');
    }
    this.advanceTurn();
  }

  private botDecideUpgrade(bot: PlayerState, tileIndex: number): void {
    const prop = this.properties.get(tileIndex)!;
    const def = BOARD_TILES[tileIndex];
    const cost = this.getEffectiveUpgradeCost(tileIndex, bot);
    const isMedium = this.botDifficulty === 'medium';
    let reserve = bot.personality === 'builder' ? 160 : 350;

    if (isMedium) {
      const ownsDist = Boolean(def.district && this.getOwnedDistricts(bot.id).includes(def.district));
      reserve = ownsDist ? 60 : 150;
    }

    if (prop.tier < 3 && bot.cash - cost >= reserve) {
      bot.cash -= cost;
      prop.tier = (prop.tier + 1) as 1 | 2 | 3;
      this.emit('sfx', 'upgrade');
      this.addLog(`${bot.name} upgraded ${def.name} -> ${TIER_NAMES[prop.tier]}!`, bot.color);
      this.emit('propertiesChanged');
    } else {
      this.addLog(`${bot.name} held cash at ${def.name}.`, '#9999aa');
    }
    this.advanceTurn();
  }

  private botDecideOpponentTile(
    bot: PlayerState,
    tileIndex: number,
    rent: number,
    buyoutCost: number,
    canCoInvest: boolean,
    coInvestCost: number,
  ): void {
    const prop = this.properties.get(tileIndex)!;
    const def = BOARD_TILES[tileIndex];
    const isMedium = this.botDifficulty === 'medium';

    // Prefer Co-Investment on Max Towers if affordable
    const coInvestReserve = isMedium ? 180 : 280;
    const coInvestProb = isMedium ? 0.82 : bot.personality === 'cautious' ? 1.0 : 0.55;
    if (canCoInvest && bot.cash - coInvestCost >= coInvestReserve && Math.random() < coInvestProb) {
      bot.cash -= coInvestCost;
      prop.coInvestors.push(bot.id);
      const owner = this.players.find((o) => o.id === prop.ownerId);
      if (owner) owner.cash += Math.round(coInvestCost * 0.5);
      this.emit('sfx', 'upgrade');
      this.addLog(`${bot.name} Co-Invested in ${def.name} Tower!`, '#4AE8FF');
      this.advanceTurn();
      return;
    }

    // Strategic or aggressive bot buyout
    const wantsStrategicBuyout =
      isMedium && (this.wouldCompleteDistrict(bot.id, tileIndex) || this.blocksRivalDistrict(bot.id, tileIndex));
    const buyoutReserve = wantsStrategicBuyout ? 180 : isMedium ? 260 : 320;
    const buyoutChance = wantsStrategicBuyout ? 0.72 : bot.personality === 'aggressive' ? 0.45 : isMedium ? 0.25 : 0;

    if (buyoutChance > 0 && bot.cash - buyoutCost >= buyoutReserve && Math.random() < buyoutChance) {
      const owner = this.players.find((o) => o.id === prop.ownerId);
      if (owner && !owner.isHuman) {
        bot.cash -= buyoutCost;
        owner.cash += buyoutCost;
        prop.ownerId = bot.id;
        this.emit('sfx', 'buy');
        this.addLog(`${bot.name} bought out ${def.name} from ${owner.name} for $${buyoutCost}!`, bot.color);
        this.checkDistrictCompleteToast(bot, def.district);
        this.emit('propertiesChanged');
        this.advanceTurn();
        return;
      }
    }

    // Otherwise pay rent
    this.executeRentPayment(bot, tileIndex, rent);
    this.advanceTurn();
  }

  private executeRentPayment(payer: PlayerState, tileIndex: number, precomputedRent?: number): void {
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId) return;
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (!owner || owner.bankrupt) return;

    const rent = precomputedRent ?? this.getEffectiveRent(tileIndex);
    if (rent <= 0) {
      this.addLog(`Blockade Riot! ${payer.name} paid $0 toll at ${def.name}.`, '#7E50B5');
      return;
    }

    payer.cash -= rent;
    // Share 20% of rent with co-investors if any
    if (prop.coInvestors.length > 0) {
      const share = Math.round((rent * 0.2) / prop.coInvestors.length);
      owner.cash += rent - share * prop.coInvestors.length;
      for (const cid of prop.coInvestors) {
        const ci = this.players.find((o) => o.id === cid && !o.bankrupt);
        if (ci) ci.cash += share;
      }
    } else {
      owner.cash += rent;
    }

    this.emit('sfx', 'cash');
    this.addLog(`${payer.name} paid $${rent} rent to ${owner.name} at ${def.name}.`, '#FF5E9C');
    this.checkBankruptcy(payer);
  }

  private checkDistrictCompleteToast(player: PlayerState, district?: DistrictId): void {
    if (!district) return;
    if (this.getOwnedDistricts(player.id).includes(district)) {
      this.addLog(`DISTRICT COMPLETE! ${player.name} owns all of ${DISTRICTS[district].name} (+5% Payday Bonus)!`, '#C1FC32');
    }
  }

  private checkBankruptcy(player: PlayerState): void {
    if (player.cash >= 0 || player.bankrupt) return;
    // Auto-liquidate cheapest property if possible, else bankrupt
    const owned = this.getOwnedProperties(player.id);
    if (owned.length > 0) {
      const sell = owned[0];
      const def = BOARD_TILES[sell.tileIndex];
      const refund = Math.round(((def.price ?? 150) + (def.upgradeCost ?? 100) * sell.tier) * 0.65);
      sell.ownerId = null;
      sell.tier = 0;
      sell.coInvestors = [];
      player.cash += refund;
      this.addLog(`${player.name} liquidated ${def.name} for $${refund} to stay solvent!`, '#FF9F43');
      this.emit('propertiesChanged');
      if (player.cash < 0) {
        this.checkBankruptcy(player);
      }
      return;
    }

    player.bankrupt = true;
    player.cash = 0;
    this.emit('sfx', 'bankrupt');
    this.addLog(`${player.name} went BANKRUPT and is eliminated!`, '#FF5E9C');
  }

  private finishActionBrief(): void {
    this.phase = 'event_banner';
    this.phaseTimer = 0.55;
    this.emit('stateChanged');
  }

  private payCoInvestmentDividends(player: PlayerState): void {
    let dividend = 0;
    const rate = player.perks.includes('co_invest_boost') ? 0.008 : 0.004;
    for (const prop of this.properties.values()) {
      if (prop.tier === 3 && prop.coInvestors.includes(player.id)) {
        const def = BOARD_TILES[prop.tileIndex];
        const towerVal = (def.price ?? 250) + (def.upgradeCost ?? 180) * 3;
        dividend += Math.max(12, Math.round(towerVal * rate));
      }
    }
    if (dividend > 0) {
      player.cash += dividend;
      this.addLog(`Co-Investment Dividend: ${player.name} earned +$${dividend} (${(rate * 100).toFixed(1)}%)!`, '#4AE8FF');
    }
  }

  private advanceTurn(): void {
    // Ease camera smoothly back out to overview!
    this.emit('cameraMode', 'overview');

    // Check win/loss conditions
    const alive = this.players.filter((p) => !p.bankrupt);
    const soloHumanBankrupt =
      !this.isLocalMultiplayer && Boolean(this.players.find((p) => p.isHuman)?.bankrupt);
    if (alive.length <= 1 || soloHumanBankrupt) {
      this.endMatch();
      return;
    }

    // Advance to next non-bankrupt player
    let nextIdx = this.activePlayerIndex;
    let wrappedRound = false;
    for (let step = 0; step < this.players.length; step++) {
      nextIdx = (nextIdx + 1) % this.players.length;
      if (nextIdx === 0) wrappedRound = true;
      if (!this.players[nextIdx].bankrupt) break;
    }

    this.activePlayerIndex = nextIdx;

    if (wrappedRound) {
      this.round++;
      if (this.activeEvent) {
        this.activeEvent.turnsLeft--;
        if (this.activeEvent.turnsLeft <= 0) {
          this.addLog(`Event ended: ${this.activeEvent.name}.`, '#9999aa');
          this.activeEvent = null;
          this.emit('propertiesChanged');
        }
      }
      if (this.round > this.maxRounds) {
        this.endMatch();
        return;
      }
    }

    const nextPlayer = this.activePlayer;
    this.payCoInvestmentDividends(nextPlayer);

    this.phase = 'await_roll';
    this.phaseTimer = nextPlayer.isHuman ? 0 : 0.7;
    this.emit('highlightTile', null);
    this.emit('stateChanged');
  }

  private endMatch(): void {
    const ranked = [...this.players].sort((a, b) => {
      if (a.bankrupt !== b.bankrupt) return a.bankrupt ? 1 : -1;
      return this.getNetWorth(b) - this.getNetWorth(a);
    });
    this.winner = ranked[0] ?? null;
    this.screen = 'gameover';
    this.phase = 'gameover';
    this.modal = null;
    this.botStatusBanner = null;
    this.emit('cameraMode', 'overview');
    this.emit('sfx', this.winner?.isHuman ? 'win' : 'bankrupt');
    this.emit('matchFinished');
    this.emit('stateChanged');
  }
}
