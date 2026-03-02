/**
 * Brand color constants — single source of truth.
 * Import these in: vuetify plugin, SCSS (via CSS vars), THREE.js materials.
 */

export const colors = {
  primary: '#FF7E47',
  secondary: '#909CC2',

  // Light theme
  light: {
    background: '#F5F5F5',
    surface: '#1C1D21',
    text: '#000000',
  },

  // Dark theme
  dark: {
    background: '#1C1D21',
    surface: '#212121',
    text: '#FFFFFF',
  },

  // Semantic
  error: { light: '#D32F2F', dark: '#EF9A9A' },
  info: { light: '#0288D1', dark: '#81D4FA' },
  success: { light: '#388E3C', dark: '#A5D6A7' },
  warning: { light: '#FBC02D', dark: '#FFD54F' },
} as const

/**
 * THREE.js uses 0x-prefixed hex integers.
 * Derived from the same brand colors above.
 */
export const threeColors = {
  primary: 0xff7e47,
  secondary: 0x909cc2,
  concrete: 0x8d8d8d,
  epoxy: 0x4caf50,
  polyurethane: 0x2196f3,
  steel: 0x9e9e9e,
  primer: 0xffc107,
  topcoat: 0x673ab7,
} as const
