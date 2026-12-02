import * as CONST from '../constants.js';

export function serialize() {
    return {
      version: CONST.SAVE.VERSION,
      timestamp: Date.now(),
      
      // Core state
      mode: this.mode,
      seed: this.seed,
      day: this.day,
      timeSec: this.timeSec,
      
      // Player
      player: {
        x: this.player.x,
        y: this.player.y,
        gold: this.player.gold,
        army: this.player.army,
        renown: this.player.renown,
        inventory: this.player.inventory,
      },
      
      // Map
      map: {
        seed: this.seed,
        settlements: this.map.settlements.map(s => ({
          id: s.id,
          x: s.x,
          y: s.y,
          name: s.name,
          type: s.type,
          owner: s.owner,
          population: s.population,
          garrison: s.garrison,
          buildings: s.buildings,
        })),
      },
      
      // AI
      aiParties: this.aiParties,
      
      // Faction
      selectedFaction: this.selectedFaction?.id,
      
      // Settings
      settings: this.settings,
      
      // Keybinds
      keybinds: this.keybinds.map,
    };
}

export function deserialize(data) {
    // Core state
    this.mode = data.mode || 'start';
    this.seed = data.seed || 1337;
    this.day = data.day || 1;
    this.timeSec = data.timeSec || 0;
    
    // Player
    if (data.player) {
      Object.assign(this.player, data.player);
      this.player.tx = this.player.x;
      this.player.ty = this.player.y;
    }
    
    // Map
    if (data.map) {
      this.map.settlements = data.map.settlements || [];
    }
    
    // AI
    this.aiParties = data.aiParties || [];
    
    // Settings
    if (data.settings) {
      Object.assign(this.settings, data.settings);
    }
    
    // Keybinds
    if (data.keybinds) {
      this.keybinds.map = data.keybinds;
    }
    
    this.emit('state:deserialized', data);
    console.log('[State] State deserialized');
    
    return this;
}
