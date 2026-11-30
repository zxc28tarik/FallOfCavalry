/**
 * FallOfCavalry - Fog of War System
 */

import { coordsToIndex, inBounds } from '../utils.js';

export class FogOfWar {
  constructor(width, height, fogData = null) {
    this.width = width;
    this.height = height;
    this.data = fogData || new Uint8Array(width * height);
    this.revision = 0;
    this.lastVisionKey = null;
    // 0 = unexplored, 1 = explored (seen before), 2 = visible (currently)
  }
  
  explore(x, y, radius) {
    const r2 = radius * radius;
    
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = Math.floor(x + dx);
        const ny = Math.floor(y + dy);
        
        if (!inBounds(nx, ny, this.width, this.height)) continue;
        
        const dist2 = dx * dx + dy * dy;
        if (dist2 <= r2) {
          const idx = coordsToIndex(nx, ny, this.width);
          if (this.data[idx] < 1) {
            this.data[idx] = 1; // Explored
            this.revision++;
          }
        }
      }
    }
  }
  
  updateVision(x, y, radius) {
    if (![x, y, radius].every(Number.isFinite) || radius < 0) return;
    const key = `${x},${y},${radius}`;
    if (key !== this.lastVisionKey) {
      this.revision++;
      this.lastVisionKey = key;
    }
    // Clear all "visible" flags
    for (let i = 0; i < this.data.length; i++) {
      if (this.data[i] === 2) {
        this.data[i] = 1; // Explored but no longer visible
      }
    }
    
    // Set new visible area
    const r2 = radius * radius;
    
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const nx = Math.floor(x + dx);
        const ny = Math.floor(y + dy);
        
        if (!inBounds(nx, ny, this.width, this.height)) continue;
        
        const dist2 = dx * dx + dy * dy;
        if (dist2 <= r2) {
          const idx = coordsToIndex(nx, ny, this.width);
          this.data[idx] = 2; // Visible
        }
      }
    }
  }
  
  isExplored(x, y) {
    if (!inBounds(x, y, this.width, this.height)) return false;
    const idx = coordsToIndex(x, y, this.width);
    return this.data[idx] >= 1;
  }
  
  isVisible(x, y) {
    if (!inBounds(x, y, this.width, this.height)) return false;
    const idx = coordsToIndex(x, y, this.width);
    return this.data[idx] === 2;
  }
  
  getFogLevel(x, y) {
    if (!inBounds(x, y, this.width, this.height)) return 0;
    return this.data[coordsToIndex(x, y, this.width)];
  }
  
  revealAll() {
    this.data.fill(2);
    this.revision++;
    this.lastVisionKey = null;
  }
  
  hideAll() {
    this.data.fill(0);
    this.revision++;
    this.lastVisionKey = null;
  }
}

export default FogOfWar;