export type ScreenState = 'title' | 'playing' | 'gameover';

export type AvatarId = 'crown' | 'sneaker' | 'cat' | 'boombox';

export type TileKind = 'start' | 'property' | 'event' | 'perk' | 'tax' | 'lounge' | 'market';

export type DistrictId = 'neon' | 'chrome' | 'violet' | 'solar' | 'cyber' | 'apex';

export interface DistrictDef {
  id: DistrictId;
  name: string;
  color: string;
  propertyIndices: number[];
}

export interface TileDef {
  index: number;
  kind: TileKind;
  name: string;
  shortName: string;
  district?: DistrictId;
  price?: number;
  baseRent?: number;
  upgradeCost?: number;
  color: string;
  icon: string;
}

export interface PropertyState {
  tileIndex: number;
  ownerId: string | null;
  tier: 0 | 1 | 2 | 3; // 0 = empty lot, 1 = kiosk, 2 = loft, 3 = tower
  coInvestors: string[]; // player IDs co-investing in a Tier 3 tower
}

export type PerkId =
  | 'landing_tithe'
  | 'pass_by_toll'
  | 'co_invest_boost'
  | 'district_magnate'
  | 'renovation_coupon'
  | 'audit_shield';

export interface PerkDef {
  id: PerkId;
  name: string;
  badge: string;
  description: string;
  color: string;
}

export type WildcardEventId = 'market_crash' | 'tax_audit' | 'blockade_riot' | 'neon_boom';

export interface ActiveWorldEvent {
  id: WildcardEventId;
  name: string;
  description: string;
  turnsLeft: number;
  targetDistrict?: DistrictId;
}

export interface WildcardRevealPayload {
  id: WildcardEventId;
  title: string;
  description: string;
  tag: string;
  accent: string;
  triggeredBy: string;
  isHuman: boolean;
  turnsLeft: number;
  targetDistrictName?: string;
}

export type BotPersonality = 'aggressive' | 'cautious' | 'builder';

export interface PlayerState {
  id: string;
  name: string;
  isHuman: boolean;
  avatar: AvatarId;
  color: string;
  personality?: BotPersonality;
  cash: number;
  tileIndex: number;
  bankrupt: boolean;
  perks: PerkId[];
  lapsCompleted: number;
}

export type TurnPhase =
  | 'await_roll'
  | 'rolling'
  | 'moving'
  | 'decision'
  | 'bot_thinking'
  | 'event_banner'
  | 'gameover';

export interface ModalPrompt {
  type:
    | 'buy_property'
    | 'land_owned'
    | 'opponent_property'
    | 'buyout_offer'
    | 'perk_pick'
    | 'event_alert'
    | 'upgrade_drawer';
  tileIndex?: number;
  rentDue?: number;
  buyoutCost?: number;
  coInvestCost?: number;
  canCoInvest?: boolean;
  offerFromPlayerId?: string;
  perkChoices?: PerkDef[];
  eventTitle?: string;
  eventBody?: string;
  eventTag?: string;
  eventAccent?: string;
}

export interface LogEntry {
  id: number;
  text: string;
  accent: string;
}

export type RoundPresetId = 'basic' | 'businessman' | 'pro';
export type BotDifficulty = 'normal' | 'medium';
export type GameMode = 'bots' | 'local';

export interface RoundPresetDef {
  id: RoundPresetId;
  label: string;
  rounds: 20 | 40 | 60;
  botDifficulty: BotDifficulty;
  note: string;
}

export const ROUND_PRESETS: RoundPresetDef[] = [
  {
    id: 'basic',
    label: 'Basic',
    rounds: 20,
    botDifficulty: 'normal',
    note: 'Standard bot difficulty',
  },
  {
    id: 'businessman',
    label: 'Businessman',
    rounds: 40,
    botDifficulty: 'normal',
    note: 'Standard bot difficulty',
  },
  {
    id: 'pro',
    label: 'Pro',
    rounds: 60,
    botDifficulty: 'medium',
    note: 'Medium bot difficulty',
  },
];

export interface GameConfig {
  mode: GameMode;
  botCount: 1 | 2 | 3;
  localPlayerCount: 2 | 3 | 4;
  playerAvatar: AvatarId;
  playerColor: string;
  maxRounds: 20 | 40 | 60;
  roundPreset: RoundPresetId;
  botDifficulty: BotDifficulty;
}

export interface SavedMatchState {
  schemaVersion: 1;
  savedAt: number;
  config: GameConfig;
  players: PlayerState[];
  properties: PropertyState[];
  activePlayerIndex: number;
  round: number;
  maxRounds: 20 | 40 | 60;
  roundPreset: RoundPresetId;
  botDifficulty: BotDifficulty;
  lastDice: [number, number];
  activeEvent: ActiveWorldEvent | null;
  phase: TurnPhase;
  modal: ModalPrompt | null;
  wildcardReveal: WildcardRevealPayload | null;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    round: number;
    maxRounds: number;
    botDifficulty: BotDifficulty;
    mode: GameMode;
    slowMovements: boolean;
    phase: TurnPhase;
    activePlayerId: string;
    player: {
      cash: number;
      netWorth: number;
      tileIndex: number;
      properties: number;
      districts: number;
      perks: number;
    };
    playersCount: number;
    activeEvent: string | null;
    winnerName: string | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  triggerRoll(): void;
  startMatch(botCount?: 1 | 2 | 3, maxRounds?: 20 | 40 | 60, mode?: GameMode, localPlayerCount?: 2 | 3 | 4): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
