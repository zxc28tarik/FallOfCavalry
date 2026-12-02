import { clamp, clamp01, lerp, distance, randInt, randFloat, randBool, randChoice, normalizeAngle, angleDiff, hexToRgb, rgbToHex, mixColors, shade, hashStr, formatNumber, capitalize, generateId, mulberry32 } from './shared/math-random.js';
export { clamp, clamp01, lerp, distance, randInt, randFloat, randBool, randChoice, normalizeAngle, angleDiff, hexToRgb, rgbToHex, mixColors, shade, hashStr, formatNumber, capitalize, generateId, mulberry32 } from './shared/math-random.js';
import { roundRect, drawTextShadow, warnOnce, safeText, safeClass, safeAttr, getEl, createElement } from './shared/dom-canvas.js';
export { roundRect, drawTextShadow, warnOnce, devLog, safeText, safeClass, safeAttr, getEl, createElement } from './shared/dom-canvas.js';
import { shuffle, removeItem, chunk, formatTime, debounce, throttle, isValidNumber, hasRequiredKeys, deepClone, coordsToIndex, indexToCoords, inBounds, getNeighbors4, getNeighbors8 } from './shared/collections-grid.js';
export { shuffle, removeItem, chunk, formatTime, debounce, throttle, isValidNumber, hasRequiredKeys, deepClone, coordsToIndex, indexToCoords, inBounds, getNeighbors4, getNeighbors8 } from './shared/collections-grid.js';

export default {
  // Math
  clamp,
  clamp01,
  lerp,
  distance,
  randInt,
  randFloat,
  randBool,
  randChoice,
  normalizeAngle,
  angleDiff,
  
  // Color
  hexToRgb,
  rgbToHex,
  mixColors,
  shade,
  
  // String
  hashStr,
  formatNumber,
  capitalize,
  generateId,
  
  // Random
  mulberry32,
  
  // Canvas
  roundRect,
  drawTextShadow,
  
  // DOM
  safeText,
  safeClass,
  safeAttr,
  getEl,
  createElement,
  warnOnce,
  
  // Array
  shuffle,
  removeItem,
  chunk,
  
  // Time
  formatTime,
  debounce,
  throttle,
  
  // Validation
  isValidNumber,
  hasRequiredKeys,
  deepClone,
  
  // Grid
  coordsToIndex,
  indexToCoords,
  inBounds,
  getNeighbors4,
  getNeighbors8,
};
