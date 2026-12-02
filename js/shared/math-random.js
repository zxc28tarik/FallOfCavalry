// =============================================================================
// MATH UTILITIES
// =============================================================================

/**
 * Değeri min-max arasında sınırla
 */
export const clamp = (value, min, max) => {
  return Math.max(min, Math.min(max, value));
};

/**
 * 0-1 arası sınırla
 */
export const clamp01 = (value) => {
  return clamp(value, 0, 1);
};

/**
 * Linear interpolation
 */
export const lerp = (a, b, t) => {
  return a + (b - a) * t;
};

/**
 * İki nokta arası mesafe
 */
export const distance = (x1, y1, x2, y2) => {
  return Math.hypot(x2 - x1, y2 - y1);
};

/**
 * Rastgele integer (inclusive)
 */
export const randInt = (min, max) => {
  return Math.floor(min + Math.random() * (max - min + 1));
};

/**
 * Rastgele float
 */
export const randFloat = (min, max) => {
  return min + Math.random() * (max - min);
};

/**
 * Rastgele boolean
 */
export const randBool = (probability = 0.5) => {
  return Math.random() < probability;
};

/**
 * Diziden rastgele eleman seç
 */
export const randChoice = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

/**
 * Açıyı -PI ile PI arasında normalize et
 */
export const normalizeAngle = (angle) => {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
};

/**
 * İki açı arasındaki kısa mesafe
 */
export const angleDiff = (a, b) => {
  return normalizeAngle(b - a);
};

// =============================================================================
// COLOR UTILITIES
// =============================================================================

/**
 * Hex rengi RGB objesine çevir
 */
export const hexToRgb = (hex) => {
  const safe = hex.replace('#', '');
  const full = safe.length === 3 
    ? safe.split('').map(c => c + c).join('') 
    : safe;
  const num = parseInt(full, 16);
  
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
};

/**
 * RGB objesini hex rengine çevir
 */
export const rgbToHex = (r, g, b) => {
  const toHex = (n) => {
    const clamped = clamp(Math.round(n), 0, 255);
    return clamped.toString(16).padStart(2, '0');
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

/**
 * İki rengi karıştır (0-1 arası t)
 */
export const mixColors = (hex1, hex2, t) => {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  
  return rgbToHex(
    lerp(c1.r, c2.r, t),
    lerp(c1.g, c2.g, t),
    lerp(c1.b, c2.b, t)
  );
};

/**
 * Rengi aydınlat/koyulaştır
 * t > 0: aydınlatır (beyaza doğru)
 * t < 0: koyulaştırır (siyaha doğru)
 */
export const shade = (hex, t) => {
  const c = hexToRgb(hex);
  const k = clamp01(Math.abs(t));
  const target = t >= 0 ? 255 : 0;
  
  return rgbToHex(
    lerp(c.r, target, k),
    lerp(c.g, target, k),
    lerp(c.b, target, k)
  );
};

// =============================================================================
// STRING UTILITIES
// =============================================================================

/**
 * String'i hash'e çevir (seeded random için)
 */
export function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Sayıyı binlik ayırıcılarla formatla
 */
export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * Capitalize first letter
 */
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Generate unique ID
 */
let idCounter = 0;
export const generateId = () => {
  return `id_${Date.now()}_${++idCounter}`;
};

// =============================================================================
// RANDOM NUMBER GENERATOR (Seeded)
// =============================================================================

/**
 * Mulberry32 - Fast seeded RNG
 * @param {number} seed - Seed value
 * @returns {function} RNG function that returns 0-1
 */
export function mulberry32(seed) {
  let t = seed >>> 0;
  return function() {
    t += 0x6D2B79F5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
