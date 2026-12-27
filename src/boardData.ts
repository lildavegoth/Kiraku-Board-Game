import type { AvatarId, DistrictDef, DistrictId, PerkDef, TileDef } from './types';

export const AVATAR_OPTIONS: Array<{ id: AvatarId; name: string; tag: string; modelPath: string }> = [
  { id: 'crown', name: 'Neon Crown', tag: 'ROYAL', modelPath: 'assets/models/avatar_crown.glb' },
  { id: 'sneaker', name: 'Cyber Sneaker', tag: 'STREET', modelPath: 'assets/models/avatar_sneaker.glb' },
  { id: 'cat', name: 'Pixel Cat', tag: 'LUCKY', modelPath: 'assets/models/avatar_cat.glb' },
  { id: 'boombox', name: 'Retro Boombox', tag: 'LOUD', modelPath: 'assets/models/avatar_boombox.glb' },
];

export const ACCENT_COLORS: Array<{ hex: string; name: string }> = [
  { hex: '#C1FC32', name: 'Acid Lime' },
  { hex: '#7E50B5', name: 'Electric Purple' },
  { hex: '#4AE8FF', name: 'Cyber Cyan' },
  { hex: '#FF5E9C', name: 'Hyper Pink' },
];

export const BOT_ROSTER: Array<{ name: string; personality: 'aggressive' | 'cautious' | 'builder'; tagline: string }> = [
  { name: 'NOVA', personality: 'aggressive', tagline: 'Bold bidder & buyout shark' },
  { name: 'ZED', personality: 'cautious', tagline: 'Cash hoarder & co-investor' },
  { name: 'KIRA', personality: 'builder', tagline: 'Tower rusher & perk hunter' },
];

export const DISTRICTS: Record<DistrictId, DistrictDef> = {
  neon: { id: 'neon', name: 'Neon Alley', color: '#C1FC32', propertyIndices: [1, 2] },
  chrome: { id: 'chrome', name: 'Chrome Arcade', color: '#4AE8FF', propertyIndices: [4, 5] },
  violet: { id: 'violet', name: 'Violet Heights', color: '#7E50B5', propertyIndices: [7, 8] },
  solar: { id: 'solar', name: 'Solar Strip', color: '#FF9F43', propertyIndices: [10, 11] },
  cyber: { id: 'cyber', name: 'Cyber Plaza', color: '#FF5E9C', propertyIndices: [13, 14, 16] },
  apex: { id: 'apex', name: 'Apex Skyline', color: '#FFE64A', propertyIndices: [19, 20, 22] },
};

export const BOARD_TILES: TileDef[] = [
  { index: 0, kind: 'start', name: 'Payday Plaza', shortName: 'PAYDAY', color: '#C1FC32', icon: '★' },
  { index: 1, kind: 'property', name: 'Sticker Lane', shortName: 'STICKER', district: 'neon', price: 160, baseRent: 45, upgradeCost: 110, color: '#C1FC32', icon: '◆' },
  { index: 2, kind: 'property', name: 'Vinyl Row', shortName: 'VINYL', district: 'neon', price: 180, baseRent: 52, upgradeCost: 120, color: '#C1FC32', icon: '◆' },
  { index: 3, kind: 'event', name: 'Wildcard Drop', shortName: 'WILDCARD', color: '#7E50B5', icon: '⚡' },
  { index: 4, kind: 'property', name: 'Pixel Arcade', shortName: 'ARCADE', district: 'chrome', price: 220, baseRent: 65, upgradeCost: 140, color: '#4AE8FF', icon: '◆' },
  { index: 5, kind: 'property', name: 'Synth Drive', shortName: 'SYNTH', district: 'chrome', price: 240, baseRent: 72, upgradeCost: 150, color: '#4AE8FF', icon: '◆' },

  { index: 6, kind: 'perk', name: 'Perk Lab', shortName: 'PERK LAB', color: '#7E50B5', icon: '✦' },
  { index: 7, kind: 'property', name: 'Velvet Strip', shortName: 'VELVET', district: 'violet', price: 280, baseRent: 85, upgradeCost: 175, color: '#7E50B5', icon: '◆' },
  { index: 8, kind: 'property', name: 'Laser Loft', shortName: 'LASER', district: 'violet', price: 300, baseRent: 92, upgradeCost: 185, color: '#7E50B5', icon: '◆' },
  { index: 9, kind: 'tax', name: 'Tax Audit', shortName: 'AUDIT', color: '#FF5E9C', icon: '%' },
  { index: 10, kind: 'property', name: 'Cassette Court', shortName: 'CASSETTE', district: 'solar', price: 340, baseRent: 105, upgradeCost: 210, color: '#FF9F43', icon: '◆' },
  { index: 11, kind: 'property', name: 'Boombox Blvd', shortName: 'BOOMBOX', district: 'solar', price: 360, baseRent: 115, upgradeCost: 220, color: '#FF9F43', icon: '◆' },

  { index: 12, kind: 'lounge', name: 'Sketch Lounge', shortName: 'LOUNGE', color: '#FFFFFF', icon: '☺' },
  { index: 13, kind: 'property', name: 'Hologram Way', shortName: 'HOLOGRAM', district: 'cyber', price: 400, baseRent: 125, upgradeCost: 250, color: '#FF5E9C', icon: '◆' },
  { index: 14, kind: 'property', name: 'Sketch Square', shortName: 'SKETCH SQ', district: 'cyber', price: 420, baseRent: 135, upgradeCost: 260, color: '#FF5E9C', icon: '◆' },
  { index: 15, kind: 'event', name: 'Wildcard Drop', shortName: 'WILDCARD', color: '#7E50B5', icon: '⚡' },
  { index: 16, kind: 'property', name: 'Prism Point', shortName: 'PRISM', district: 'cyber', price: 450, baseRent: 148, upgradeCost: 280, color: '#FF5E9C', icon: '◆' },
  { index: 17, kind: 'perk', name: 'Perk Lab', shortName: 'PERK LAB', color: '#7E50B5', icon: '✦' },

  { index: 18, kind: 'market', name: 'Market Hub', shortName: 'DIVIDEND', color: '#C1FC32', icon: '$' },
  { index: 19, kind: 'property', name: 'Chrome Avenue', shortName: 'CHROME AV', district: 'apex', price: 500, baseRent: 165, upgradeCost: 320, color: '#FFE64A', icon: '◆' },
  { index: 20, kind: 'property', name: 'Skylab Terrace', shortName: 'SKYLAB', district: 'apex', price: 540, baseRent: 180, upgradeCost: 340, color: '#FFE64A', icon: '◆' },
  { index: 21, kind: 'tax', name: 'Tax Audit', shortName: 'AUDIT', color: '#FF5E9C', icon: '%' },
  { index: 22, kind: 'property', name: 'Apex Spire', shortName: 'APEX', district: 'apex', price: 600, baseRent: 210, upgradeCost: 380, color: '#FFE64A', icon: '◆' },
  { index: 23, kind: 'event', name: 'Wildcard Drop', shortName: 'WILDCARD', color: '#7E50B5', icon: '⚡' },
];

export const PERKS: PerkDef[] = [
  {
    id: 'landing_tithe',
    name: 'Landing Tithe',
    badge: '+0.5% TITHE',
    description: 'Collect 0.5% of your net worth whenever an opponent lands on or next to your district.',
    color: '#C1FC32',
  },
  {
    id: 'pass_by_toll',
    name: 'Pass-By Toll',
    badge: '0.3% TOLL',
    description: 'Siphon a 0.3% micro-toll whenever rivals hop past your upgraded properties.',
    color: '#7E50B5',
  },
  {
    id: 'co_invest_boost',
    name: 'Tower Syndicate',
    badge: '+0.4% YIELD',
    description: 'Max-tier Skyscraper co-investments pay an extra 0.4% dividend every turn.',
    color: '#4AE8FF',
  },
  {
    id: 'district_magnate',
    name: 'District Magnate',
    badge: '+2.5% PAYDAY',
    description: 'Full-district ownership bonus increases from +5% to +7.5% per district.',
    color: '#FFE64A',
  },
  {
    id: 'renovation_coupon',
    name: 'Sketch Permit',
    badge: '-25% BUILD',
    description: 'All building renovations (Kiosk, Loft, Skyscraper) cost 25% less cash.',
    color: '#FF9F43',
  },
  {
    id: 'audit_shield',
    name: 'Audit Shield',
    badge: '-50% TAX',
    description: 'Cuts Tax Audit fees in half and protects against Market Crash penalties.',
    color: '#FFFFFF',
  },
];

export const TIER_NAMES = ['Empty Lot', 'Street Kiosk', 'Neon Loft', 'Skyscraper Tower'] as const;
export const TIER_RENT_MULT = [1.0, 1.75, 2.8, 4.4] as const;

export const TILE_SPACING = 2.15;
export const BOARD_HALF = 3 * TILE_SPACING; // 7 tiles per side -> indices -3..+3

/**
 * Returns the 3D world center (x, z) and outward facing yaw for tile 0..23.
 * Tile 0 is Bottom-Right (+X, +Z), going clockwise around the board:
 * 0..6: Bottom edge (+X -> -X at +Z)
 * 6..12: Left edge (+Z -> -Z at -X)
 * 12..18: Top edge (-X -> +X at -Z)
 * 18..23: Right edge (-Z -> +Z at +X)
 */
export function getTileWorldPos(index: number): { x: number; z: number; yaw: number; side: 'bottom' | 'left' | 'top' | 'right' } {
  const i = ((index % 24) + 24) % 24;
  if (i <= 6) {
    const step = i;
    return { x: BOARD_HALF - step * TILE_SPACING, z: BOARD_HALF, yaw: 0, side: 'bottom' };
  }
  if (i <= 12) {
    const step = i - 6;
    return { x: -BOARD_HALF, z: BOARD_HALF - step * TILE_SPACING, yaw: -Math.PI / 2, side: 'left' };
  }
  if (i <= 18) {
    const step = i - 12;
    return { x: -BOARD_HALF + step * TILE_SPACING, z: -BOARD_HALF, yaw: Math.PI, side: 'top' };
  }
  const step = i - 18;
  return { x: BOARD_HALF, z: -BOARD_HALF + step * TILE_SPACING, yaw: Math.PI / 2, side: 'right' };
}
