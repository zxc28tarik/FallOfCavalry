/**
 * FallOfCavalry - Game Loop
 * Ana oyun döngüsü ve update logic
 * BAĞIMLILIK: state.js, constants.js
 */

import * as CONST from '../constants.js';

/**
 * Game Loop Manager
 */
export class GameLoop {
  constructor(state, input, renderer) {
    this.state = state;
    this.input = input;
    this.renderer = renderer;
    
    this.lastTime = this.now();
    this.running = false;
    this.rafId = null;
    this.loopToken = 0;
    this.boundTick = this.tick.bind(this);
    this.warnedMissingState = false;
    this.warnedMissingRAF = false;
    this.hiddenAccumMs = 0;
    
    // Update fonksiyonları (game mode'a göre)
    this.updateHandlers = {
      start: this.updateStart.bind(this),
      map: this.updateMap.bind(this),
      city: this.updateCity.bind(this),
      battle: this.updateBattle.bind(this),
      encounter: this.updateEncounter.bind(this),
    };
    
    // Render fonksiyonları
    this.renderHandlers = {
      start: this.renderStart.bind(this),
      map: this.renderMap.bind(this),
      city: this.renderCity.bind(this),
      battle: this.renderBattle.bind(this),
      encounter: this.renderEncounter.bind(this),
    };
  }
  

  now() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
      return performance.now();
    }

    return Date.now();
  }

  canScheduleFrame() {
    return typeof requestAnimationFrame === 'function';
  }
  
  // ========================================================================
  // MAIN LOOP
  // ========================================================================
  
  /**
   * Oyun döngüsünü başlat
   */
  start() {
    if (this.running) return;
    if (!this.state) {
      if (!this.warnedMissingState) {
        console.warn('[GameLoop] Cannot start: missing state');
        this.warnedMissingState = true;
      }
      return;
    }
    
    if (!this.canScheduleFrame()) {
      if (!this.warnedMissingRAF) {
        console.warn('[GameLoop] Cannot start: requestAnimationFrame unavailable');
        this.warnedMissingRAF = true;
      }
      return;
    }

    this.running = true;
    this.hiddenAccumMs = 0;
    this.lastTime = this.now();
    const token = ++this.loopToken;
    this.rafId = requestAnimationFrame((now) => this.boundTick(now, token));
    
    console.log('[GameLoop] Started');
  }
  
  /**
   * Oyun döngüsünü durdur
   */
  stop() {
    if (!this.running) return;
    
    this.running = false;
    this.hiddenAccumMs = 0;
    this.loopToken++;
    if (this.rafId !== null) {
      if (typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(this.rafId);
      }
      this.rafId = null;
    }
    
    console.log('[GameLoop] Stopped');
  }
  
  /**
   * Ana tick fonksiyonu
   */
  tick(now, token = this.loopToken) {
    if (!this.running || token !== this.loopToken) return;
    if (!this.state) {
      this.stop();
      if (!this.warnedMissingState) {
        console.warn('[GameLoop] Stopped: missing state');
        this.warnedMissingState = true;
      }
      return;
    }
    
    // Delta time hesapla (max 50ms cap)
    const elapsed = (now - this.lastTime) / 1000;
    const rawDt = Number.isFinite(elapsed) ? Math.max(0, Math.min(0.05, elapsed)) : 0;
    this.lastTime = now;

    if (typeof document !== 'undefined' && document?.hidden) {
      this.hiddenAccumMs += rawDt * 1000;
      if (this.hiddenAccumMs < CONST.PERF.HIDDEN_TICK_THROTTLE_MS) {
        if (!this.canScheduleFrame()) {
          this.stop();
          return;
        }
        this.rafId = requestAnimationFrame((nextNow) => this.boundTick(nextNow, token));
        return;
      }
    }

    const effectiveDt = this.hiddenAccumMs > 0
      ? Math.min(0.25, this.hiddenAccumMs / 1000)
      : rawDt;
    this.hiddenAccumMs = 0;

    // Pause kontrolü
    const dt = this.state.paused ? 0 : effectiveDt;
    
    // FPS tracking
    this.updateFPS(effectiveDt);
    
    // Zaman güncelle
    if (!this.state.paused && this.state.mode !== 'start') {
      this.state.timeSec += effectiveDt;
      this.updateDayTimer(effectiveDt);
      this.updateAutosave(effectiveDt);
    }
    
    // Input güncelle (world coords)
    if (this.input) {
      this.input.updateWorldCoords(this.state.camera);
    }
    
    // Mode'a göre update
    const updateHandler = this.updateHandlers[this.state.mode];
    if (updateHandler) {
      updateHandler(dt);
    }
    
    // Render
    const renderHandler = this.renderHandlers[this.state.mode];
    if (renderHandler) {
      renderHandler();
    }
    
    // Input frame cleanup
    if (this.input) {
      this.input.update();
    }
    
    // Next frame: a callback may have stopped or restarted the loop.
    if (!this.running || token !== this.loopToken) return;
    if (!this.canScheduleFrame()) {
      this.stop();
      return;
    }

    this.rafId = requestAnimationFrame((nextNow) => this.boundTick(nextNow, token));
  }
  
  // ========================================================================
  // TIME MANAGEMENT
  // ========================================================================
  
  updateFPS(dt) {
    this.state.performance.frameCount++;
    const fps = dt > 0 ? 1 / dt : 60;
    
    // Smoothed FPS
    const alpha = 0.1;
    this.state.performance.fps = this.state.performance.fps * (1 - alpha) + fps * alpha;
    this.state.debug.fps = this.state.performance.fps;
  }
  
  updateDayTimer(dt) {
    if (this.state.mode !== 'map' || this.state.paused || !Number.isFinite(dt) || dt <= 0) return;
    const length = CONST.GAME.DAY_LENGTH_SEC;
    if (!Number.isFinite(length) || length <= 0) return;
    const timer = Number.isFinite(this.state.dayTimer) && this.state.dayTimer >= 0 ? this.state.dayTimer : 0;
    this.state.dayTimer = timer + dt;
    if (this.state.dayTimer >= length) {
      const remainder = this.state.dayTimer - length;
      this.state.advanceDay();
      this.state.dayTimer = remainder;
      this.onDayTick();
    }
  }

  updateAutosave(dt) {
    this.state.autosaveTimer += dt;
    
    if (this.state.autosaveTimer >= CONST.GAME.AUTOSAVE_INTERVAL_SEC) {
      this.state.autosaveTimer = 0;
      this.state.emit('autosave:trigger');
    }
  }
  
  onDayTick() {
    // Burada günlük işlemler yapılır
    // - Şehir gelirleri
    // - AI hareketi
    // - Random eventler
    this.state.emit('day:tick', this.state.day);
  }
  
  // ========================================================================
  // UPDATE HANDLERS
  // ========================================================================
  
  updateStart(_dt) {
    // Start ekranında update yok
  }
  
  updateMap(dt) {
    // Player hareketi buradan yönetilecek
    // AI güncellemesi buradan olacak
    this.state.emit('map:update', dt);
  }
  
  updateCity(dt) {
    // Şehir içi update
    this.state.emit('city:update', dt);
  }
  
  updateBattle(dt) {
    // Savaş update'i
    const battleDt = this.state.battlePaused 
      ? 0 
      : dt * CONST.BATTLE.TIME_SCALE * this.state.battleSpeed;
    
    this.state.emit('battle:update', battleDt);
  }
  
  updateEncounter(dt) {
    // Karşılaşma update'i
    this.state.emit('encounter:update', dt);
  }
  
  // ========================================================================
  // RENDER HANDLERS (Renderer'a delegate eder)
  // ========================================================================
  
  renderStart() {
    this.state.emit('render:start');
  }
  
  renderMap() {
    this.state.emit('render:map');
  }
  
  renderCity() {
    this.state.emit('render:city');
  }
  
  renderBattle() {
    this.state.emit('render:battle');
  }
  
  renderEncounter() {
    this.state.emit('render:encounter');
  }
}

export default GameLoop;
