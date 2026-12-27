import type { AvatarId } from './types';

/**
 * Custom-drawn Y2K sketch & streetwear SVG icon set inspired by chrome stars,
 * orbiting sparkles, wireframe globes, jagged bursts, and sticker stamps.
 */
export const Y2K_ICONS = {
  sparkle4: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5C12.7 7.8 16.2 11.3 22.5 12C16.2 12.7 12.7 16.2 12 22.5C11.3 16.2 7.8 12.7 1.5 12C7.8 11.3 11.3 7.8 12 1.5Z"/></svg>`,

  sparkleCluster: `<svg class="y2k-svg" viewBox="0 0 28 24" fill="currentColor" aria-hidden="true"><path d="M10 2C10.5 6.8 13.2 9.5 18 10C13.2 10.5 10.5 13.2 10 18C9.5 13.2 6.8 10.5 2 10C6.8 9.5 9.5 6.8 10 2Z"/><path d="M21 11C21.3 13.6 22.8 15.1 25.5 15.5C22.8 15.9 21.3 17.4 21 20C20.7 17.4 19.2 15.9 16.5 15.5C19.2 15.1 20.7 13.6 21 11Z"/></svg>`,

  orbitStar: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-24 12 12)"/><path d="M12 5.5C12.4 9.2 14.3 11.1 18 11.5C14.3 11.9 12.4 13.8 12 17.5C11.6 13.8 9.7 11.9 6 11.5C9.7 11.1 11.6 9.2 12 5.5Z" fill="currentColor" stroke="none"/></svg>`,

  globe: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12H21.5M4.5 7.5H19.5M4.5 16.5H19.5"/></svg>`,

  starburst: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.5L14.2 7.4L20.4 4.8L17.4 10.4L23 12.5L17.2 14.6L19.8 20.4L14 17.4L12 23L9.8 17.2L4 20L6.8 14.4L1 12L6.8 9.8L4.2 4.2L10 7.2L12 1.5Z"/></svg>`,

  crosshair: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="6.5"/><path d="M12 2V6.5M12 17.5V22M2 12H6.5M17.5 12H22"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>`,

  diamond: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="6,4 18,4 22,10 12,21 2,10"/><path d="M2 10H22M6 4L9 10L12 21L15 10L18 4"/></svg>`,

  barcode: `<svg class="y2k-svg y2k-svg-wide" viewBox="0 0 40 16" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="3" height="14"/><rect x="6" y="1" width="1.5" height="14"/><rect x="9.5" y="1" width="4" height="14"/><rect x="15.5" y="1" width="2" height="14"/><rect x="19.5" y="1" width="1.5" height="14"/><rect x="23" y="1" width="4.5" height="14"/><rect x="29.5" y="1" width="2" height="14"/><rect x="33.5" y="1" width="1.5" height="14"/><rect x="36.5" y="1" width="2.5" height="14"/></svg>`,

  dice: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.5" fill="currentColor" stroke="none"/></svg>`,

  build: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21H20M6 21V9L12 4L18 9V21"/><path d="M12 10V16M9.5 12.5L12 10L14.5 12.5"/></svg>`,

  book: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20V19H6.5A2.5 2.5 0 0 0 4 21V5.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/><path d="M9 7.5H16M9 11H14"/></svg>`,

  menu: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7H20M4 12H16M4 17H20"/><circle cx="19.5" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>`,

  settings: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2.5V5M12 19V21.5M4.5 6.5L6.5 8M17.5 16L19.5 17.5M2.5 12H5M19 12H21.5M4.5 17.5L6.5 16M17.5 8L19.5 6.5"/></svg>`,

  soundOn: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17.5 8.5C19 10.3 19 13.7 17.5 15.5M20 6C22.4 9.2 22.4 14.8 20 18"/></svg>`,

  soundOff: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="currentColor"/><path d="M17 9L22 15M22 9L17 15"/></svg>`,

  play: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4.5L20 12L6.5 19.5V4.5Z"/></svg>`,

  arrowRight: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12H19M13.5 6.5L19.5 12L13.5 17.5"/></svg>`,

  plus: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5V19M5 12H19"/></svg>`,

  check: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5L9.5 17.5L19.5 6.5"/></svg>`,

  close: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>`,

  bolt: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z"/></svg>`,

  coin: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 6.5V17.5M14.8 9.2C14.8 8 13.6 7.3 12 7.3C10.4 7.3 9.3 8 9.3 9.2C9.3 10.5 10.5 11.1 12.2 11.5C13.9 11.9 15 12.6 15 14C15 15.4 13.7 16.3 12 16.3C10.3 16.3 9.1 15.5 9.1 14.2"/></svg>`,

  percent: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18.5 5.5L5.5 18.5"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`,

  building: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21H21"/><path d="M5 21V6L12 3L19 6V21"/><path d="M9 9.5H10.5M13.5 9.5H15M9 13.5H10.5M13.5 13.5H15"/><path d="M10.5 21V17.5H13.5V21"/></svg>`,

  users: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5C3.5 16.2 5.9 14 9 14C12.1 14 14.5 16.2 14.5 19.5"/><circle cx="16.8" cy="9.5" r="2.4"/><path d="M16.8 14.5C19 14.5 20.8 16.2 20.8 19.5"/></svg>`,

  slowMove: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9V13L15 15"/><path d="M9.5 3H14.5M12 3V5.5"/></svg>`,

  replay: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12A7.5 7.5 0 1 0 7 6.4L4.5 8.5"/><path d="M4.5 4V8.5H9"/></svg>`,

  home: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 11L12 4L20.5 11"/><path d="M6 10V19.5H18V10"/></svg>`,

  warning: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M12 3.5L21 19.5H3L12 3.5Z"/><path d="M12 9.5V14"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>`,

  // Custom Y2K sketch avatar icons
  crown: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 18L4.5 8L9.5 12L12 5.5L14.5 12L19.5 8L21 18H3ZM4 19.5H20V21.5H4V19.5Z"/></svg>`,

  sneaker: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3.5 15.5V11L7.5 7.5L10.5 10.5L14.5 11.5L19.5 13C20.6 13.3 21.5 14.3 21.5 15.5V17.5H3.5V15.5Z" fill="currentColor" fill-opacity="0.2"/><path d="M3.5 17.5H21.5M9.5 9.5L11.5 8M11.5 11L13.5 9.5"/></svg>`,

  cat: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 10V4.5L9.5 7.5H14.5L19 4.5V10C20 11.5 20.5 13 20.5 14.5C20.5 18 16.8 20.5 12 20.5C7.2 20.5 3.5 18 3.5 14.5C3.5 13 4 11.5 5 10Z" fill="currentColor" fill-opacity="0.18"/><circle cx="9.2" cy="13.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.8" cy="13.2" r="1.2" fill="currentColor" stroke="none"/><path d="M11 16L12 17L13 16"/></svg>`,

  boombox: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7.5 8V5.5H16.5V8"/><rect x="2.5" y="8" width="19" height="11.5" rx="2.5"/><circle cx="7.5" cy="14" r="2.6"/><circle cx="16.5" cy="14" r="2.6"/><rect x="10.8" y="10.8" width="2.4" height="2" fill="currentColor" stroke="none"/></svg>`,
} as const;

export function getAvatarIconSvg(id: AvatarId): string {
  return Y2K_ICONS[id];
}
