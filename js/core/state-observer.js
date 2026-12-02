export function on(event, callback) {
    if (typeof callback !== 'function') {
      if (!this.invalidListenerWarned) {
        this.invalidListenerWarned = true;
        console.warn('[Event] Ignoring listener: callback must be a function');
      }
      return this;
    }

    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }

    const callbacks = this.listeners.get(event);
    if (!callbacks.includes(callback)) {
      callbacks.push(callback);
    }

    return this; // Chaining için
}

export function off(event, callback) {
    if (!this.listeners.has(event)) {
      return this;
    }

    const callbacks = this.listeners.get(event);
    if (!callbacks.length) {
      return this;
    }

    if (typeof callback !== 'function') {
      return this;
    }

    const filtered = callbacks.filter((cb) => cb !== callback);
    if (filtered.length === callbacks.length) {
      return this;
    }

    if (!filtered.length) {
      this.listeners.delete(event);
      return this;
    }

    this.listeners.set(event, filtered);
    return this;
}

export function emit(event, data) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event).slice();
      callbacks.forEach((cb) => {
        try {
          cb(data);
        } catch (err) {
          console.error(`[Event] Error in ${event} listener:`, err);
        }
      });
    }
    return this;
}

export function once(event, callback) {
    if (typeof callback !== 'function') {
      return this.on(event, callback);
    }

    const wrapper = (data) => {
      this.off(event, wrapper);
      callback(data);
    };
    this.on(event, wrapper);
    return this;
}
