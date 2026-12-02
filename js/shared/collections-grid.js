// =============================================================================
// ARRAY UTILITIES
// =============================================================================

/**
 * Shuffle array (Fisher-Yates)
 */
export const shuffle = (array) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * Remove item from array
 */
export const removeItem = (array, item) => {
  const index = array.indexOf(item);
  if (index > -1) {
    array.splice(index, 1);
  }
  return array;
};

/**
 * Chunk array into smaller arrays
 */
export const chunk = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

// =============================================================================
// TIME UTILITIES
// =============================================================================

/**
 * Format seconds to MM:SS
 */
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// =============================================================================
// VALIDATION UTILITIES
// =============================================================================

/**
 * Check if value is valid number
 */
export const isValidNumber = (value) => {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
};

/**
 * Check if object has all required keys
 */
export const hasRequiredKeys = (obj, keys) => {
  return keys.every(key => key in obj);
};

/**
 * Deep clone object (simple version)
 */
export const deepClone = (obj) => {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (err) {
    console.error('Deep clone failed:', err);
    return obj;
  }
};

// =============================================================================
// GRID/MAP UTILITIES
// =============================================================================

/**
 * Convert 2D coordinates to 1D index
 */
export const coordsToIndex = (x, y, width) => {
  return y * width + x;
};

/**
 * Convert 1D index to 2D coordinates
 */
export const indexToCoords = (index, width) => {
  return {
    x: index % width,
    y: Math.floor(index / width),
  };
};

/**
 * Check if coordinates are within bounds
 */
export const inBounds = (x, y, width, height) => {
  return x >= 0 && x < width && y >= 0 && y < height;
};

/**
 * Get neighbors (4-directional)
 */
export const getNeighbors4 = (x, y) => {
  return [
    { x: x + 1, y },
    { x: x - 1, y },
    { x, y: y + 1 },
    { x, y: y - 1 },
  ];
};

/**
 * Get neighbors (8-directional)
 */
export const getNeighbors8 = (x, y) => {
  return [
    { x: x + 1, y },
    { x: x - 1, y },
    { x, y: y + 1 },
    { x, y: y - 1 },
    { x: x + 1, y: y + 1 },
    { x: x + 1, y: y - 1 },
    { x: x - 1, y: y + 1 },
    { x: x - 1, y: y - 1 },
  ];
};
