var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../home/sandbox/node_modules/eventemitter3/index.js
var require_eventemitter3 = __commonJS({
  "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
    "use strict";
    var has = Object.prototype.hasOwnProperty;
    var prefix = "~";
    function Events() {
    }
    if (Object.create) {
      Events.prototype = /* @__PURE__ */ Object.create(null);
      if (!new Events().__proto__) prefix = false;
    }
    function EE(fn, context, once) {
      this.fn = fn;
      this.context = context;
      this.once = once || false;
    }
    function addListener(emitter, event, fn, context, once) {
      if (typeof fn !== "function") {
        throw new TypeError("The listener must be a function");
      }
      var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
      if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
      else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
      else emitter._events[evt] = [emitter._events[evt], listener];
      return emitter;
    }
    function clearEvent(emitter, evt) {
      if (--emitter._eventsCount === 0) emitter._events = new Events();
      else delete emitter._events[evt];
    }
    function EventEmitter2() {
      this._events = new Events();
      this._eventsCount = 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      var names = [], events, name;
      if (this._eventsCount === 0) return names;
      for (name in events = this._events) {
        if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
      }
      if (Object.getOwnPropertySymbols) {
        return names.concat(Object.getOwnPropertySymbols(events));
      }
      return names;
    };
    EventEmitter2.prototype.listeners = function listeners(event) {
      var evt = prefix ? prefix + event : event, handlers = this._events[evt];
      if (!handlers) return [];
      if (handlers.fn) return [handlers.fn];
      for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
        ee[i] = handlers[i].fn;
      }
      return ee;
    };
    EventEmitter2.prototype.listenerCount = function listenerCount(event) {
      var evt = prefix ? prefix + event : event, listeners = this._events[evt];
      if (!listeners) return 0;
      if (listeners.fn) return 1;
      return listeners.length;
    };
    EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return false;
      var listeners = this._events[evt], len = arguments.length, args, i;
      if (listeners.fn) {
        if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
        switch (len) {
          case 1:
            return listeners.fn.call(listeners.context), true;
          case 2:
            return listeners.fn.call(listeners.context, a1), true;
          case 3:
            return listeners.fn.call(listeners.context, a1, a2), true;
          case 4:
            return listeners.fn.call(listeners.context, a1, a2, a3), true;
          case 5:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
          case 6:
            return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
        }
        for (i = 1, args = new Array(len - 1); i < len; i++) {
          args[i - 1] = arguments[i];
        }
        listeners.fn.apply(listeners.context, args);
      } else {
        var length = listeners.length, j;
        for (i = 0; i < length; i++) {
          if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
          switch (len) {
            case 1:
              listeners[i].fn.call(listeners[i].context);
              break;
            case 2:
              listeners[i].fn.call(listeners[i].context, a1);
              break;
            case 3:
              listeners[i].fn.call(listeners[i].context, a1, a2);
              break;
            case 4:
              listeners[i].fn.call(listeners[i].context, a1, a2, a3);
              break;
            default:
              if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                args[j - 1] = arguments[j];
              }
              listeners[i].fn.apply(listeners[i].context, args);
          }
        }
      }
      return true;
    };
    EventEmitter2.prototype.on = function on(event, fn, context) {
      return addListener(this, event, fn, context, false);
    };
    EventEmitter2.prototype.once = function once(event, fn, context) {
      return addListener(this, event, fn, context, true);
    };
    EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
      var evt = prefix ? prefix + event : event;
      if (!this._events[evt]) return this;
      if (!fn) {
        clearEvent(this, evt);
        return this;
      }
      var listeners = this._events[evt];
      if (listeners.fn) {
        if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
          clearEvent(this, evt);
        }
      } else {
        for (var i = 0, events = [], length = listeners.length; i < length; i++) {
          if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
            events.push(listeners[i]);
          }
        }
        if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
        else clearEvent(this, evt);
      }
      return this;
    };
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
      var evt;
      if (event) {
        evt = prefix ? prefix + event : event;
        if (this._events[evt]) clearEvent(this, evt);
      } else {
        this._events = new Events();
        this._eventsCount = 0;
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
    EventEmitter2.prefixed = prefix;
    EventEmitter2.EventEmitter = EventEmitter2;
    if ("undefined" !== typeof module) {
      module.exports = EventEmitter2;
    }
  }
});

// src/main.ts
import * as THREE3 from "three";

// ../opt/pillowfort/web-kit/platform.ts
var HOST_STORAGE_TIMEOUT_MS = 2e3;
var timedOutStorages = /* @__PURE__ */ new WeakSet();
function getPillowfort() {
  return globalThis.pillowfort;
}
function callHostStorage(storage, fn) {
  if (timedOutStorages.has(storage)) {
    return Promise.reject(new Error("Host storage timed out"));
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      timedOutStorages.add(storage);
      console.warn(
        "[web-kit] host storage timed out; falling back to localStorage for this session."
      );
      reject(new Error("Host storage timed out"));
    }, HOST_STORAGE_TIMEOUT_MS);
    Promise.resolve().then(fn).then(
      (value) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(value);
        }
      },
      (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      }
    );
  });
}
function readLocalStorage(key, defaultValue) {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (raw === null || raw === void 0) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}
function writeLocalStorage(key, value) {
  try {
    if (value === void 0) {
      globalThis.localStorage?.removeItem(key);
      return;
    }
    const serialized = JSON.stringify(value);
    if (serialized !== void 0) {
      globalThis.localStorage?.setItem(key, serialized);
    }
  } catch {
  }
}
async function loadState(key, defaultValue) {
  const storage = getPillowfort()?.storage;
  if (storage?.get) {
    try {
      const value = await callHostStorage(
        storage,
        () => storage.get(key, defaultValue)
      );
      return value === null || value === void 0 ? defaultValue : value;
    } catch {
    }
  }
  return readLocalStorage(key, defaultValue);
}
async function saveState(key, value) {
  const storage = getPillowfort()?.storage;
  if (storage?.set) {
    try {
      return await callHostStorage(storage, () => storage.set(key, value));
    } catch {
    }
  }
  writeLocalStorage(key, value);
  return value;
}
async function deleteState(key) {
  const storage = getPillowfort()?.storage;
  if (storage?.delete) {
    try {
      await callHostStorage(storage, () => storage.delete(key));
      return;
    } catch {
    }
  }
  try {
    globalThis.localStorage?.removeItem(key);
  } catch {
  }
}
function mirrorAutoSaveToLocalStorage(data, options) {
  if (data === void 0 || data === null) return;
  if (options.key) {
    writeLocalStorage(options.key, data);
  } else if (typeof data === "object" && !Array.isArray(data)) {
    for (const [k, v] of Object.entries(data)) {
      if (v !== void 0) writeLocalStorage(k, v);
    }
  }
}
async function persistAutoSaveResult(data, options) {
  if (data === void 0 || data === null) return;
  if (options.key) {
    await saveState(options.key, data);
  } else if (typeof data === "object" && !Array.isArray(data)) {
    await Promise.all(
      Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
    );
  }
}
function registerAutoSave(callback, options = {}) {
  const storage = getPillowfort()?.storage;
  if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
    return storage.onAutoSave(async (reason) => {
      const data = await callback(reason);
      if (timedOutStorages.has(storage)) {
        await persistAutoSaveResult(data, options);
        return void 0;
      }
      mirrorAutoSaveToLocalStorage(data, options);
      return data;
    }, options);
  }
  let disposed = false;
  const run = async (reason) => {
    if (disposed) return;
    try {
      const data = await callback(reason);
      await persistAutoSaveResult(data, options);
    } catch (error) {
      console.error("[web-kit] auto-save:", error);
    }
  };
  const abort = new AbortController();
  const listenerOpts = { signal: abort.signal };
  const doc = globalThis.document;
  const win = globalThis.window;
  doc?.addEventListener(
    "visibilitychange",
    () => {
      if (doc?.visibilityState === "hidden") void run("visibilitychange");
    },
    listenerOpts
  );
  win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
  const rawInterval = options.intervalMs ?? 1e4;
  let timer = null;
  if (Number.isFinite(rawInterval) && rawInterval > 0) {
    const clampedMs = Math.max(1e3, rawInterval);
    timer = setInterval(() => void run("interval"), clampedMs);
  }
  return () => {
    disposed = true;
    abort.abort();
    if (timer !== null) clearInterval(timer);
  };
}

// ../opt/pillowfort/web-kit/audio.ts
function clamp01(v) {
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
}
async function readSavedMute(key) {
  const val = await loadState(key, null);
  return typeof val === "boolean" ? val : null;
}
function writeSavedMute(key, muted) {
  void saveState(key, muted);
}
function createAudio(options = {}) {
  let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
  let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
  let muted = Boolean(options.muted ?? false);
  const muteStorageKey = options.muteStorageKey;
  const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
  const now = options.now ?? (() => performance.now());
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let disposed = false;
  let muteExplicitlySet = false;
  const rawBytes = /* @__PURE__ */ new Map();
  const decoded = /* @__PURE__ */ new Map();
  const pendingLoads = /* @__PURE__ */ new Map();
  const registeredKeys = /* @__PURE__ */ new Set();
  const pendingDecodes = /* @__PURE__ */ new Map();
  const lastSfxAt = /* @__PURE__ */ new Map();
  let currentBgm = null;
  let pendingBgm = null;
  let loadingBgmKey = null;
  let bgmGeneration = 0;
  if (muteStorageKey) {
    void readSavedMute(muteStorageKey).then((saved) => {
      if (!disposed && !muteExplicitlySet && saved !== null) {
        muted = saved;
        syncGains();
      }
    });
  }
  function syncGains() {
    if (masterGain) masterGain.gain.value = muted ? 0 : 1;
    if (bgmGain) bgmGain.gain.value = bgmVolume;
    if (sfxGain) sfxGain.gain.value = sfxVolume;
  }
  function ensureContext() {
    if (disposed) return null;
    if (ctx) return ctx;
    const ctor = options.createContext ?? (() => {
      const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AudioCtx) throw new Error("AudioContext unavailable");
      return new AudioCtx();
    });
    try {
      ctx = ctor();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();
      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncGains();
      return ctx;
    } catch {
      ctx = null;
      return null;
    }
  }
  async function fetchBytes(url) {
    try {
      const res = await fetch(String(url));
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  }
  async function resolveBuffer(keyOrUrl) {
    if (disposed) return null;
    const cached = decoded.get(keyOrUrl);
    if (cached) return cached;
    const inflight = pendingDecodes.get(keyOrUrl);
    if (inflight) return inflight;
    const task = (async () => {
      try {
        const pendingLoad = pendingLoads.get(keyOrUrl);
        if (pendingLoad) {
          await pendingLoad;
          if (disposed) return null;
          const afterLoad = decoded.get(keyOrUrl);
          if (afterLoad) return afterLoad;
        }
        const audioCtx = ensureContext();
        if (!audioCtx) return null;
        let bytes = rawBytes.get(keyOrUrl);
        if (!bytes) {
          if (registeredKeys.has(keyOrUrl)) return null;
          const fetched = await fetchBytes(keyOrUrl);
          if (!fetched || disposed) return null;
          bytes = fetched;
        }
        const buf = await audioCtx.decodeAudioData(bytes.slice(0));
        if (disposed) return null;
        rawBytes.delete(keyOrUrl);
        decoded.set(keyOrUrl, buf);
        return buf;
      } catch {
        rawBytes.delete(keyOrUrl);
        return null;
      } finally {
        pendingDecodes.delete(keyOrUrl);
      }
    })();
    pendingDecodes.set(keyOrUrl, task);
    return task;
  }
  function stopBgm(fadeMs = 0) {
    bgmGeneration++;
    pendingBgm = null;
    loadingBgmKey = null;
    if (!currentBgm) return;
    const active = currentBgm;
    currentBgm = null;
    try {
      if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        active.gain.gain.cancelScheduledValues?.(t);
        active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
        active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
        active.source.stop(t + fadeMs / 1e3);
      } else {
        active.source.stop();
      }
    } catch {
    }
  }
  function startBgmNow(key, opts, gen) {
    loadingBgmKey = key;
    void resolveBuffer(key).then((buffer) => {
      if (gen === bgmGeneration && loadingBgmKey === key) {
        loadingBgmKey = null;
      }
      if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
        return;
      }
      if (ctx.state === "suspended") {
        pendingBgm = { key, opts };
        return;
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const targetVol = clamp01(opts.volume ?? 1);
      source.buffer = buffer;
      source.loop = opts.loop ?? true;
      source.connect(gain);
      gain.connect(bgmGain);
      const fadeMs = Math.max(0, opts.fadeMs ?? 0);
      if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        gain.gain.setValueAtTime?.(0, t);
        gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
      } else {
        gain.gain.value = targetVol;
      }
      source.onended = () => {
        if (currentBgm?.source === source) {
          currentBgm = null;
        }
      };
      source.start();
      currentBgm = { key, source, gain };
    });
  }
  function playBgm(keyOrUrl, opts = {}) {
    if (disposed) return;
    if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
    stopBgm(opts.fadeMs ?? 0);
    const gen = ++bgmGeneration;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state === "suspended") {
      pendingBgm = { key: keyOrUrl, opts };
      return;
    }
    startBgmNow(keyOrUrl, opts, gen);
  }
  async function unlock() {
    if (disposed) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch {
        return;
      }
    }
    if (audioCtx.state === "running") {
      abort.abort();
      if (pendingBgm && !disposed) {
        const { key, opts } = pendingBgm;
        pendingBgm = null;
        startBgmNow(key, opts, bgmGeneration);
      }
    }
  }
  const abort = new AbortController();
  const win = globalThis.window;
  if (win?.addEventListener) {
    const onGesture = () => {
      void unlock();
    };
    win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
    win.addEventListener("keydown", onGesture, { signal: abort.signal });
  }
  return {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    get sfxGain() {
      return sfxGain;
    },
    unlock,
    async load(tracks) {
      if (disposed) return { loaded: [], failed: Object.keys(tracks) };
      const loaded = [];
      const failed = [];
      await Promise.all(
        Object.entries(tracks).map(([key, url]) => {
          registeredKeys.add(key);
          const task = (async () => {
            const bytes = await fetchBytes(url);
            if (!bytes || disposed) {
              failed.push(key);
              return;
            }
            if (ctx) {
              try {
                const buf = await ctx.decodeAudioData(bytes.slice(0));
                if (disposed) {
                  failed.push(key);
                  return;
                }
                decoded.set(key, buf);
                loaded.push(key);
                return;
              } catch {
                failed.push(key);
                return;
              }
            }
            rawBytes.set(key, bytes);
            loaded.push(key);
          })();
          const tracked = task.finally(() => {
            if (pendingLoads.get(key) === tracked) {
              pendingLoads.delete(key);
            }
          });
          pendingLoads.set(key, tracked);
          return tracked;
        })
      );
      return { loaded, failed };
    },
    playBgm,
    stopBgm,
    playSfx(keyOrUrl, opts = {}) {
      if (disposed || muted) return;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
      const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
      const t = now();
      const prev = lastSfxAt.get(keyOrUrl);
      if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
      lastSfxAt.set(keyOrUrl, t);
      void resolveBuffer(keyOrUrl).then((buffer) => {
        if (disposed || muted || !buffer || !ctx || !sfxGain) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        const baseRate = opts.rate ?? 1;
        const jitter = opts.jitter ?? 0;
        if (source.playbackRate) {
          source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
        }
        gain.gain.value = clamp01(opts.volume ?? 1);
        source.connect(gain);
        gain.connect(sfxGain);
        source.start();
      });
    },
    setMuted(next) {
      muteExplicitlySet = true;
      muted = Boolean(next);
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
    },
    toggleMute() {
      muteExplicitlySet = true;
      muted = !muted;
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      return muted;
    },
    isMuted: () => muted,
    setBgmVolume(volume) {
      bgmVolume = clamp01(volume);
      syncGains();
    },
    setSfxVolume(volume) {
      sfxVolume = clamp01(volume);
      syncGains();
    },
    dispose() {
      disposed = true;
      stopBgm();
      abort.abort();
      const toClose = ctx;
      ctx = null;
      masterGain = null;
      bgmGain = null;
      sfxGain = null;
      void toClose?.close?.().catch(() => {
      });
    }
  };
}

// src/audioManager.ts
var SFX_TRACKS = {
  bgm: "assets/audio/bgm_y2k.mp3",
  click: "assets/audio/sfx_click.wav",
  hop: "assets/audio/sfx_hop.wav",
  dice: "assets/audio/sfx_dice.wav",
  cash: "assets/audio/sfx_cash.wav",
  buy: "assets/audio/sfx_buy.wav",
  upgrade: "assets/audio/sfx_upgrade.wav",
  event: "assets/audio/sfx_event.wav",
  win: "assets/audio/sfx_win.wav",
  bankrupt: "assets/audio/sfx_bankrupt.wav"
};
var SoundController = class {
  audio;
  loaded = false;
  unlocked = false;
  bgmStarted = false;
  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: "sketch_street_tycoon_muted",
      defaultSfxMinGapMs: 45
    });
    document.addEventListener("visibilitychange", () => {
      const ctx = this.audio.context;
      if (!ctx) return;
      if (document.hidden) {
        ctx.suspend().catch(() => {
        });
      } else if (!this.audio.isMuted()) {
        ctx.resume().catch(() => {
        });
      }
    });
  }
  async preload() {
    if (this.loaded) return;
    try {
      await this.audio.load(SFX_TRACKS);
      this.loaded = true;
    } catch {
    }
  }
  unlockAndStartBgm() {
    if (!this.unlocked) {
      this.audio.unlock();
      this.unlocked = true;
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 450 });
    }
  }
  play(key, opts) {
    if (!this.unlocked) return;
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.78,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.06
    });
  }
  toggleMute() {
    const muted = this.audio.toggleMute();
    if (!muted && this.unlocked && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 250 });
    }
    return muted;
  }
  setMuted(muted) {
    this.audio.setMuted(muted);
  }
  isMuted() {
    return this.audio.isMuted();
  }
};

// src/boardScene.ts
import * as THREE2 from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// src/boardData.ts
var AVATAR_OPTIONS = [
  { id: "crown", name: "Neon Crown", tag: "ROYAL", modelPath: "assets/models/avatar_crown.glb" },
  { id: "sneaker", name: "Cyber Sneaker", tag: "STREET", modelPath: "assets/models/avatar_sneaker.glb" },
  { id: "cat", name: "Pixel Cat", tag: "LUCKY", modelPath: "assets/models/avatar_cat.glb" },
  { id: "boombox", name: "Retro Boombox", tag: "LOUD", modelPath: "assets/models/avatar_boombox.glb" }
];
var ACCENT_COLORS = [
  { hex: "#C1FC32", name: "Acid Lime" },
  { hex: "#7E50B5", name: "Electric Purple" },
  { hex: "#4AE8FF", name: "Cyber Cyan" },
  { hex: "#FF5E9C", name: "Hyper Pink" }
];
var BOT_ROSTER = [
  { name: "NOVA", personality: "aggressive", tagline: "Bold bidder & buyout shark" },
  { name: "ZED", personality: "cautious", tagline: "Cash hoarder & co-investor" },
  { name: "KIRA", personality: "builder", tagline: "Tower rusher & perk hunter" }
];
var DISTRICTS = {
  neon: { id: "neon", name: "Neon Alley", color: "#C1FC32", propertyIndices: [1, 2] },
  chrome: { id: "chrome", name: "Chrome Arcade", color: "#4AE8FF", propertyIndices: [4, 5] },
  violet: { id: "violet", name: "Violet Heights", color: "#7E50B5", propertyIndices: [7, 8] },
  solar: { id: "solar", name: "Solar Strip", color: "#FF9F43", propertyIndices: [10, 11] },
  cyber: { id: "cyber", name: "Cyber Plaza", color: "#FF5E9C", propertyIndices: [13, 14, 16] },
  apex: { id: "apex", name: "Apex Skyline", color: "#FFE64A", propertyIndices: [19, 20, 22] }
};
var BOARD_TILES = [
  { index: 0, kind: "start", name: "Payday Plaza", shortName: "PAYDAY", color: "#C1FC32", icon: "\u2605" },
  { index: 1, kind: "property", name: "Sticker Lane", shortName: "STICKER", district: "neon", price: 160, baseRent: 45, upgradeCost: 110, color: "#C1FC32", icon: "\u25C6" },
  { index: 2, kind: "property", name: "Vinyl Row", shortName: "VINYL", district: "neon", price: 180, baseRent: 52, upgradeCost: 120, color: "#C1FC32", icon: "\u25C6" },
  { index: 3, kind: "event", name: "Wildcard Drop", shortName: "WILDCARD", color: "#7E50B5", icon: "\u26A1" },
  { index: 4, kind: "property", name: "Pixel Arcade", shortName: "ARCADE", district: "chrome", price: 220, baseRent: 65, upgradeCost: 140, color: "#4AE8FF", icon: "\u25C6" },
  { index: 5, kind: "property", name: "Synth Drive", shortName: "SYNTH", district: "chrome", price: 240, baseRent: 72, upgradeCost: 150, color: "#4AE8FF", icon: "\u25C6" },
  { index: 6, kind: "perk", name: "Perk Lab", shortName: "PERK LAB", color: "#7E50B5", icon: "\u2726" },
  { index: 7, kind: "property", name: "Velvet Strip", shortName: "VELVET", district: "violet", price: 280, baseRent: 85, upgradeCost: 175, color: "#7E50B5", icon: "\u25C6" },
  { index: 8, kind: "property", name: "Laser Loft", shortName: "LASER", district: "violet", price: 300, baseRent: 92, upgradeCost: 185, color: "#7E50B5", icon: "\u25C6" },
  { index: 9, kind: "tax", name: "Tax Audit", shortName: "AUDIT", color: "#FF5E9C", icon: "%" },
  { index: 10, kind: "property", name: "Cassette Court", shortName: "CASSETTE", district: "solar", price: 340, baseRent: 105, upgradeCost: 210, color: "#FF9F43", icon: "\u25C6" },
  { index: 11, kind: "property", name: "Boombox Blvd", shortName: "BOOMBOX", district: "solar", price: 360, baseRent: 115, upgradeCost: 220, color: "#FF9F43", icon: "\u25C6" },
  { index: 12, kind: "lounge", name: "Sketch Lounge", shortName: "LOUNGE", color: "#FFFFFF", icon: "\u263A" },
  { index: 13, kind: "property", name: "Hologram Way", shortName: "HOLOGRAM", district: "cyber", price: 400, baseRent: 125, upgradeCost: 250, color: "#FF5E9C", icon: "\u25C6" },
  { index: 14, kind: "property", name: "Sketch Square", shortName: "SKETCH SQ", district: "cyber", price: 420, baseRent: 135, upgradeCost: 260, color: "#FF5E9C", icon: "\u25C6" },
  { index: 15, kind: "event", name: "Wildcard Drop", shortName: "WILDCARD", color: "#7E50B5", icon: "\u26A1" },
  { index: 16, kind: "property", name: "Prism Point", shortName: "PRISM", district: "cyber", price: 450, baseRent: 148, upgradeCost: 280, color: "#FF5E9C", icon: "\u25C6" },
  { index: 17, kind: "perk", name: "Perk Lab", shortName: "PERK LAB", color: "#7E50B5", icon: "\u2726" },
  { index: 18, kind: "market", name: "Market Hub", shortName: "DIVIDEND", color: "#C1FC32", icon: "$" },
  { index: 19, kind: "property", name: "Chrome Avenue", shortName: "CHROME AV", district: "apex", price: 500, baseRent: 165, upgradeCost: 320, color: "#FFE64A", icon: "\u25C6" },
  { index: 20, kind: "property", name: "Skylab Terrace", shortName: "SKYLAB", district: "apex", price: 540, baseRent: 180, upgradeCost: 340, color: "#FFE64A", icon: "\u25C6" },
  { index: 21, kind: "tax", name: "Tax Audit", shortName: "AUDIT", color: "#FF5E9C", icon: "%" },
  { index: 22, kind: "property", name: "Apex Spire", shortName: "APEX", district: "apex", price: 600, baseRent: 210, upgradeCost: 380, color: "#FFE64A", icon: "\u25C6" },
  { index: 23, kind: "event", name: "Wildcard Drop", shortName: "WILDCARD", color: "#7E50B5", icon: "\u26A1" }
];
var PERKS = [
  {
    id: "landing_tithe",
    name: "Landing Tithe",
    badge: "+0.5% TITHE",
    description: "Collect 0.5% of your net worth whenever an opponent lands on or next to your district.",
    color: "#C1FC32"
  },
  {
    id: "pass_by_toll",
    name: "Pass-By Toll",
    badge: "0.3% TOLL",
    description: "Siphon a 0.3% micro-toll whenever rivals hop past your upgraded properties.",
    color: "#7E50B5"
  },
  {
    id: "co_invest_boost",
    name: "Tower Syndicate",
    badge: "+0.4% YIELD",
    description: "Max-tier Skyscraper co-investments pay an extra 0.4% dividend every turn.",
    color: "#4AE8FF"
  },
  {
    id: "district_magnate",
    name: "District Magnate",
    badge: "+2.5% PAYDAY",
    description: "Full-district ownership bonus increases from +5% to +7.5% per district.",
    color: "#FFE64A"
  },
  {
    id: "renovation_coupon",
    name: "Sketch Permit",
    badge: "-25% BUILD",
    description: "All building renovations (Kiosk, Loft, Skyscraper) cost 25% less cash.",
    color: "#FF9F43"
  },
  {
    id: "audit_shield",
    name: "Audit Shield",
    badge: "-50% TAX",
    description: "Cuts Tax Audit fees in half and protects against Market Crash penalties.",
    color: "#FFFFFF"
  }
];
var TIER_NAMES = ["Empty Lot", "Street Kiosk", "Neon Loft", "Skyscraper Tower"];
var TIER_RENT_MULT = [1, 1.75, 2.8, 4.4];
var TILE_SPACING = 2.15;
var BOARD_HALF = 3 * TILE_SPACING;
function getTileWorldPos(index) {
  const i = (index % 24 + 24) % 24;
  if (i <= 6) {
    const step2 = i;
    return { x: BOARD_HALF - step2 * TILE_SPACING, z: BOARD_HALF, yaw: 0, side: "bottom" };
  }
  if (i <= 12) {
    const step2 = i - 6;
    return { x: -BOARD_HALF, z: BOARD_HALF - step2 * TILE_SPACING, yaw: -Math.PI / 2, side: "left" };
  }
  if (i <= 18) {
    const step2 = i - 12;
    return { x: -BOARD_HALF + step2 * TILE_SPACING, z: -BOARD_HALF, yaw: Math.PI, side: "top" };
  }
  const step = i - 18;
  return { x: BOARD_HALF, z: -BOARD_HALF + step * TILE_SPACING, yaw: Math.PI / 2, side: "right" };
}

// src/shaderWarmup.ts
import * as THREE from "three";
async function warmupShaders({
  renderer,
  scene,
  camera,
  deferredObjects = [],
  textures = []
}) {
  const savedState = [];
  const liveVisibleLights = /* @__PURE__ */ new Set();
  scene.traverseVisible((obj) => {
    if (obj instanceof THREE.Light) liveVisibleLights.add(obj);
  });
  const stagingGroup = new THREE.Group();
  stagingGroup.name = "_ShaderWarmupStaging";
  for (const obj of deferredObjects) {
    if (!obj.parent) stagingGroup.add(obj);
  }
  if (stagingGroup.children.length > 0) scene.add(stagingGroup);
  try {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Light) {
        if (obj.visible && !liveVisibleLights.has(obj)) {
          savedState.push({ obj, visible: obj.visible, frustumCulled: obj.frustumCulled });
          obj.visible = false;
        }
        return;
      }
      if (obj instanceof THREE.Camera) return;
      if (!obj.visible || obj.frustumCulled) {
        savedState.push({ obj, visible: obj.visible, frustumCulled: obj.frustumCulled });
        obj.visible = true;
        obj.frustumCulled = false;
      }
    });
    for (const tex of textures) renderer.initTexture(tex);
    await renderer.compileAsync(scene, camera);
    renderer.render(scene, camera);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  } finally {
    for (const entry of savedState) {
      entry.obj.visible = entry.visible;
      entry.obj.frustumCulled = entry.frustumCulled;
    }
    if (stagingGroup.parent) {
      for (const child of [...stagingGroup.children]) stagingGroup.remove(child);
      scene.remove(stagingGroup);
    }
  }
}

// src/boardScene.ts
var BOARD_COURTYARD_Y = 0.125;
var DIE_FACE_QUATS = {
  1: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(0, 0, 0)),
  6: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(Math.PI, 0, 0)),
  2: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(Math.PI / 2, 0, 0)),
  5: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(-Math.PI / 2, 0, 0)),
  3: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(0, 0, Math.PI / 2)),
  4: new THREE2.Quaternion().setFromEuler(new THREE2.Euler(0, 0, -Math.PI / 2))
};
var BoardScene = class {
  renderer;
  scene;
  camera;
  loader = new GLTFLoader();
  avatarTemplates = /* @__PURE__ */ new Map();
  buildingTemplates = /* @__PURE__ */ new Map();
  dieTemplate = null;
  centerpieceMesh = null;
  centerOrbitRing = null;
  wildcardDisplays = [];
  tokens = /* @__PURE__ */ new Map();
  buildingSlots = /* @__PURE__ */ new Map();
  diceAnims = [];
  tileHighlightMesh;
  contactShadowMat;
  tmpMat4 = new THREE2.Matrix4();
  tmpQuat = new THREE2.Quaternion();
  tmpAxis = new THREE2.Vector3();
  // Camera state
  camTargetPos = new THREE2.Vector3(0, 17.5, 13.5);
  camTargetLook = new THREE2.Vector3(0, 0, 0.5);
  camCurrentLook = new THREE2.Vector3(0, 0, 0.5);
  camMode = "title";
  followPlayerId = null;
  focusTileIndex = null;
  dragYawOffset = 0;
  dragPitchOffset = 0;
  isDragging = false;
  lastPointerX = 0;
  lastPointerY = 0;
  elapsed = 0;
  slowMovements = false;
  onTileClick;
  tilePickMeshes = [];
  tileTopMaterials = [];
  courtMat = null;
  raycaster = new THREE2.Raycaster();
  pointerNdc = new THREE2.Vector2();
  constructor(canvas, onTileClick) {
    this.onTileClick = onTileClick;
    this.renderer = new THREE2.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE2.SRGBColorSpace;
    this.renderer.toneMapping = THREE2.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE2.PCFShadowMap;
    this.scene = new THREE2.Scene();
    this.scene.background = new THREE2.Color("#121216");
    this.scene.fog = new THREE2.FogExp2("#121216", 0.015);
    this.camera = new THREE2.PerspectiveCamera(42, 16 / 9, 0.5, 90);
    this.camera.position.set(0, 17.5, 13.5);
    this.camera.lookAt(0, 0, 0.5);
    this.contactShadowMat = new THREE2.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      uniforms: { uOpacity: { value: 0.52 } },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float d = length(vUv - 0.5) * 2.0;
          float alpha = (1.0 - smoothstep(0.15, 1.0, d)) * uOpacity;
          gl_FragColor = vec4(0.02, 0.02, 0.05, alpha);
        }
      `
    });
    const hlGeo = new THREE2.RingGeometry(0.86, 1.02, 4);
    hlGeo.rotateX(-Math.PI / 2);
    hlGeo.rotateY(Math.PI / 4);
    const hlMat = new THREE2.MeshBasicMaterial({
      color: "#C1FC32",
      transparent: true,
      opacity: 0.92,
      side: THREE2.DoubleSide
    });
    this.tileHighlightMesh = new THREE2.Mesh(hlGeo, hlMat);
    this.tileHighlightMesh.position.y = 0.27;
    this.tileHighlightMesh.visible = false;
    this.scene.add(this.tileHighlightMesh);
    this.setupLighting();
    this.setupStudioBackdrop();
    this.buildBoardBase();
    this.bindInput(canvas);
    this.handleResize();
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  setupLighting() {
    const hemi = new THREE2.HemisphereLight("#f2f6ff", "#2a2038", 1.35);
    this.scene.add(hemi);
    const key = new THREE2.DirectionalLight("#fff8eb", 2.4);
    key.position.set(11, 22, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 4;
    key.shadow.camera.far = 45;
    const d = 12.5;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -5e-4;
    this.scene.add(key);
    const rim = new THREE2.DirectionalLight("#7E50B5", 0.95);
    rim.position.set(-14, 10, -10);
    this.scene.add(rim);
  }
  setupStudioBackdrop() {
    const floorGeo = new THREE2.PlaneGeometry(70, 70);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE2.MeshStandardMaterial({
      color: "#0d0d11",
      roughness: 0.92,
      metalness: 0.05
    });
    const floor = new THREE2.Mesh(floorGeo, floorMat);
    floor.position.y = -0.35;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }
  drawFourPointStar(ctx, cx, cy, outerR, innerR) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.quadraticCurveTo(cx + innerR, cy - innerR, cx + outerR, cy);
    ctx.quadraticCurveTo(cx + innerR, cy + innerR, cx, cy + outerR);
    ctx.quadraticCurveTo(cx - innerR, cy + innerR, cx - outerR, cy);
    ctx.quadraticCurveTo(cx - innerR, cy - innerR, cx, cy - outerR);
    ctx.closePath();
    ctx.fill();
  }
  drawStarburst(ctx, cx, cy, outerR, innerR, spikes = 8) {
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = i * Math.PI / spikes - Math.PI / 2;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }
  drawWireGlobe(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.48, r, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy);
    ctx.lineTo(cx + r, cy);
    ctx.moveTo(cx - r * 0.86, cy - r * 0.48);
    ctx.lineTo(cx + r * 0.86, cy - r * 0.48);
    ctx.moveTo(cx - r * 0.86, cy + r * 0.48);
    ctx.lineTo(cx + r * 0.86, cy + r * 0.48);
    ctx.stroke();
    ctx.restore();
  }
  drawOrbitStar(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.35);
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.22, r * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(0.35);
    ctx.fillStyle = color;
    this.drawFourPointStar(ctx, 0, 0, r * 0.78, r * 0.16);
    ctx.restore();
  }
  drawDiamondEmblem(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx + r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx + r, cy - r * 0.1);
    ctx.lineTo(cx, cy + r * 0.95);
    ctx.lineTo(cx - r, cy - r * 0.1);
    ctx.closePath();
    ctx.fillStyle = "rgba(193, 252, 50, 0.14)";
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - r, cy - r * 0.1);
    ctx.lineTo(cx + r, cy - r * 0.1);
    ctx.moveTo(cx - r * 0.65, cy - r * 0.65);
    ctx.lineTo(cx - r * 0.3, cy - r * 0.1);
    ctx.lineTo(cx, cy + r * 0.95);
    ctx.lineTo(cx + r * 0.3, cy - r * 0.1);
    ctx.lineTo(cx + r * 0.65, cy - r * 0.65);
    ctx.stroke();
    ctx.restore();
  }
  drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  /**
   * Generates a clean, minimal Y2K sketch courtyard mat so the center of the board
   * stays calm, readable, and unobstructed for the 3D dice and centerpiece.
   */
  createCourtyardTexture() {
    const size = 1024;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#131318";
    ctx.fillRect(0, 0, size, size);
    const rad = ctx.createRadialGradient(size / 2, size / 2, 60, size / 2, size / 2, size * 0.56);
    rad.addColorStop(0, "rgba(126, 80, 181, 0.10)");
    rad.addColorStop(0.55, "rgba(19, 19, 24, 0)");
    rad.addColorStop(1, "rgba(8, 8, 12, 0.38)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "rgba(255, 255, 255, 0.035)";
    for (let y = 64; y <= size - 64; y += 64) {
      for (let x = 64; x <= size - 64; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = "rgba(126, 80, 181, 0.45)";
    ctx.lineWidth = 3;
    this.drawRoundRect(ctx, 42, 42, size - 84, size - 84, 34);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1.5;
    this.drawRoundRect(ctx, 64, 64, size - 128, size - 128, 22);
    ctx.stroke();
    const corners = [
      [104, 104],
      [size - 104, 104],
      [104, size - 104],
      [size - 104, size - 104]
    ];
    for (let i = 0; i < corners.length; i++) {
      const [cx, cy] = corners[i];
      ctx.fillStyle = i % 2 === 0 ? "rgba(193, 252, 50, 0.72)" : "rgba(126, 80, 181, 0.85)";
      this.drawFourPointStar(ctx, cx, cy, 18, 4);
    }
    ctx.strokeStyle = "rgba(193, 252, 50, 0.24)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 195, 0, Math.PI * 2);
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([12, 14]);
    ctx.strokeStyle = "rgba(126, 80, 181, 0.45)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, 232, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = "rgba(193, 252, 50, 0.45)";
    ctx.lineWidth = 3;
    const dirs = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0]
    ];
    for (const [dx, dy] of dirs) {
      ctx.beginPath();
      ctx.moveTo(size / 2 + dx * 204, size / 2 + dy * 204);
      ctx.lineTo(size / 2 + dx * 246, size / 2 + dy * 246);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.font = 'bold 34px "SpaceMono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KIRAKU", size / 2, 128);
    ctx.fillText("BOARD GAME", size / 2, size - 124);
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  createWildcardCardTexture(variant) {
    const w = 384;
    const h = 512;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    const isPurple = variant === "purple";
    const primary = isPurple ? "#7E50B5" : "#C1FC32";
    const accent = isPurple ? "#C1FC32" : "#7E50B5";
    const inkText = isPurple ? "#FFFFFF" : "#121214";
    ctx.fillStyle = "#15151e";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
    for (let y = 24; y < h; y += 28) {
      for (let x = 24; x < w; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = primary;
    ctx.lineWidth = 14;
    this.drawRoundRect(ctx, 14, 14, w - 28, h - 28, 28);
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3.5;
    this.drawRoundRect(ctx, 34, 34, w - 68, h - 68, 18);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = primary;
    this.drawRoundRect(ctx, 52, 54, w - 104, 58, 16);
    ctx.fill();
    ctx.strokeStyle = "#121214";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = inkText;
    ctx.font = 'bold 28px "SpaceMono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("WILDCARD", w / 2, 84);
    if (isPurple) {
      ctx.fillStyle = primary;
      this.drawStarburst(ctx, w / 2, 236, 94, 46, 10);
      ctx.fillStyle = accent;
      this.drawFourPointStar(ctx, w / 2, 236, 56, 13);
    } else {
      ctx.fillStyle = accent;
      this.drawStarburst(ctx, w / 2, 236, 94, 46, 10);
      ctx.fillStyle = primary;
      this.drawFourPointStar(ctx, w / 2, 236, 56, 13);
    }
    ctx.fillStyle = accent;
    this.drawFourPointStar(ctx, 64, 152, 14, 3.2);
    this.drawFourPointStar(ctx, w - 64, 326, 14, 3.2);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = 'bold 34px "LilitaOne", sans-serif';
    ctx.fillText(isPurple ? "CHAOS DECK" : "EVENT DECK", w / 2, 378);
    const barW = [6, 3, 8, 4, 3, 9, 4, 7, 3, 6, 4, 8];
    let bx = w / 2 - 78;
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    for (const bw of barW) {
      ctx.fillRect(bx, 412, bw, 36);
      bx += bw + 6;
    }
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  buildWildcardDisplays() {
    const configs = [
      { x: -3.1, z: -0.2, yaw: 0.24, variant: "purple", phase: 0 },
      { x: 3.1, z: -0.2, yaw: -0.24, variant: "lime", phase: Math.PI }
    ];
    for (const cfg of configs) {
      const group = new THREE2.Group();
      group.position.set(cfg.x, BOARD_COURTYARD_Y, cfg.z);
      group.rotation.y = cfg.yaw;
      const accentColor = cfg.variant === "purple" ? "#7E50B5" : "#C1FC32";
      const trayGeo = new THREE2.BoxGeometry(1.62, 0.14, 2.08);
      const trayMat = new THREE2.MeshStandardMaterial({
        color: "#191924",
        roughness: 0.5,
        metalness: 0.22
      });
      const tray = new THREE2.Mesh(trayGeo, trayMat);
      tray.position.y = 0.07;
      tray.castShadow = true;
      tray.receiveShadow = true;
      group.add(tray);
      const rimGeo = new THREE2.BoxGeometry(1.7, 0.055, 2.16);
      const rimMat = new THREE2.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.55,
        roughness: 0.35,
        metalness: 0.15
      });
      const rim = new THREE2.Mesh(rimGeo, rimMat);
      rim.position.y = 0.04;
      group.add(rim);
      const deckCardGeo = new THREE2.BoxGeometry(1.24, 0.042, 1.66);
      const edgeMatA = new THREE2.MeshStandardMaterial({ color: "#262634", roughness: 0.55 });
      const edgeMatB = new THREE2.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.28,
        roughness: 0.4
      });
      for (let layer = 0; layer < 5; layer++) {
        const slab = new THREE2.Mesh(deckCardGeo, layer % 2 === 0 ? edgeMatA : edgeMatB);
        slab.position.set((layer - 2) * 0.012, 0.165 + layer * 0.046, (layer - 2) * 0.01);
        slab.rotation.y = (layer - 2) * 0.025;
        slab.castShadow = true;
        slab.receiveShadow = true;
        group.add(slab);
      }
      const cardTex = this.createWildcardCardTexture(cfg.variant);
      const cardFaceMat = new THREE2.MeshStandardMaterial({
        map: cardTex,
        roughness: 0.38,
        metalness: 0.1
      });
      const cardSideMat = new THREE2.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.45,
        roughness: 0.35
      });
      const cardGeo = new THREE2.BoxGeometry(1.3, 0.055, 1.74);
      const cardMats = [cardSideMat, cardSideMat, cardFaceMat, cardFaceMat, cardSideMat, cardSideMat];
      const floatingCard = new THREE2.Mesh(cardGeo, cardMats);
      const baseY = 0.72;
      floatingCard.position.set(0, baseY, 0);
      floatingCard.rotation.x = 0.28;
      floatingCard.rotation.z = cfg.variant === "purple" ? -0.08 : 0.08;
      floatingCard.castShadow = true;
      group.add(floatingCard);
      this.scene.add(group);
      this.wildcardDisplays.push({
        floatingCard,
        cardMat: cardFaceMat,
        variant: cfg.variant,
        baseY,
        phase: cfg.phase,
        baseRotZ: floatingCard.rotation.z
      });
    }
  }
  createTileCanvasTexture(tileIdx) {
    const tile = BOARD_TILES[tileIdx];
    const isCorner = tile.index % 6 === 0;
    const size = 512;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    if (isCorner) {
      const bgTint = tile.kind === "start" || tile.kind === "market" ? "#18210f" : tile.kind === "perk" ? "#1c1428" : "#1d1d24";
      ctx.fillStyle = bgTint;
      ctx.fillRect(0, 0, size, size);
      const glow = ctx.createRadialGradient(size / 2, 190, 20, size / 2, 190, 210);
      glow.addColorStop(0, tile.color === "#FFFFFF" ? "rgba(255,255,255,0.16)" : `${tile.color}33`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = tile.color;
      ctx.lineWidth = 14;
      this.drawRoundRect(ctx, 16, 16, size - 32, size - 32, 34);
      ctx.stroke();
      ctx.save();
      ctx.setLineDash([16, 12]);
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 3;
      this.drawRoundRect(ctx, 38, 38, size - 76, size - 76, 20);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = tile.color;
      this.drawFourPointStar(ctx, 68, 68, 16, 3.5);
      this.drawFourPointStar(ctx, size - 68, 68, 16, 3.5);
      if (tile.kind === "start") {
        ctx.fillStyle = "#C1FC32";
        this.drawFourPointStar(ctx, size / 2, 168, 72, 16);
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(size / 2, 168, 92, 36, -0.32, 0, Math.PI * 2);
        ctx.stroke();
      } else if (tile.kind === "perk") {
        this.drawOrbitStar(ctx, size / 2, 168, 64, "#C1FC32");
      } else if (tile.kind === "lounge") {
        this.drawWireGlobe(ctx, size / 2, 168, 60, "#FFFFFF");
      } else {
        this.drawDiamondEmblem(ctx, size / 2, 168, 62, "#C1FC32");
      }
      ctx.save();
      ctx.translate(size / 2, 316);
      ctx.rotate(-0.04);
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, -184, -44, 368, 88, 22);
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#121214";
      ctx.stroke();
      ctx.fillStyle = tile.color === "#7E50B5" ? "#FFFFFF" : "#121214";
      ctx.font = 'bold 50px "LilitaOne", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tile.shortName, 0, 3);
      ctx.restore();
      const subText = tile.kind === "start" ? "+$400 & +5% DIST" : tile.kind === "perk" ? "PICK 1 PERK" : tile.kind === "market" ? "+$200 DIVIDEND" : "+$150 REST GRANT";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = 'bold 28px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(subText, size / 2, 424);
      const tex2 = new THREE2.CanvasTexture(c);
      tex2.colorSpace = THREE2.SRGBColorSpace;
      tex2.anisotropy = 4;
      return tex2;
    }
    ctx.fillStyle = "#15151c";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "rgba(255,255,255,0.032)";
    for (let y = 32; y < size; y += 36) {
      for (let x = 32; x < size; x += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = "#2d2d3d";
    ctx.lineWidth = 10;
    this.drawRoundRect(ctx, 10, 10, size - 20, size - 20, 26);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2.5;
    this.drawRoundRect(ctx, 26, 26, size - 52, size - 52, 18);
    ctx.stroke();
    const darkTextOnHeader = tile.color !== "#7E50B5";
    if (tile.kind === "property") {
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, 28, 28, size - 56, 108, 18);
      ctx.fill();
      ctx.strokeStyle = "#121214";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = darkTextOnHeader ? "#121214" : "#C1FC32";
      this.drawFourPointStar(ctx, 74, 82, 18, 4);
      ctx.fillStyle = darkTextOnHeader ? "#121214" : "#FFFFFF";
      ctx.font = 'bold 48px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`$${tile.price}`, size / 2, 84);
      const bx = size - 102;
      const widths = [5, 3, 7, 3, 6, 4];
      let curX = bx;
      ctx.fillStyle = darkTextOnHeader ? "rgba(18,18,20,0.65)" : "rgba(255,255,255,0.75)";
      for (const w of widths) {
        ctx.fillRect(curX, 62, w, 40);
        curX += w + 5;
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = 'bold 56px "LilitaOne", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tile.shortName, size / 2, 232);
      ctx.fillStyle = "rgba(255,255,255,0.07)";
      this.drawRoundRect(ctx, 106, 290, size - 212, 62, 31);
      ctx.fill();
      ctx.strokeStyle = tile.color;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.fillStyle = "#EAEAF4";
      ctx.font = 'bold 30px "SpaceMono", monospace';
      ctx.fillText(`RENT $${tile.baseRent}`, size / 2, 323);
      for (let t = 0; t < 3; t++) {
        const px = size / 2 + (t - 1) * 44;
        const py = 414;
        ctx.strokeStyle = "rgba(255,255,255,0.28)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, py - 12);
        ctx.lineTo(px + 12, py);
        ctx.lineTo(px, py + 12);
        ctx.lineTo(px - 12, py);
        ctx.closePath();
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = tile.color;
      this.drawRoundRect(ctx, 28, 28, size - 56, 86, 18);
      ctx.fill();
      ctx.strokeStyle = "#121214";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = darkTextOnHeader ? "#121214" : "#FFFFFF";
      ctx.font = 'bold 34px "SpaceMono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const headerTag = tile.kind === "event" ? "CARD DROP" : tile.kind === "tax" ? "8% AUDIT" : "PERK DROP";
      ctx.fillText(headerTag, size / 2, 72);
      if (tile.kind === "event") {
        ctx.fillStyle = "#7E50B5";
        this.drawStarburst(ctx, size / 2, 214, 70, 32, 9);
        ctx.fillStyle = "#C1FC32";
        this.drawFourPointStar(ctx, size / 2, 214, 34, 8);
      } else if (tile.kind === "tax") {
        ctx.strokeStyle = "#FF5E9C";
        ctx.lineWidth = 8;
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(size / 2, 152);
        ctx.lineTo(size / 2 + 64, 262);
        ctx.lineTo(size / 2 - 64, 262);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = "#FF5E9C";
        ctx.font = 'bold 60px "SpaceMono", monospace';
        ctx.fillText("!", size / 2, 224);
      } else {
        this.drawOrbitStar(ctx, size / 2, 212, 54, "#C1FC32");
      }
      ctx.fillStyle = "#FFFFFF";
      ctx.font = 'bold 52px "LilitaOne", sans-serif';
      ctx.fillText(tile.shortName, size / 2, 342);
      ctx.fillStyle = tile.kind === "event" ? "#C1FC32" : tile.color;
      ctx.font = 'bold 26px "SpaceMono", monospace';
      const foot = tile.kind === "event" ? "DRAW WILDCARD" : tile.kind === "tax" ? "CITY TAX" : "PICK PERK";
      ctx.fillText(foot, size / 2, 404);
    }
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.font = 'bold 22px "SpaceMono", monospace';
    ctx.textAlign = "right";
    ctx.fillText(`#${String(tile.index + 1).padStart(2, "0")}`, size - 34, size - 32);
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }
  buildBoardBase() {
    const outerSpan = BOARD_HALF * 2 + TILE_SPACING + 0.7;
    const baseGeo = new THREE2.BoxGeometry(outerSpan, 0.42, outerSpan);
    const baseMat = new THREE2.MeshStandardMaterial({
      color: "#16161e",
      roughness: 0.65,
      metalness: 0.18
    });
    const baseMesh = new THREE2.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.11;
    baseMesh.receiveShadow = true;
    this.scene.add(baseMesh);
    const rimGeo = new THREE2.BoxGeometry(outerSpan + 0.16, 0.12, outerSpan + 0.16);
    const rimMat = new THREE2.MeshStandardMaterial({
      color: "#231c30",
      emissive: "#7E50B5",
      emissiveIntensity: 0.35,
      roughness: 0.4,
      metalness: 0.35
    });
    const rimMesh = new THREE2.Mesh(rimGeo, rimMat);
    rimMesh.position.y = -0.18;
    this.scene.add(rimMesh);
    const innerSpan = BOARD_HALF * 2 - TILE_SPACING - 0.18;
    const courtyardTex = this.createCourtyardTexture();
    const courtGeo = new THREE2.PlaneGeometry(innerSpan, innerSpan);
    courtGeo.rotateX(-Math.PI / 2);
    const courtMat = new THREE2.MeshStandardMaterial({
      map: courtyardTex,
      roughness: 0.78,
      metalness: 0.06
    });
    this.courtMat = courtMat;
    const courtMesh = new THREE2.Mesh(courtGeo, courtMat);
    courtMesh.position.y = 0.12;
    courtMesh.receiveShadow = true;
    this.scene.add(courtMesh);
    this.buildWildcardDisplays();
    const tileW = TILE_SPACING - 0.1;
    const tileSideMat = new THREE2.MeshStandardMaterial({
      color: "#22222e",
      roughness: 0.55,
      metalness: 0.15
    });
    for (const tile of BOARD_TILES) {
      const pos = getTileWorldPos(tile.index);
      const isCorner = tile.index % 6 === 0;
      const topTex = this.createTileCanvasTexture(tile.index);
      const topMat = new THREE2.MeshStandardMaterial({
        map: topTex,
        roughness: 0.5,
        metalness: 0.08
      });
      this.tileTopMaterials.push({ index: tile.index, mat: topMat });
      const h = isCorner ? 0.25 : 0.2;
      const w = isCorner ? tileW + 0.06 : tileW;
      const tileGeo = new THREE2.BoxGeometry(w, h, w);
      const cornerSideMat = isCorner ? new THREE2.MeshStandardMaterial({
        color: "#252534",
        emissive: tile.color,
        emissiveIntensity: 0.18,
        roughness: 0.45,
        metalness: 0.25
      }) : tileSideMat;
      const mats = [cornerSideMat, cornerSideMat, topMat, tileSideMat, cornerSideMat, cornerSideMat];
      const mesh = new THREE2.Mesh(tileGeo, mats);
      mesh.position.set(pos.x, isCorner ? 0.145 : 0.12, pos.z);
      mesh.rotation.y = pos.yaw;
      mesh.receiveShadow = true;
      mesh.userData.tileIndex = tile.index;
      this.scene.add(mesh);
      this.tilePickMeshes.push(mesh);
      if (tile.kind === "property") {
        const anchor = new THREE2.Group();
        const inwardX = pos.side === "left" ? 0.52 : pos.side === "right" ? -0.52 : 0;
        const inwardZ = pos.side === "top" ? 0.52 : pos.side === "bottom" ? -0.52 : 0;
        anchor.position.set(pos.x + inwardX, 0.22, pos.z + inwardZ);
        anchor.rotation.y = pos.yaw;
        this.scene.add(anchor);
        const markerGeo = new THREE2.BoxGeometry(tileW * 0.88, 0.06, 0.16);
        const markerMat = new THREE2.MeshStandardMaterial({
          color: "#ffffff",
          emissive: "#ffffff",
          emissiveIntensity: 0.75,
          roughness: 0.25
        });
        const ownerMarker = new THREE2.Mesh(markerGeo, markerMat);
        const outX = pos.side === "left" ? -0.86 : pos.side === "right" ? 0.86 : 0;
        const outZ = pos.side === "top" ? -0.86 : pos.side === "bottom" ? 0.86 : 0;
        ownerMarker.position.set(pos.x + outX, 0.24, pos.z + outZ);
        ownerMarker.rotation.y = pos.yaw;
        ownerMarker.visible = false;
        this.scene.add(ownerMarker);
        const blockGeo = new THREE2.RingGeometry(0.75, 0.94, 4);
        blockGeo.rotateX(-Math.PI / 2);
        blockGeo.rotateY(Math.PI / 4);
        const blockMat = new THREE2.MeshBasicMaterial({
          color: "#FF3B7F",
          transparent: true,
          opacity: 0.88,
          side: THREE2.DoubleSide
        });
        const blockadeRing = new THREE2.Mesh(blockGeo, blockMat);
        blockadeRing.position.set(pos.x, 0.245, pos.z);
        blockadeRing.visible = false;
        this.scene.add(blockadeRing);
        this.buildingSlots.set(tile.index, {
          tileIndex: tile.index,
          anchor,
          currentTier: 0,
          mesh: null,
          popTimer: 0,
          ownerMarker,
          blockadeRing
        });
      }
    }
  }
  refreshBoardTextures() {
    if (this.courtMat) {
      const prev = this.courtMat.map;
      this.courtMat.map = this.createCourtyardTexture();
      this.courtMat.needsUpdate = true;
      prev?.dispose();
    }
    for (const slot of this.wildcardDisplays) {
      const prev = slot.cardMat.map;
      slot.cardMat.map = this.createWildcardCardTexture(slot.variant);
      slot.cardMat.needsUpdate = true;
      prev?.dispose();
    }
    for (const entry of this.tileTopMaterials) {
      const prev = entry.mat.map;
      entry.mat.map = this.createTileCanvasTexture(entry.index);
      entry.mat.needsUpdate = true;
      prev?.dispose();
    }
  }
  async loadModels() {
    const loadGlb = (url) => new Promise((resolve, reject) => {
      this.loader.load(url, (gltf) => resolve(gltf.scene), void 0, reject);
    });
    const [
      crown,
      sneaker,
      cat,
      boombox,
      t1,
      t2,
      t3,
      die,
      centerpiece
    ] = await Promise.all([
      loadGlb(AVATAR_OPTIONS[0].modelPath),
      loadGlb(AVATAR_OPTIONS[1].modelPath),
      loadGlb(AVATAR_OPTIONS[2].modelPath),
      loadGlb(AVATAR_OPTIONS[3].modelPath),
      loadGlb("assets/models/bldg_tier1_kiosk.glb"),
      loadGlb("assets/models/bldg_tier2_loft.glb"),
      loadGlb("assets/models/bldg_tier3_tower.glb"),
      loadGlb("assets/models/dice.glb"),
      loadGlb("assets/models/centerpiece.glb")
    ]);
    const prep = (obj) => {
      obj.traverse((child) => {
        if (child instanceof THREE2.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    };
    [crown, sneaker, cat, boombox, t1, t2, t3, die, centerpiece].forEach(prep);
    die.traverse((child) => {
      if (child instanceof THREE2.Mesh && child.material instanceof THREE2.MeshStandardMaterial) {
        if (child.material.name === "DiePip" || child.material.name === "DiePipLime") {
          child.material.color.set("#0a0a12");
          child.material.emissive.set("#000000");
          child.material.emissiveIntensity = 0;
          child.material.roughness = 0.42;
          child.material.metalness = 0;
          child.material.transparent = false;
          child.material.opacity = 1;
          child.material.depthWrite = true;
          child.material.side = THREE2.FrontSide;
          child.material.polygonOffset = true;
          child.material.polygonOffsetFactor = -2;
          child.material.polygonOffsetUnits = -2;
        } else if (child.material.name === "DieBody") {
          child.material.color.set("#f4f4f8");
          child.material.roughness = 0.28;
          child.material.metalness = 0.04;
          child.material.transparent = false;
          child.material.opacity = 1;
        }
      }
    });
    this.avatarTemplates.set("crown", crown);
    this.avatarTemplates.set("sneaker", sneaker);
    this.avatarTemplates.set("cat", cat);
    this.avatarTemplates.set("boombox", boombox);
    this.buildingTemplates.set(1, t1);
    this.buildingTemplates.set(2, t2);
    this.buildingTemplates.set(3, t3);
    this.dieTemplate = die;
    this.centerpieceMesh = centerpiece;
    this.centerpieceMesh.position.set(0, 0.13, 0);
    this.centerpieceMesh.scale.setScalar(1.05);
    this.scene.add(this.centerpieceMesh);
    this.centerOrbitRing = this.centerpieceMesh.getObjectByName("OrbitRing") ?? null;
    const dieBox = new THREE2.Box3().setFromObject(die);
    const dieCenter = dieBox.getCenter(new THREE2.Vector3());
    const dieSize = dieBox.getSize(new THREE2.Vector3());
    const dieScale = 1.05;
    const halfHeight = dieSize.y * 0.5 * dieScale;
    this.diceAnims.length = 0;
    const shGeo = new THREE2.PlaneGeometry(1.18, 1.18);
    shGeo.rotateX(-Math.PI / 2);
    for (let i = 0; i < 2; i++) {
      const pivot = new THREE2.Group();
      const dMesh = die.clone(true);
      dMesh.position.set(-dieCenter.x, -dieCenter.y, -dieCenter.z);
      pivot.add(dMesh);
      pivot.scale.setScalar(dieScale);
      const restX = i === 0 ? -1.4 : 1.4;
      const restZ = 2.25;
      const restY = BOARD_COURTYARD_Y + halfHeight;
      pivot.position.set(restX, restY, restZ);
      pivot.quaternion.copy(DIE_FACE_QUATS[1]);
      pivot.visible = true;
      this.scene.add(pivot);
      const shadow = new THREE2.Mesh(shGeo, this.contactShadowMat);
      shadow.position.set(restX, BOARD_COURTYARD_Y + 8e-3, restZ);
      this.scene.add(shadow);
      this.diceAnims.push({
        mesh: pivot,
        shadow,
        halfHeight,
        active: false,
        t: 1,
        duration: 0.86,
        vel: new THREE2.Vector3(),
        angVel: new THREE2.Vector3(),
        targetQuat: DIE_FACE_QUATS[1].clone(),
        settleStartQuat: DIE_FACE_QUATS[1].clone(),
        settling: false,
        value: 1
      });
    }
    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      deferredObjects: [crown, sneaker, cat, boombox, t1, t2, t3]
    });
  }
  syncPlayers(players) {
    for (const tv of this.tokens.values()) {
      this.scene.remove(tv.root);
    }
    this.tokens.clear();
    players.forEach((p, idx) => {
      const template = this.avatarTemplates.get(p.avatar) ?? this.avatarTemplates.get("crown");
      if (!template) return;
      const root = new THREE2.Group();
      const model = template.clone(true);
      model.scale.setScalar(1.08);
      const accentCol = new THREE2.Color(p.color);
      model.traverse((child) => {
        if (child instanceof THREE2.Mesh && child.material instanceof THREE2.MeshStandardMaterial) {
          if (child.material.name === "AccentGlow") {
            const mat = child.material.clone();
            mat.color.copy(accentCol);
            mat.emissive.copy(accentCol);
            mat.emissiveIntensity = 0.55;
            child.material = mat;
          }
        }
      });
      const shGeo = new THREE2.PlaneGeometry(1.05, 1.05);
      shGeo.rotateX(-Math.PI / 2);
      const shadow = new THREE2.Mesh(shGeo, this.contactShadowMat);
      shadow.position.y = 0.015;
      root.add(shadow);
      root.add(model);
      const pos = this.getTokenSlotPos(p.tileIndex, idx, players.length);
      root.position.copy(pos);
      this.scene.add(root);
      this.tokens.set(p.id, {
        playerId: p.id,
        root,
        model,
        shadow,
        currentPos: pos.clone(),
        baseY: 0.22,
        hopT: 1,
        hopActive: false,
        hopStart: pos.clone(),
        hopEnd: pos.clone(),
        idlePhase: idx * 1.4
      });
    });
  }
  getTokenSlotPos(tileIndex, playerIdx, totalPlayers) {
    const tPos = getTileWorldPos(tileIndex);
    const outerX = tPos.side === "left" ? -0.32 : tPos.side === "right" ? 0.32 : 0;
    const outerZ = tPos.side === "top" ? -0.32 : tPos.side === "bottom" ? 0.32 : 0;
    const angle = playerIdx / Math.max(totalPlayers, 1) * Math.PI * 2 + Math.PI / 4;
    const spread = totalPlayers > 1 ? 0.45 : 0;
    return new THREE2.Vector3(
      tPos.x + outerX + Math.cos(angle) * spread,
      0.22,
      tPos.z + outerZ + Math.sin(angle) * spread
    );
  }
  hopTokenToTile(playerId, targetTileIndex, playerIdx, totalPlayers) {
    const tv = this.tokens.get(playerId);
    if (!tv) return;
    tv.hopStart.copy(tv.root.position);
    tv.hopEnd.copy(this.getTokenSlotPos(targetTileIndex, playerIdx, totalPlayers));
    tv.hopT = 0;
    tv.hopActive = true;
    const dx = tv.hopEnd.x - tv.hopStart.x;
    const dz = tv.hopEnd.z - tv.hopStart.z;
    if (dx * dx + dz * dz > 0.01) {
      tv.model.rotation.y = Math.atan2(dx, dz);
    }
  }
  setTokenVisibility(playerId, visible) {
    const tv = this.tokens.get(playerId);
    if (tv) tv.root.visible = visible;
  }
  rollDiceVisual(d1, d2) {
    const vals = [d1, d2];
    this.diceAnims.forEach((anim, i) => {
      anim.active = true;
      anim.t = 0;
      anim.duration = 0.86;
      anim.value = vals[i];
      anim.settling = false;
      const sign = i === 0 ? -1 : 1;
      const startX = sign * (2.25 + Math.random() * 0.45);
      const startY = BOARD_COURTYARD_Y + anim.halfHeight + 2.15 + i * 0.32;
      const startZ = 3.05 + (Math.random() - 0.5) * 0.3;
      anim.mesh.position.set(startX, startY, startZ);
      anim.vel.set(
        -sign * (1.25 + Math.random() * 0.55),
        1.8 + Math.random() * 0.65,
        -(1.15 + Math.random() * 0.5)
      );
      anim.angVel.set(
        (9.5 + Math.random() * 5) * (Math.random() < 0.5 ? 1 : -1),
        (6 + Math.random() * 4.5) * sign,
        (9 + Math.random() * 5) * (Math.random() < 0.5 ? 1 : -1)
      );
      anim.mesh.quaternion.setFromEuler(
        new THREE2.Euler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2)
      );
      const faceQ = DIE_FACE_QUATS[vals[i]] ?? DIE_FACE_QUATS[1];
      const yawQ = new THREE2.Quaternion().setFromAxisAngle(
        new THREE2.Vector3(0, 1, 0),
        (Math.random() - 0.5) * 0.65
      );
      anim.targetQuat.copy(yawQ).multiply(faceQ);
      anim.settleStartQuat.copy(anim.mesh.quaternion);
      anim.shadow.position.set(startX, BOARD_COURTYARD_Y + 8e-3, startZ);
    });
  }
  syncProperties(properties, players, blockadedDistrict) {
    const playerMap = new Map(players.map((p) => [p.id, p]));
    for (const [tileIdx, slot] of this.buildingSlots.entries()) {
      const prop = properties.get(tileIdx);
      const tileDef = BOARD_TILES[tileIdx];
      const owner = prop?.ownerId ? playerMap.get(prop.ownerId) : null;
      if (owner) {
        slot.ownerMarker.visible = true;
        const m = slot.ownerMarker.material;
        m.color.set(owner.color);
        m.emissive.set(owner.color);
      } else {
        slot.ownerMarker.visible = false;
      }
      slot.blockadeRing.visible = Boolean(blockadedDistrict && tileDef.district === blockadedDistrict);
      const targetTier = prop?.tier ?? 0;
      if (slot.currentTier !== targetTier) {
        if (slot.mesh) {
          slot.anchor.remove(slot.mesh);
          slot.mesh = null;
        }
        slot.currentTier = targetTier;
        if (targetTier > 0) {
          const tpl = this.buildingTemplates.get(targetTier);
          if (tpl) {
            const bMesh = tpl.clone(true);
            const scale = targetTier === 1 ? 0.92 : targetTier === 2 ? 0.94 : 0.92;
            bMesh.scale.setScalar(scale);
            const distColor = tileDef.district ? DISTRICTS[tileDef.district].color : tileDef.color;
            const dCol = new THREE2.Color(distColor);
            bMesh.traverse((child) => {
              if (child instanceof THREE2.Mesh && child.material instanceof THREE2.MeshStandardMaterial) {
                if (child.material.name === "DistrictAccent") {
                  const mat = child.material.clone();
                  mat.color.copy(dCol);
                  if (targetTier === 3) {
                    mat.emissive.copy(dCol);
                    mat.emissiveIntensity = 0.6;
                  }
                  child.material = mat;
                }
              }
            });
            slot.anchor.add(bMesh);
            slot.mesh = bMesh;
            slot.popTimer = 1e-3;
          }
        }
      }
    }
  }
  setHighlightTile(tileIndex, color = "#C1FC32") {
    if (tileIndex === null) {
      this.tileHighlightMesh.visible = false;
      return;
    }
    const pos = getTileWorldPos(tileIndex);
    const isCorner = tileIndex % 6 === 0;
    this.tileHighlightMesh.position.set(pos.x, isCorner ? 0.28 : 0.24, pos.z);
    this.tileHighlightMesh.material.color.set(color);
    this.tileHighlightMesh.visible = true;
  }
  setCameraMode(mode, playerId) {
    this.camMode = mode;
    this.focusTileIndex = null;
    if (playerId) this.followPlayerId = playerId;
    if (mode !== "overview") {
      this.dragYawOffset *= 0.2;
      this.dragPitchOffset *= 0.2;
    }
    this.tileHighlightMesh.visible = false;
  }
  focusTile(tileIndex) {
    if (tileIndex < 0 || tileIndex >= BOARD_TILES.length) return;
    this.camMode = "focus_tile";
    this.focusTileIndex = tileIndex;
    this.setHighlightTile(tileIndex, "#C1FC32");
  }
  bindInput(canvas) {
    let downX = 0;
    let downY = 0;
    canvas.addEventListener("pointerdown", (e) => {
      this.isDragging = true;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      downX = e.clientX;
      downY = e.clientY;
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.isDragging) return;
      if (this.camMode === "focus_tile") {
        const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moveDist > 10) {
          this.setCameraMode("overview");
        }
        return;
      }
      if (this.camMode !== "overview") return;
      const dx = e.clientX - this.lastPointerX;
      const dy = e.clientY - this.lastPointerY;
      this.lastPointerX = e.clientX;
      this.lastPointerY = e.clientY;
      this.dragYawOffset = THREE2.MathUtils.clamp(this.dragYawOffset - dx * 4e-3, -0.55, 0.55);
      this.dragPitchOffset = THREE2.MathUtils.clamp(this.dragPitchOffset + dy * 3e-3, -0.18, 0.24);
    });
    window.addEventListener("pointerup", (e) => {
      if (!this.isDragging) return;
      this.isDragging = false;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist < 8 && this.onTileClick && this.camMode !== "title") {
        const rect = canvas.getBoundingClientRect();
        this.pointerNdc.x = (e.clientX - rect.left) / rect.width * 2 - 1;
        this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.pointerNdc, this.camera);
        const hits = this.raycaster.intersectObjects(this.tilePickMeshes, false);
        if (hits.length > 0 && typeof hits[0].object.userData.tileIndex === "number") {
          this.onTileClick(hits[0].object.userData.tileIndex);
        }
      }
    });
  }
  handleResize() {
    const w = Math.max(window.innerWidth, 1);
    const h = Math.max(window.innerHeight, 1);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }
  setSlowMovements(enabled) {
    this.slowMovements = enabled;
  }
  update(dt) {
    this.elapsed += dt;
    if (this.centerpieceMesh) {
      const crystal = this.centerpieceMesh.getObjectByName("CenterCrystal");
      if (crystal) {
        crystal.rotation.y += dt * 0.65;
        crystal.position.y = 0.85 + Math.sin(this.elapsed * 2.1) * 0.08;
      }
      if (this.centerOrbitRing) {
        this.centerOrbitRing.rotation.y -= dt * 0.9;
        this.centerOrbitRing.rotation.x = 0.45 + Math.sin(this.elapsed * 1.4) * 0.12;
      }
    }
    for (const slot of this.wildcardDisplays) {
      slot.floatingCard.position.y = slot.baseY + Math.sin(this.elapsed * 2.2 + slot.phase) * 0.07;
      slot.floatingCard.rotation.z = slot.baseRotZ + Math.sin(this.elapsed * 1.6 + slot.phase) * 0.04;
    }
    const hopDuration = this.slowMovements ? 0.52 : 0.24;
    for (const tv of this.tokens.values()) {
      if (tv.hopActive) {
        tv.hopT = Math.min(1, tv.hopT + dt / hopDuration);
        const t = tv.hopT;
        const smooth = t * t * (3 - 2 * t);
        tv.root.position.lerpVectors(tv.hopStart, tv.hopEnd, smooth);
        const arcY = Math.sin(t * Math.PI) * 1.15;
        tv.model.position.y = arcY;
        const stretch = 1 + Math.sin(t * Math.PI) * 0.18;
        const squash = 1 / Math.sqrt(stretch);
        tv.model.scale.set(1.08 * squash, 1.08 * stretch, 1.08 * squash);
        const shScale = Math.max(0.45, 1 - arcY * 0.35);
        tv.shadow.scale.setScalar(shScale);
        if (tv.hopT >= 1) {
          tv.hopActive = false;
          tv.model.position.y = 0;
          tv.model.scale.setScalar(1.08);
          tv.shadow.scale.setScalar(1);
        }
      } else {
        tv.model.position.y = Math.sin(this.elapsed * 2.4 + tv.idlePhase) * 0.035;
      }
    }
    for (const slot of this.buildingSlots.values()) {
      if (slot.popTimer > 0 && slot.mesh) {
        slot.popTimer += dt * 3.4;
        if (slot.popTimer >= 1) {
          slot.popTimer = 0;
          slot.mesh.scale.setScalar(0.92);
        } else {
          const p = slot.popTimer;
          const elastic = p < 0.7 ? p / 0.7 * 1.12 : 1.12 - (p - 0.7) / 0.3 * 0.2;
          slot.mesh.scale.set(0.92 * elastic, 0.92 * elastic, 0.92 * elastic);
        }
      }
      if (slot.blockadeRing.visible) {
        const pulse = 0.55 + Math.sin(this.elapsed * 6) * 0.35;
        slot.blockadeRing.material.opacity = pulse;
      }
    }
    let anyDiceActive = false;
    for (const anim of this.diceAnims) {
      if (!anim.active) continue;
      anyDiceActive = true;
      anim.t = Math.min(1, anim.t + dt / anim.duration);
      const t = anim.t;
      anim.vel.y -= 28 * dt;
      anim.mesh.position.addScaledVector(anim.vel, dt);
      if (anim.mesh.position.x < -3.4) {
        anim.mesh.position.x = -3.4;
        anim.vel.x = Math.abs(anim.vel.x) * 0.55;
      } else if (anim.mesh.position.x > 3.4) {
        anim.mesh.position.x = 3.4;
        anim.vel.x = -Math.abs(anim.vel.x) * 0.55;
      }
      if (anim.mesh.position.z < 1.55) {
        anim.mesh.position.z = 1.55;
        anim.vel.z = Math.abs(anim.vel.z) * 0.55;
      } else if (anim.mesh.position.z > 3.45) {
        anim.mesh.position.z = 3.45;
        anim.vel.z = -Math.abs(anim.vel.z) * 0.55;
      }
      if (t < 0.68) {
        const speed = anim.angVel.length();
        if (speed > 1e-3) {
          this.tmpAxis.copy(anim.angVel).divideScalar(speed);
          this.tmpQuat.setFromAxisAngle(this.tmpAxis, speed * dt);
          anim.mesh.quaternion.premultiply(this.tmpQuat).normalize();
        }
      } else {
        if (!anim.settling) {
          anim.settling = true;
          anim.settleStartQuat.copy(anim.mesh.quaternion);
        }
        const settleU = Math.min(1, (t - 0.68) / 0.32);
        const eased = 1 - Math.pow(1 - settleU, 3);
        anim.mesh.quaternion.slerpQuaternions(anim.settleStartQuat, anim.targetQuat, eased);
      }
      this.tmpMat4.makeRotationFromQuaternion(anim.mesh.quaternion);
      const e = this.tmpMat4.elements;
      const minExtentY = (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9])) * anim.halfHeight;
      const floorY = BOARD_COURTYARD_Y + minExtentY;
      if (anim.mesh.position.y <= floorY) {
        anim.mesh.position.y = floorY;
        if (anim.vel.y < -0.55 && t < 0.85) {
          anim.vel.y = -anim.vel.y * 0.44;
          anim.vel.x *= 0.62;
          anim.vel.z *= 0.62;
          anim.angVel.multiplyScalar(0.58);
        } else {
          anim.vel.y = 0;
          anim.vel.x *= Math.exp(-dt * 9);
          anim.vel.z *= Math.exp(-dt * 9);
        }
      }
      const heightAboveFloor = Math.max(0, anim.mesh.position.y - floorY);
      const shScale = Math.max(0.45, 1 - heightAboveFloor * 0.22);
      anim.shadow.position.set(anim.mesh.position.x, BOARD_COURTYARD_Y + 8e-3, anim.mesh.position.z);
      anim.shadow.scale.setScalar(shScale);
      if (t >= 1) {
        anim.active = false;
        anim.mesh.quaternion.copy(anim.targetQuat);
        anim.mesh.position.y = BOARD_COURTYARD_Y + anim.halfHeight;
        anim.shadow.position.set(anim.mesh.position.x, BOARD_COURTYARD_Y + 8e-3, anim.mesh.position.z);
        anim.shadow.scale.setScalar(1);
      }
    }
    if (anyDiceActive && this.diceAnims.length === 2) {
      const a = this.diceAnims[0];
      const b = this.diceAnims[1];
      const dx = b.mesh.position.x - a.mesh.position.x;
      const dz = b.mesh.position.z - a.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      const minSep = (a.halfHeight + b.halfHeight) * 1.45;
      if (dist > 1e-4 && dist < minSep) {
        const push = (minSep - dist) * 0.5;
        const nx = dx / dist;
        const nz = dz / dist;
        a.mesh.position.x -= nx * push;
        a.mesh.position.z -= nz * push;
        b.mesh.position.x += nx * push;
        b.mesh.position.z += nz * push;
        a.shadow.position.x = a.mesh.position.x;
        a.shadow.position.z = a.mesh.position.z;
        b.shadow.position.x = b.mesh.position.x;
        b.shadow.position.z = b.mesh.position.z;
      }
    }
    this.updateCamera(dt);
  }
  updateCamera(dt) {
    const aspect = this.camera.aspect;
    const portraitPull = aspect < 1 ? Math.min(1.55, 1 / Math.max(aspect, 0.45) * 0.72) : 1;
    if (this.camMode === "title") {
      const ang = this.elapsed * 0.18;
      const radius = 16.5 * portraitPull;
      this.camTargetPos.set(Math.sin(ang) * radius, 14.5 * portraitPull, Math.cos(ang) * radius);
      this.camTargetLook.set(0, 0.3, 0);
    } else if (this.camMode === "focus_tile" && this.focusTileIndex !== null) {
      const p = getTileWorldPos(this.focusTileIndex);
      const distScale = aspect < 1 ? 1.2 : 1;
      this.camTargetPos.set(p.x * 0.88, 6.2 * distScale, p.z * 0.88 + 5.2 * distScale);
      this.camTargetLook.set(p.x, 0.35, p.z);
    } else if (this.camMode === "follow" && this.followPlayerId) {
      const tv = this.tokens.get(this.followPlayerId);
      if (tv) {
        const p = tv.root.position;
        const distScale = aspect < 1 ? 1.25 : 1;
        this.camTargetPos.set(p.x * 0.85, 7.6 * distScale, p.z * 0.85 + 6.4 * distScale);
        this.camTargetLook.set(p.x, 0.55, p.z);
      }
    } else {
      const baseR = 13.8 * portraitPull;
      const baseY = 17.6 * portraitPull + this.dragPitchOffset * 10;
      this.camTargetPos.set(
        Math.sin(this.dragYawOffset) * baseR,
        THREE2.MathUtils.clamp(baseY, 12, 28),
        Math.cos(this.dragYawOffset) * baseR
      );
      this.camTargetLook.set(0, 0.1, 0.35);
    }
    const speed = this.camMode === "focus_tile" ? 6.8 : this.camMode === "follow" ? 6.2 : 4.2;
    const lerpRate = 1 - Math.exp(-dt * speed);
    this.camera.position.lerp(this.camTargetPos, lerpRate);
    this.camCurrentLook.lerp(this.camTargetLook, lerpRate);
    this.camera.lookAt(this.camCurrentLook);
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
};

// ../home/sandbox/node_modules/eventemitter3/index.mjs
var import_index = __toESM(require_eventemitter3(), 1);

// src/gameEngine.ts
var STARTING_CASH = 1500;
var PAYDAY_BASE = 400;
var MAX_ROUNDS = 20;
var GameEngine = class extends import_index.default {
  screen = "title";
  players = [];
  properties = /* @__PURE__ */ new Map();
  activePlayerIndex = 0;
  round = 1;
  maxRounds = 20;
  roundPreset = "basic";
  botDifficulty = "normal";
  currentConfig = {
    mode: "bots",
    botCount: 1,
    localPlayerCount: 2,
    playerAvatar: "crown",
    playerColor: "#C1FC32",
    maxRounds: 20,
    roundPreset: "basic",
    botDifficulty: "normal"
  };
  slowMovements = false;
  phase = "await_roll";
  lastDice = [1, 1];
  activeEvent = null;
  wildcardReveal = null;
  modal = null;
  logs = [];
  botStatusBanner = null;
  winner = null;
  paused = false;
  logSeq = 1;
  phaseTimer = 0;
  pendingSteps = 0;
  stepCooldown = 0;
  botSecretTimer = 0;
  pendingBotAction = null;
  constructor() {
    super();
    this.initEmptyBoard();
  }
  initEmptyBoard() {
    this.properties.clear();
    for (const t of BOARD_TILES) {
      if (t.kind === "property") {
        this.properties.set(t.index, {
          tileIndex: t.index,
          ownerId: null,
          tier: 0,
          coInvestors: []
        });
      }
    }
  }
  startNewGame(config) {
    this.initEmptyBoard();
    const mode = config.mode === "local" ? "local" : "bots";
    const localPlayerCount = config.localPlayerCount === 3 || config.localPlayerCount === 4 ? config.localPlayerCount : 2;
    this.currentConfig = { ...config, mode, localPlayerCount };
    this.round = 1;
    this.maxRounds = config.maxRounds ?? 20;
    this.roundPreset = config.roundPreset ?? "basic";
    this.botDifficulty = config.botDifficulty ?? (this.maxRounds === 60 ? "medium" : "normal");
    this.activePlayerIndex = 0;
    this.phase = "await_roll";
    this.activeEvent = null;
    this.wildcardReveal = null;
    this.modal = null;
    this.botStatusBanner = null;
    this.winner = null;
    this.paused = false;
    this.logs = [];
    this.pendingSteps = 0;
    this.pendingBotAction = null;
    const remainingAvatars = AVATAR_OPTIONS.map((a) => a.id).filter((id) => id !== config.playerAvatar);
    const remainingColors = ACCENT_COLORS.map((c) => c.hex).filter((hex) => hex !== config.playerColor);
    if (mode === "local") {
      const locals = [
        {
          id: "player_1",
          name: "P1",
          isHuman: true,
          avatar: config.playerAvatar,
          color: config.playerColor,
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0
        }
      ];
      for (let i = 1; i < localPlayerCount; i++) {
        locals.push({
          id: `player_${i + 1}`,
          name: `P${i + 1}`,
          isHuman: true,
          avatar: remainingAvatars[(i - 1) % remainingAvatars.length],
          color: remainingColors[(i - 1) % remainingColors.length],
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0
        });
      }
      this.players = locals;
    } else {
      const human = {
        id: "human",
        name: "YOU",
        isHuman: true,
        avatar: config.playerAvatar,
        color: config.playerColor,
        cash: STARTING_CASH,
        tileIndex: 0,
        bankrupt: false,
        perks: [],
        lapsCompleted: 0
      };
      const bots = [];
      for (let i = 0; i < config.botCount; i++) {
        const roster = BOT_ROSTER[i];
        bots.push({
          id: `bot_${i + 1}`,
          name: roster.name,
          isHuman: false,
          avatar: remainingAvatars[i % remainingAvatars.length],
          color: remainingColors[i % remainingColors.length],
          personality: roster.personality,
          cash: STARTING_CASH,
          tileIndex: 0,
          bankrupt: false,
          perks: [],
          lapsCompleted: 0
        });
      }
      this.players = [human, ...bots];
    }
    this.screen = "playing";
    if (mode === "local") {
      this.addLog(`Local Match started! ${this.players.length}-Player Pass & Play (${this.maxRounds} Rounds).`, "#C1FC32");
    } else {
      const modeTag = this.botDifficulty === "medium" ? `${this.maxRounds} Rounds \xB7 Medium Bots` : `${this.maxRounds} Rounds`;
      this.addLog(`Match started! ${config.botCount === 1 ? "1v1 Duel" : `${this.players.length}-Player Tycoon Cup`} (${modeTag}).`, "#C1FC32");
    }
    this.emit("propertiesChanged");
    this.emit("cameraMode", "overview");
    this.emit("highlightTile", null);
    this.emit("stateChanged");
  }
  exportSaveState() {
    if (this.screen !== "playing" || this.players.length === 0) return null;
    const isHumanDecision = this.phase === "decision" && Boolean(this.activePlayer?.isHuman);
    return {
      schemaVersion: 1,
      savedAt: Date.now(),
      config: { ...this.currentConfig },
      players: this.players.map((p) => ({ ...p, perks: [...p.perks] })),
      properties: Array.from(this.properties.values()).map((pr) => ({
        ...pr,
        coInvestors: [...pr.coInvestors]
      })),
      activePlayerIndex: this.activePlayerIndex,
      round: this.round,
      maxRounds: this.maxRounds,
      roundPreset: this.roundPreset,
      botDifficulty: this.botDifficulty,
      lastDice: [this.lastDice[0], this.lastDice[1]],
      activeEvent: this.activeEvent ? { ...this.activeEvent } : null,
      phase: isHumanDecision ? "decision" : "await_roll",
      modal: isHumanDecision && this.modal ? structuredClone(this.modal) : null,
      wildcardReveal: isHumanDecision && this.wildcardReveal ? { ...this.wildcardReveal } : null
    };
  }
  restoreSavedGame(saved) {
    if (!saved || saved.schemaVersion !== 1 || !Array.isArray(saved.players) || saved.players.length < 2) {
      return false;
    }
    this.initEmptyBoard();
    const validMaxRounds = saved.maxRounds === 60 ? 60 : saved.maxRounds === 40 ? 40 : 20;
    const validPreset = saved.roundPreset === "pro" || saved.roundPreset === "businessman" ? saved.roundPreset : "basic";
    const validDiff = saved.botDifficulty === "medium" ? "medium" : validMaxRounds === 60 ? "medium" : "normal";
    this.maxRounds = validMaxRounds;
    this.roundPreset = validPreset;
    this.botDifficulty = validDiff;
    this.round = Number.isFinite(saved.round) ? Math.max(1, Math.min(validMaxRounds, Math.floor(saved.round))) : 1;
    const validPerkIds = new Set(PERKS.map((pk) => pk.id));
    this.players = saved.players.map((p) => ({
      id: String(p.id),
      name: String(p.name),
      isHuman: Boolean(p.isHuman),
      avatar: AVATAR_OPTIONS.some((a) => a.id === p.avatar) ? p.avatar : "crown",
      color: typeof p.color === "string" ? p.color : "#C1FC32",
      personality: p.personality,
      cash: Number.isFinite(p.cash) ? Math.round(p.cash) : STARTING_CASH,
      tileIndex: Number.isFinite(p.tileIndex) ? (Math.floor(p.tileIndex) % BOARD_TILES.length + BOARD_TILES.length) % BOARD_TILES.length : 0,
      bankrupt: Boolean(p.bankrupt),
      perks: Array.isArray(p.perks) ? p.perks.filter((pk) => validPerkIds.has(pk)) : [],
      lapsCompleted: Number.isFinite(p.lapsCompleted) ? Math.max(0, Math.floor(p.lapsCompleted)) : 0
    }));
    const validPlayerIds = new Set(this.players.map((p) => p.id));
    if (Array.isArray(saved.properties)) {
      for (const pr of saved.properties) {
        const slot = this.properties.get(pr.tileIndex);
        if (!slot) continue;
        slot.ownerId = typeof pr.ownerId === "string" && validPlayerIds.has(pr.ownerId) ? pr.ownerId : null;
        slot.tier = pr.tier === 1 || pr.tier === 2 || pr.tier === 3 ? pr.tier : 0;
        slot.coInvestors = Array.isArray(pr.coInvestors) ? pr.coInvestors.filter((id) => typeof id === "string" && validPlayerIds.has(id)) : [];
      }
    }
    const activeIdx = Number.isFinite(saved.activePlayerIndex) ? Math.max(0, Math.min(this.players.length - 1, Math.floor(saved.activePlayerIndex))) : 0;
    this.activePlayerIndex = activeIdx;
    const inferredMode = saved.config?.mode === "local" || this.players.every((p) => p.isHuman) ? "local" : "bots";
    const inferredLocalCount = Math.max(2, Math.min(4, this.players.length));
    this.currentConfig = {
      mode: inferredMode,
      botCount: Math.max(1, Math.min(3, this.players.length - 1)),
      localPlayerCount: saved.config?.localPlayerCount ?? inferredLocalCount,
      playerAvatar: this.players[0]?.avatar ?? "crown",
      playerColor: this.players[0]?.color ?? "#C1FC32",
      maxRounds: validMaxRounds,
      roundPreset: validPreset,
      botDifficulty: validDiff
    };
    this.lastDice = Array.isArray(saved.lastDice) && saved.lastDice.length === 2 ? [
      Math.max(1, Math.min(6, Number(saved.lastDice[0]) || 1)),
      Math.max(1, Math.min(6, Number(saved.lastDice[1]) || 1))
    ] : [1, 1];
    const validEvents = ["market_crash", "tax_audit", "blockade_riot", "neon_boom"];
    this.activeEvent = saved.activeEvent && validEvents.includes(saved.activeEvent.id) && typeof saved.activeEvent.name === "string" && Number.isFinite(saved.activeEvent.turnsLeft) && saved.activeEvent.turnsLeft > 0 ? {
      ...saved.activeEvent,
      turnsLeft: Math.max(1, Math.min(5, Math.floor(saved.activeEvent.turnsLeft)))
    } : null;
    this.winner = null;
    this.paused = false;
    this.botStatusBanner = null;
    this.pendingSteps = 0;
    this.pendingBotAction = null;
    this.logs = [];
    const active = this.activePlayer;
    if (saved.phase === "decision" && active?.isHuman && (saved.modal || saved.wildcardReveal)) {
      this.phase = "decision";
      this.modal = saved.modal ? structuredClone(saved.modal) : null;
      this.wildcardReveal = saved.wildcardReveal ? { ...saved.wildcardReveal } : null;
      this.phaseTimer = 0;
    } else {
      this.phase = "await_roll";
      this.modal = null;
      this.wildcardReveal = null;
      this.phaseTimer = active?.isHuman ? 0 : 0.7;
    }
    this.screen = "playing";
    this.addLog(`Resumed match at Round ${this.round}/${this.maxRounds}!`, "#C1FC32");
    this.emit("propertiesChanged");
    this.emit("cameraMode", "overview");
    this.emit("highlightTile", null);
    this.emit("stateChanged");
    return true;
  }
  returnToTitle() {
    this.screen = "title";
    this.paused = false;
    this.modal = null;
    this.wildcardReveal = null;
    this.botStatusBanner = null;
    this.emit("cameraMode", "title");
    this.emit("highlightTile", null);
    this.emit("stateChanged");
  }
  get activePlayer() {
    return this.players[this.activePlayerIndex] ?? this.players[0];
  }
  get isLocalMultiplayer() {
    return this.currentConfig.mode === "local" || this.players.length >= 2 && this.players.every((p) => p.isHuman);
  }
  get humanPlayer() {
    const active = this.activePlayer;
    if (active?.isHuman) return active;
    return this.players.find((p) => p.isHuman);
  }
  getOwnedProperties(playerId) {
    const out = [];
    for (const p of this.properties.values()) {
      if (p.ownerId === playerId) out.push(p);
    }
    return out;
  }
  getOwnedDistricts(playerId) {
    const owned = [];
    for (const d of Object.values(DISTRICTS)) {
      const allOwned = d.propertyIndices.every((idx) => this.properties.get(idx)?.ownerId === playerId);
      if (allOwned) owned.push(d.id);
    }
    return owned;
  }
  getNetWorth(player) {
    let total = player.cash;
    for (const prop of this.properties.values()) {
      const def = BOARD_TILES[prop.tileIndex];
      if (prop.ownerId === player.id) {
        const base = def.price ?? 0;
        const upg = (def.upgradeCost ?? 0) * prop.tier;
        total += base + upg;
      }
      if (prop.coInvestors.includes(player.id)) {
        total += Math.round(((def.price ?? 0) + (def.upgradeCost ?? 0) * 3) * 0.4);
      }
    }
    return Math.round(total);
  }
  getEffectivePrice(tileIndex) {
    const def = BOARD_TILES[tileIndex];
    let price = def.price ?? 200;
    if (this.activeEvent?.id === "market_crash") {
      price = Math.round(price * 0.7);
    }
    return price;
  }
  getEffectiveUpgradeCost(tileIndex, player) {
    const def = BOARD_TILES[tileIndex];
    let cost = def.upgradeCost ?? 150;
    if (player.perks.includes("renovation_coupon")) {
      cost = Math.round(cost * 0.75);
    }
    return cost;
  }
  getEffectiveRent(tileIndex) {
    const def = BOARD_TILES[tileIndex];
    const prop = this.properties.get(tileIndex);
    if (!def.baseRent || !prop || !prop.ownerId) return 0;
    if (this.activeEvent?.id === "blockade_riot" && this.activeEvent.targetDistrict === def.district) {
      return 0;
    }
    let rent = def.baseRent * TIER_RENT_MULT[prop.tier];
    if (def.district && this.getOwnedDistricts(prop.ownerId).includes(def.district)) {
      rent *= 1.25;
    }
    if (this.activeEvent?.id === "market_crash") {
      rent *= 0.7;
    } else if (this.activeEvent?.id === "neon_boom" && this.activeEvent.targetDistrict === def.district) {
      rent *= 1.4;
    }
    return Math.round(rent);
  }
  addLog(text, accent = "#FFFFFF") {
    this.logs.unshift({ id: this.logSeq++, text, accent });
    while (this.logs.length > 3) this.logs.pop();
    this.emit("toast", text, accent);
  }
  rollDice() {
    if (this.screen !== "playing" || this.phase !== "await_roll") return;
    const p = this.activePlayer;
    if (!p || p.bankrupt) return;
    this.modal = null;
    const d1 = 1 + Math.floor(Math.random() * 6);
    const d2 = 1 + Math.floor(Math.random() * 6);
    this.lastDice = [d1, d2];
    this.pendingSteps = d1 + d2;
    this.phase = "rolling";
    this.phaseTimer = 0.9;
    this.emit("sfx", "dice");
    this.emit("diceRolled", d1, d2);
    this.emit("cameraMode", "overview");
    this.addLog(`${p.name} rolled ${d1} + ${d2} = ${d1 + d2}!`, p.color);
    this.emit("stateChanged");
  }
  update(dt) {
    if (this.paused || this.screen !== "playing") return;
    if (this.phase === "rolling") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.phase = "moving";
        this.stepCooldown = 0.06;
        this.emit("cameraMode", "follow", this.activePlayer.id);
        this.emit("stateChanged");
      }
      return;
    }
    if (this.phase === "moving") {
      this.stepCooldown -= dt;
      if (this.stepCooldown <= 0) {
        if (this.pendingSteps > 0) {
          this.stepOneTile();
          this.pendingSteps--;
          this.stepCooldown = this.slowMovements ? 0.58 : 0.28;
        } else {
          this.onLandedOnTile();
        }
      }
      return;
    }
    if (this.phase === "bot_thinking") {
      this.botSecretTimer -= dt;
      if (this.botSecretTimer <= 0) {
        const fn = this.pendingBotAction;
        this.pendingBotAction = null;
        this.botStatusBanner = null;
        if (fn) fn();
      }
      return;
    }
    if (this.phase === "event_banner") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.modal = null;
        this.wildcardReveal = null;
        this.advanceTurn();
      }
      return;
    }
    if (this.phase === "await_roll" && !this.activePlayer.isHuman) {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.rollDice();
      }
    }
  }
  stepOneTile() {
    const p = this.activePlayer;
    const prevTile = p.tileIndex;
    p.tileIndex = (p.tileIndex + 1) % BOARD_TILES.length;
    this.emit("sfx", "hop");
    this.emit("tokenHop", p.id, p.tileIndex, this.activePlayerIndex, this.players.length);
    if (p.tileIndex === 0 && prevTile !== 0) {
      p.lapsCompleted++;
      const ownedDistricts = this.getOwnedDistricts(p.id).length;
      const ratePerDistrict = p.perks.includes("district_magnate") ? 0.075 : 0.05;
      const districtBonus = Math.round(this.getNetWorth(p) * ownedDistricts * ratePerDistrict);
      const totalPay = PAYDAY_BASE + districtBonus;
      p.cash += totalPay;
      this.emit("sfx", "cash");
      if (ownedDistricts > 0) {
        this.addLog(`${p.name} passed Payday! +$${PAYDAY_BASE} + $${districtBonus} (${ownedDistricts}x District Bonus)!`, "#C1FC32");
      } else {
        this.addLog(`${p.name} passed Payday Plaza! +$${PAYDAY_BASE}`, "#C1FC32");
      }
    }
    if (this.pendingSteps > 1) {
      const prop = this.properties.get(p.tileIndex);
      if (prop && prop.ownerId && prop.ownerId !== p.id && prop.tier > 0) {
        const owner = this.players.find((o) => o.id === prop.ownerId && !o.bankrupt);
        if (owner && owner.perks.includes("pass_by_toll")) {
          const toll = Math.max(8, Math.round(this.getNetWorth(p) * 3e-3));
          p.cash -= toll;
          owner.cash += toll;
          this.addLog(`Pass-By Toll (0.3%): ${p.name} paid $${toll} to ${owner.name}`, "#7E50B5");
        }
      }
    }
    this.emit("stateChanged");
  }
  onLandedOnTile() {
    const p = this.activePlayer;
    const tile = BOARD_TILES[p.tileIndex];
    this.triggerLandingTithe(p, tile.index);
    if (tile.kind === "start") {
      p.cash += 150;
      this.emit("sfx", "cash");
      this.addLog(`${p.name} landed directly on Payday Plaza! Extra +$150!`, "#C1FC32");
      this.finishActionBrief();
      return;
    }
    if (tile.kind === "lounge") {
      p.cash += 150;
      this.emit("sfx", "cash");
      this.addLog(`${p.name} chilled at Sketch Lounge! +$150 Street Grant.`, "#FFFFFF");
      this.finishActionBrief();
      return;
    }
    if (tile.kind === "market") {
      const bonus = 200;
      p.cash += bonus;
      this.emit("sfx", "cash");
      this.addLog(`${p.name} hit Market Hub! +$${bonus} Dividend.`, "#C1FC32");
      this.finishActionBrief();
      return;
    }
    if (tile.kind === "tax") {
      const rate = p.perks.includes("audit_shield") ? 0.04 : 0.08;
      const fee = Math.max(40, Math.round(Math.max(0, p.cash) * rate));
      p.cash -= fee;
      this.emit("sfx", "event");
      this.addLog(`Tax Audit! ${p.name} paid $${fee} (${Math.round(rate * 100)}%).`, "#FF5E9C");
      this.checkBankruptcy(p);
      this.finishActionBrief();
      return;
    }
    if (tile.kind === "event") {
      this.triggerWildcardEvent(p);
      return;
    }
    if (tile.kind === "perk") {
      this.triggerPerkLab(p);
      return;
    }
    const prop = this.properties.get(tile.index);
    if (!prop.ownerId) {
      if (p.isHuman) {
        this.phase = "decision";
        this.modal = { type: "buy_property", tileIndex: tile.index };
        this.emit("stateChanged");
      } else {
        this.scheduleBotSecretDecision(`${p.name} is evaluating ${tile.name}...`, () => {
          this.botDecideUnowned(p, tile.index);
        });
      }
      return;
    }
    if (prop.ownerId === p.id) {
      if (prop.tier < 3) {
        if (p.isHuman) {
          this.phase = "decision";
          this.modal = { type: "land_owned", tileIndex: tile.index };
          this.emit("stateChanged");
        } else {
          this.scheduleBotSecretDecision(`${p.name} is inspecting blueprints...`, () => {
            this.botDecideUpgrade(p, tile.index);
          });
        }
      } else {
        this.addLog(`${p.name} visited their maxed Skyscraper at ${tile.name}.`, p.color);
        this.finishActionBrief();
      }
      return;
    }
    const rent = this.getEffectiveRent(tile.index);
    const buyoutCost = Math.round((this.getEffectivePrice(tile.index) + (tile.upgradeCost ?? 0) * prop.tier) * 1.55);
    const canCoInvest = prop.tier === 3 && !prop.coInvestors.includes(p.id);
    const coInvestCost = Math.round(((tile.price ?? 200) + (tile.upgradeCost ?? 150) * 3) * 0.4);
    if (p.isHuman) {
      this.phase = "decision";
      this.modal = {
        type: "opponent_property",
        tileIndex: tile.index,
        rentDue: rent,
        buyoutCost,
        coInvestCost,
        canCoInvest
      };
      this.emit("stateChanged");
    } else {
      this.scheduleBotSecretDecision(`${p.name} landed on rival turf \u2014 making secret move...`, () => {
        this.botDecideOpponentTile(p, tile.index, rent, buyoutCost, canCoInvest, coInvestCost);
      });
    }
  }
  triggerLandingTithe(mover, landedIndex) {
    const adjacent = [
      landedIndex,
      (landedIndex + 1) % BOARD_TILES.length,
      (landedIndex + BOARD_TILES.length - 1) % BOARD_TILES.length
    ];
    const paidOwners = /* @__PURE__ */ new Set();
    for (const idx of adjacent) {
      const prop = this.properties.get(idx);
      if (!prop || !prop.ownerId || prop.ownerId === mover.id || paidOwners.has(prop.ownerId)) continue;
      const owner = this.players.find((o) => o.id === prop.ownerId && !o.bankrupt);
      if (owner && owner.perks.includes("landing_tithe")) {
        paidOwners.add(owner.id);
        const tithe = Math.max(12, Math.round(this.getNetWorth(owner) * 5e-3));
        owner.cash += tithe;
        this.addLog(`Landing Tithe (+0.5%): ${owner.name} earned +$${tithe}!`, "#C1FC32");
      }
    }
  }
  triggerPerkLab(p) {
    const unownedPerks = PERKS.filter((pk) => !p.perks.includes(pk.id));
    const pool = unownedPerks.length > 0 ? unownedPerks : PERKS;
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
    if (p.isHuman) {
      this.phase = "decision";
      this.modal = { type: "perk_pick", perkChoices: shuffled };
      this.emit("sfx", "upgrade");
      this.emit("stateChanged");
    } else {
      this.scheduleBotSecretDecision(`${p.name} is picking a secret Perk...`, () => {
        const priority = [
          "district_magnate",
          "renovation_coupon",
          "landing_tithe",
          "pass_by_toll",
          "co_invest_boost",
          "audit_shield"
        ];
        const chosen = this.botDifficulty === "medium" ? [...shuffled].sort((a, b) => priority.indexOf(a.id) - priority.indexOf(b.id))[0] : shuffled[0];
        if (chosen && !p.perks.includes(chosen.id)) {
          p.perks.push(chosen.id);
        } else {
          p.cash += 180;
        }
        this.emit("sfx", "upgrade");
        this.addLog(`${p.name} equipped Perk: ${chosen.name}!`, "#7E50B5");
        this.finishActionBrief();
      });
    }
  }
  triggerWildcardEvent(triggerPlayer) {
    const events = ["market_crash", "tax_audit", "blockade_riot", "neon_boom"];
    const pick = events[Math.floor(Math.random() * events.length)];
    const districtIds = Object.keys(DISTRICTS);
    const randDist = districtIds[Math.floor(Math.random() * districtIds.length)];
    const distName = DISTRICTS[randDist].name;
    this.emit("sfx", "event");
    let accent = "#7E50B5";
    let targetDistrictName;
    if (pick === "market_crash") {
      accent = "#FF5E9C";
      this.activeEvent = {
        id: "market_crash",
        name: "MARKET CRASH",
        description: "Property prices & rents drop -30% for 3 rounds! Great time to scoop up streets.",
        turnsLeft: 3
      };
      this.addLog(`WILDCARD: Market Crash! Prices & rents -30% for 3 rounds.`, "#FF5E9C");
    } else if (pick === "tax_audit") {
      accent = "#FF5E9C";
      for (const pl of this.players) {
        if (pl.bankrupt) continue;
        const rate = pl.perks.includes("audit_shield") ? 0.03 : 0.06;
        const tax = Math.max(30, Math.round(Math.max(0, pl.cash) * rate));
        pl.cash -= tax;
        this.checkBankruptcy(pl);
      }
      this.activeEvent = {
        id: "tax_audit",
        name: "CITYWIDE TAX AUDIT",
        description: "All tycoons paid a 6% cash audit fee (3% with Audit Shield)!",
        turnsLeft: 1
      };
      this.addLog(`WILDCARD: Citywide Tax Audit hit all players!`, "#FF5E9C");
    } else if (pick === "blockade_riot") {
      accent = "#7E50B5";
      targetDistrictName = distName;
      this.activeEvent = {
        id: "blockade_riot",
        name: "BLOCKADE RIOT",
        description: `${distName} is blockaded for 3 rounds! All tolls in ${distName} are waived.`,
        turnsLeft: 3,
        targetDistrict: randDist
      };
      this.addLog(`WILDCARD: Blockade Riot froze tolls in ${distName}!`, "#7E50B5");
    } else {
      accent = "#C1FC32";
      targetDistrictName = distName;
      this.activeEvent = {
        id: "neon_boom",
        name: "NEON DISTRICT BOOM",
        description: `${distName} surges +40% rent for 3 rounds!`,
        turnsLeft: 3,
        targetDistrict: randDist
      };
      this.addLog(`WILDCARD: Neon Boom boosted ${distName} rents +40%!`, "#C1FC32");
    }
    this.wildcardReveal = {
      id: pick,
      title: this.activeEvent.name,
      description: this.activeEvent.description,
      tag: triggerPlayer.isHuman ? "WILDCARD DROP" : `DRAWN BY ${triggerPlayer.name}`,
      accent,
      triggeredBy: triggerPlayer.name,
      isHuman: triggerPlayer.isHuman,
      turnsLeft: this.activeEvent.turnsLeft,
      targetDistrictName
    };
    this.emit("propertiesChanged");
    if (triggerPlayer.isHuman) {
      this.phase = "decision";
      this.modal = null;
      this.emit("stateChanged");
    } else {
      this.phase = "event_banner";
      this.phaseTimer = 2.6;
      this.emit("stateChanged");
    }
  }
  dismissWildcardReveal() {
    if (!this.wildcardReveal) return;
    this.wildcardReveal = null;
    this.modal = null;
    if (this.phase === "decision" || this.phase === "event_banner") {
      this.advanceTurn();
    } else {
      this.emit("stateChanged");
    }
  }
  // --- Human Decision Handlers ---
  humanBuyProperty(tileIndex) {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== "decision") return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    const price = this.getEffectivePrice(tileIndex);
    if (!prop || prop.ownerId || p.cash < price) return;
    p.cash -= price;
    prop.ownerId = p.id;
    prop.tier = 1;
    this.emit("sfx", "buy");
    this.addLog(`${p.name} bought ${def.name} for $${price} (Street Kiosk built)!`, p.color);
    this.checkDistrictCompleteToast(p, def.district);
    this.modal = null;
    this.emit("propertiesChanged");
    this.advanceTurn();
  }
  humanUpgradeProperty(tileIndex, closeModal = true) {
    const p = this.humanPlayer;
    if (!p || p.bankrupt) return false;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || prop.ownerId !== p.id || prop.tier >= 3) return false;
    const cost = this.getEffectiveUpgradeCost(tileIndex, p);
    if (p.cash < cost) return false;
    p.cash -= cost;
    prop.tier = prop.tier + 1;
    this.emit("sfx", "upgrade");
    this.addLog(`${p.name} renovated ${def.name} -> ${TIER_NAMES[prop.tier]}!`, p.color);
    if (prop.tier === 3) {
      this.addLog(`${def.name} reached MAX TOWER! Co-Investment unlocked!`, "#7E50B5");
    }
    this.emit("propertiesChanged");
    if (closeModal && this.phase === "decision") {
      this.modal = null;
      this.advanceTurn();
    } else {
      this.emit("stateChanged");
    }
    return true;
  }
  humanPayRent(tileIndex) {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== "decision") return;
    this.executeRentPayment(p, tileIndex);
    this.modal = null;
    this.advanceTurn();
  }
  humanAttemptBuyout(tileIndex) {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== "decision") return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId || prop.ownerId === p.id) return;
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (!owner) return;
    const buyoutCost = Math.round((this.getEffectivePrice(tileIndex) + (def.upgradeCost ?? 0) * prop.tier) * 1.55);
    if (p.cash < buyoutCost) return;
    if (owner.isHuman) {
      this.modal = {
        type: "buyout_offer",
        tileIndex,
        buyoutCost,
        rentDue: this.getEffectiveRent(tileIndex),
        offerFromPlayerId: p.id
      };
      this.emit("sfx", "click");
      this.emit("stateChanged");
      return;
    }
    this.modal = null;
    this.scheduleBotSecretDecision(`${owner.name} is secretly reviewing ${p.name}'s $${buyoutCost} buyout...`, () => {
      const ownsDistrict = Boolean(def.district && this.getOwnedDistricts(owner.id).includes(def.district));
      const acceptChance = this.botDifficulty === "medium" ? ownsDistrict ? 0.12 : owner.cash < 320 ? 0.85 : 0.32 : owner.personality === "cautious" || owner.cash < 500 ? 1 : 0.62;
      const botAccepts = Math.random() < acceptChance;
      if (botAccepts) {
        p.cash -= buyoutCost;
        owner.cash += buyoutCost;
        prop.ownerId = p.id;
        this.emit("sfx", "buy");
        this.addLog(`BUYOUT ACCEPTED! ${owner.name} sold ${def.name} to ${p.name} for $${buyoutCost}!`, "#C1FC32");
        this.checkDistrictCompleteToast(p, def.district);
        this.emit("propertiesChanged");
      } else {
        this.addLog(`BUYOUT REJECTED! ${owner.name} defended ${def.name} \u2014 paying rent instead.`, "#FF5E9C");
        this.executeRentPayment(p, tileIndex);
      }
      this.advanceTurn();
    });
  }
  humanRespondBuyout(accept) {
    const modal = this.modal;
    if (!modal || modal.type !== "buyout_offer" || modal.tileIndex === void 0) return;
    const tileIndex = modal.tileIndex;
    const buyer = this.activePlayer;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId) {
      this.modal = null;
      this.advanceTurn();
      return;
    }
    const owner = this.players.find((o) => o.id === prop.ownerId);
    const buyoutCost = modal.buyoutCost ?? 0;
    this.modal = null;
    if (accept && owner && buyer.cash >= buyoutCost) {
      buyer.cash -= buyoutCost;
      owner.cash += buyoutCost;
      prop.ownerId = buyer.id;
      this.emit("sfx", "buy");
      this.addLog(`BUYOUT ACCEPTED! ${owner.name} sold ${def.name} to ${buyer.name} for $${buyoutCost}!`, "#C1FC32");
      this.checkDistrictCompleteToast(buyer, def.district);
      this.emit("propertiesChanged");
    } else {
      this.addLog(`BUYOUT REJECTED! ${owner?.name ?? "Owner"} defended ${def.name} \u2014 paying rent instead.`, "#FF5E9C");
      this.executeRentPayment(buyer, tileIndex);
    }
    this.advanceTurn();
  }
  humanCoInvest(tileIndex) {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== "decision") return;
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || prop.tier < 3 || prop.coInvestors.includes(p.id)) return;
    const cost = Math.round(((def.price ?? 200) + (def.upgradeCost ?? 150) * 3) * 0.4);
    if (p.cash < cost) return;
    p.cash -= cost;
    prop.coInvestors.push(p.id);
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (owner) owner.cash += Math.round(cost * 0.5);
    this.emit("sfx", "upgrade");
    this.addLog(`${p.name} CO-INVESTED in ${def.name} Tower! Earning +0.4% returns every turn!`, "#4AE8FF");
    this.modal = null;
    this.advanceTurn();
  }
  humanPickPerk(perkId) {
    const p = this.activePlayer;
    if (!p.isHuman || this.phase !== "decision") return;
    const perk = PERKS.find((pk) => pk.id === perkId);
    if (perk && !p.perks.includes(perkId)) {
      p.perks.push(perkId);
      this.addLog(`${p.name} equipped Perk: ${perk.name} (${perk.badge})!`, perk.color);
    } else {
      p.cash += 200;
      this.addLog(`${p.name}'s duplicate Perk converted to +$200 Cash!`, "#C1FC32");
    }
    this.emit("sfx", "buy");
    this.modal = null;
    this.advanceTurn();
  }
  humanPassOrCloseModal() {
    if (this.modal?.type === "upgrade_drawer") {
      this.modal = null;
      this.emit("stateChanged");
      return;
    }
    if (this.phase === "decision") {
      this.modal = null;
      this.advanceTurn();
    }
  }
  openUpgradeDrawer() {
    if (this.screen !== "playing" || !this.activePlayer.isHuman || this.phase !== "await_roll" || this.activePlayer.tileIndex !== 0) {
      return;
    }
    this.modal = { type: "upgrade_drawer" };
    this.emit("sfx", "click");
    this.emit("stateChanged");
  }
  // --- Bot Secret Decision AI ---
  scheduleBotSecretDecision(banner, action) {
    this.phase = "bot_thinking";
    this.botStatusBanner = banner;
    this.botSecretTimer = 0.72;
    this.pendingBotAction = action;
    this.emit("stateChanged");
  }
  wouldCompleteDistrict(playerId, tileIndex) {
    const def = BOARD_TILES[tileIndex];
    if (!def.district) return false;
    const dist = DISTRICTS[def.district];
    return dist.propertyIndices.every((idx) => idx === tileIndex || this.properties.get(idx)?.ownerId === playerId);
  }
  blocksRivalDistrict(botId, tileIndex) {
    const def = BOARD_TILES[tileIndex];
    if (!def.district) return false;
    const dist = DISTRICTS[def.district];
    const rivalCounts = /* @__PURE__ */ new Map();
    for (const idx of dist.propertyIndices) {
      if (idx === tileIndex) continue;
      const oid = this.properties.get(idx)?.ownerId;
      if (oid && oid !== botId) {
        rivalCounts.set(oid, (rivalCounts.get(oid) ?? 0) + 1);
      }
    }
    for (const count of rivalCounts.values()) {
      if (count >= dist.propertyIndices.length - 1) return true;
    }
    return false;
  }
  botDecideUnowned(bot, tileIndex) {
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    const price = this.getEffectivePrice(tileIndex);
    const isMedium = this.botDifficulty === "medium";
    let reserve = bot.personality === "cautious" ? 420 : bot.personality === "builder" ? 250 : 120;
    if (isMedium) {
      reserve = Math.max(80, reserve - 100);
      if (this.wouldCompleteDistrict(bot.id, tileIndex) || this.blocksRivalDistrict(bot.id, tileIndex)) {
        reserve = 40;
      }
    }
    if (bot.cash - price >= reserve) {
      bot.cash -= price;
      prop.ownerId = bot.id;
      prop.tier = 1;
      this.emit("sfx", "buy");
      this.addLog(`${bot.name} bought ${def.name} for $${price}!`, bot.color);
      this.checkDistrictCompleteToast(bot, def.district);
      this.emit("propertiesChanged");
    } else {
      this.addLog(`${bot.name} passed on ${def.name}.`, "#9999aa");
    }
    this.advanceTurn();
  }
  botDecideUpgrade(bot, tileIndex) {
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    const cost = this.getEffectiveUpgradeCost(tileIndex, bot);
    const isMedium = this.botDifficulty === "medium";
    let reserve = bot.personality === "builder" ? 160 : 350;
    if (isMedium) {
      const ownsDist = Boolean(def.district && this.getOwnedDistricts(bot.id).includes(def.district));
      reserve = ownsDist ? 60 : 150;
    }
    if (prop.tier < 3 && bot.cash - cost >= reserve) {
      bot.cash -= cost;
      prop.tier = prop.tier + 1;
      this.emit("sfx", "upgrade");
      this.addLog(`${bot.name} upgraded ${def.name} -> ${TIER_NAMES[prop.tier]}!`, bot.color);
      this.emit("propertiesChanged");
    } else {
      this.addLog(`${bot.name} held cash at ${def.name}.`, "#9999aa");
    }
    this.advanceTurn();
  }
  botDecideOpponentTile(bot, tileIndex, rent, buyoutCost, canCoInvest, coInvestCost) {
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    const isMedium = this.botDifficulty === "medium";
    const coInvestReserve = isMedium ? 180 : 280;
    const coInvestProb = isMedium ? 0.82 : bot.personality === "cautious" ? 1 : 0.55;
    if (canCoInvest && bot.cash - coInvestCost >= coInvestReserve && Math.random() < coInvestProb) {
      bot.cash -= coInvestCost;
      prop.coInvestors.push(bot.id);
      const owner = this.players.find((o) => o.id === prop.ownerId);
      if (owner) owner.cash += Math.round(coInvestCost * 0.5);
      this.emit("sfx", "upgrade");
      this.addLog(`${bot.name} Co-Invested in ${def.name} Tower!`, "#4AE8FF");
      this.advanceTurn();
      return;
    }
    const wantsStrategicBuyout = isMedium && (this.wouldCompleteDistrict(bot.id, tileIndex) || this.blocksRivalDistrict(bot.id, tileIndex));
    const buyoutReserve = wantsStrategicBuyout ? 180 : isMedium ? 260 : 320;
    const buyoutChance = wantsStrategicBuyout ? 0.72 : bot.personality === "aggressive" ? 0.45 : isMedium ? 0.25 : 0;
    if (buyoutChance > 0 && bot.cash - buyoutCost >= buyoutReserve && Math.random() < buyoutChance) {
      const owner = this.players.find((o) => o.id === prop.ownerId);
      if (owner && !owner.isHuman) {
        bot.cash -= buyoutCost;
        owner.cash += buyoutCost;
        prop.ownerId = bot.id;
        this.emit("sfx", "buy");
        this.addLog(`${bot.name} bought out ${def.name} from ${owner.name} for $${buyoutCost}!`, bot.color);
        this.checkDistrictCompleteToast(bot, def.district);
        this.emit("propertiesChanged");
        this.advanceTurn();
        return;
      }
    }
    this.executeRentPayment(bot, tileIndex, rent);
    this.advanceTurn();
  }
  executeRentPayment(payer, tileIndex, precomputedRent) {
    const prop = this.properties.get(tileIndex);
    const def = BOARD_TILES[tileIndex];
    if (!prop || !prop.ownerId) return;
    const owner = this.players.find((o) => o.id === prop.ownerId);
    if (!owner || owner.bankrupt) return;
    const rent = precomputedRent ?? this.getEffectiveRent(tileIndex);
    if (rent <= 0) {
      this.addLog(`Blockade Riot! ${payer.name} paid $0 toll at ${def.name}.`, "#7E50B5");
      return;
    }
    payer.cash -= rent;
    if (prop.coInvestors.length > 0) {
      const share = Math.round(rent * 0.2 / prop.coInvestors.length);
      owner.cash += rent - share * prop.coInvestors.length;
      for (const cid of prop.coInvestors) {
        const ci = this.players.find((o) => o.id === cid && !o.bankrupt);
        if (ci) ci.cash += share;
      }
    } else {
      owner.cash += rent;
    }
    this.emit("sfx", "cash");
    this.addLog(`${payer.name} paid $${rent} rent to ${owner.name} at ${def.name}.`, "#FF5E9C");
    this.checkBankruptcy(payer);
  }
  checkDistrictCompleteToast(player, district) {
    if (!district) return;
    if (this.getOwnedDistricts(player.id).includes(district)) {
      this.addLog(`DISTRICT COMPLETE! ${player.name} owns all of ${DISTRICTS[district].name} (+5% Payday Bonus)!`, "#C1FC32");
    }
  }
  checkBankruptcy(player) {
    if (player.cash >= 0 || player.bankrupt) return;
    const owned = this.getOwnedProperties(player.id);
    if (owned.length > 0) {
      const sell = owned[0];
      const def = BOARD_TILES[sell.tileIndex];
      const refund = Math.round(((def.price ?? 150) + (def.upgradeCost ?? 100) * sell.tier) * 0.65);
      sell.ownerId = null;
      sell.tier = 0;
      sell.coInvestors = [];
      player.cash += refund;
      this.addLog(`${player.name} liquidated ${def.name} for $${refund} to stay solvent!`, "#FF9F43");
      this.emit("propertiesChanged");
      if (player.cash < 0) {
        this.checkBankruptcy(player);
      }
      return;
    }
    player.bankrupt = true;
    player.cash = 0;
    this.emit("sfx", "bankrupt");
    this.addLog(`${player.name} went BANKRUPT and is eliminated!`, "#FF5E9C");
  }
  finishActionBrief() {
    this.phase = "event_banner";
    this.phaseTimer = 0.55;
    this.emit("stateChanged");
  }
  payCoInvestmentDividends(player) {
    let dividend = 0;
    const rate = player.perks.includes("co_invest_boost") ? 8e-3 : 4e-3;
    for (const prop of this.properties.values()) {
      if (prop.tier === 3 && prop.coInvestors.includes(player.id)) {
        const def = BOARD_TILES[prop.tileIndex];
        const towerVal = (def.price ?? 250) + (def.upgradeCost ?? 180) * 3;
        dividend += Math.max(12, Math.round(towerVal * rate));
      }
    }
    if (dividend > 0) {
      player.cash += dividend;
      this.addLog(`Co-Investment Dividend: ${player.name} earned +$${dividend} (${(rate * 100).toFixed(1)}%)!`, "#4AE8FF");
    }
  }
  advanceTurn() {
    this.emit("cameraMode", "overview");
    const alive = this.players.filter((p) => !p.bankrupt);
    const soloHumanBankrupt = !this.isLocalMultiplayer && Boolean(this.players.find((p) => p.isHuman)?.bankrupt);
    if (alive.length <= 1 || soloHumanBankrupt) {
      this.endMatch();
      return;
    }
    let nextIdx = this.activePlayerIndex;
    let wrappedRound = false;
    for (let step = 0; step < this.players.length; step++) {
      nextIdx = (nextIdx + 1) % this.players.length;
      if (nextIdx === 0) wrappedRound = true;
      if (!this.players[nextIdx].bankrupt) break;
    }
    this.activePlayerIndex = nextIdx;
    if (wrappedRound) {
      this.round++;
      if (this.activeEvent) {
        this.activeEvent.turnsLeft--;
        if (this.activeEvent.turnsLeft <= 0) {
          this.addLog(`Event ended: ${this.activeEvent.name}.`, "#9999aa");
          this.activeEvent = null;
          this.emit("propertiesChanged");
        }
      }
      if (this.round > this.maxRounds) {
        this.endMatch();
        return;
      }
    }
    const nextPlayer = this.activePlayer;
    this.payCoInvestmentDividends(nextPlayer);
    this.phase = "await_roll";
    this.phaseTimer = nextPlayer.isHuman ? 0 : 0.7;
    this.emit("highlightTile", null);
    this.emit("stateChanged");
  }
  endMatch() {
    const ranked = [...this.players].sort((a, b) => {
      if (a.bankrupt !== b.bankrupt) return a.bankrupt ? 1 : -1;
      return this.getNetWorth(b) - this.getNetWorth(a);
    });
    this.winner = ranked[0] ?? null;
    this.screen = "gameover";
    this.phase = "gameover";
    this.modal = null;
    this.botStatusBanner = null;
    this.emit("cameraMode", "overview");
    this.emit("sfx", this.winner?.isHuman ? "win" : "bankrupt");
    this.emit("matchFinished");
    this.emit("stateChanged");
  }
};

// src/types.ts
var ROUND_PRESETS = [
  {
    id: "basic",
    label: "Basic",
    rounds: 20,
    botDifficulty: "normal",
    note: "Standard bot difficulty"
  },
  {
    id: "businessman",
    label: "Businessman",
    rounds: 40,
    botDifficulty: "normal",
    note: "Standard bot difficulty"
  },
  {
    id: "pro",
    label: "Pro",
    rounds: 60,
    botDifficulty: "medium",
    note: "Medium bot difficulty"
  }
];

// src/y2kIcons.ts
var Y2K_ICONS = {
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
  boombox: `<svg class="y2k-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7.5 8V5.5H16.5V8"/><rect x="2.5" y="8" width="19" height="11.5" rx="2.5"/><circle cx="7.5" cy="14" r="2.6"/><circle cx="16.5" cy="14" r="2.6"/><rect x="10.8" y="10.8" width="2.4" height="2" fill="currentColor" stroke="none"/></svg>`
};
function getAvatarIconSvg(id) {
  return Y2K_ICONS[id];
}

// src/uiController.ts
function isDarkAccent(hex) {
  return hex.toUpperCase() === "#7E50B5";
}
function getWildcardEventIcon(id) {
  switch (id) {
    case "market_crash":
      return Y2K_ICONS.warning;
    case "tax_audit":
      return Y2K_ICONS.percent;
    case "blockade_riot":
      return Y2K_ICONS.starburst;
    case "neon_boom":
      return Y2K_ICONS.sparkle4;
  }
}
function getWildcardCardMeta(id) {
  switch (id) {
    case "market_crash":
      return { serial: "WC-01", suit: "\u25BC", subtype: "GLOBAL MARKET EVENT" };
    case "tax_audit":
      return { serial: "WC-02", suit: "%", subtype: "CITYWIDE TAX EVENT" };
    case "blockade_riot":
      return { serial: "WC-03", suit: "\u2726", subtype: "DISTRICT BLOCKADE" };
    case "neon_boom":
      return { serial: "WC-04", suit: "\u2605", subtype: "DISTRICT SURGE EVENT" };
  }
}
var UIController = class {
  engine;
  sound;
  callbacks;
  config = {
    mode: "bots",
    botCount: 1,
    localPlayerCount: 2,
    playerAvatar: "crown",
    playerColor: "#C1FC32",
    maxRounds: 20,
    roundPreset: "basic",
    botDifficulty: "normal"
  };
  menuScreen = document.getElementById("menu-screen");
  hudLayer = document.getElementById("hud-layer");
  pauseOverlay = document.getElementById("pause-overlay");
  pauseMainView = document.getElementById("pause-main-view");
  pauseSettingsView = document.getElementById("pause-settings-view");
  wildcardOverlay = document.getElementById("wildcard-overlay");
  modalBackdrop = document.getElementById("modal-backdrop");
  modalCard = document.getElementById("modal-card");
  gameoverScreen = document.getElementById("gameover-screen");
  playersStrip = document.getElementById("hud-players");
  roundBadge = document.getElementById("hud-round");
  eventBadge = document.getElementById("hud-event-pill");
  botBanner = document.getElementById("bot-thinking-pill");
  toastFeed = document.getElementById("toast-feed");
  rollBtn = document.getElementById("btn-roll");
  buildBtn = document.getElementById("btn-build");
  pauseMuteBtn = document.getElementById("btn-pause-mute");
  slowMovementsBtn = document.getElementById("btn-slow-movements");
  slowMovementsSub = document.getElementById("slow-movements-sub");
  menuMuteBtn = document.getElementById("btn-menu-mute");
  startBtn = document.getElementById("btn-start-match");
  resumeRow = document.getElementById("resume-match-row");
  resumeBtn = document.getElementById("btn-resume-match");
  resetMatchBtn = document.getElementById("btn-reset-match");
  modeCardDesc = document.getElementById("mode-card-desc");
  tokenCardDesc = document.getElementById("token-card-desc");
  rivalsToggleBtn = document.getElementById("btn-rivals-toggle");
  rivalsBtnTag = document.getElementById("rivals-btn-tag");
  rivalsCurrentLabel = document.getElementById("rivals-current-label");
  botCountList = document.getElementById("bot-count-list");
  localCountList = document.getElementById("local-count-list");
  roundsOpenBtn = document.getElementById("btn-rounds-open");
  roundsCurrentLabel = document.getElementById("rounds-current-label");
  roundsBackdrop = document.getElementById("rounds-backdrop");
  roundsCard = document.getElementById("rounds-card");
  booksBtn = document.getElementById("btn-books");
  booksBackdrop = document.getElementById("books-backdrop");
  booksCard = document.getElementById("books-card");
  toastTimer = 0;
  pauseMenuOpen = false;
  settingsSubView = false;
  roundsPopupOpen = false;
  rivalsDropdownOpen = false;
  slowMovements = false;
  booksOpen = false;
  booksTab = "all";
  booksRenderKey = null;
  renderedWildcardKey = null;
  savedMatch = null;
  isReady = false;
  constructor(engine, sound, callbacks = {}) {
    this.engine = engine;
    this.sound = sound;
    this.callbacks = callbacks;
    this.bindMenuControls();
    this.bindHudControls();
    this.engine.on("stateChanged", () => this.render());
    this.engine.on("toast", (text, accent) => this.pushToast(text, accent));
  }
  setReady() {
    this.isReady = true;
    this.startBtn.dataset.gate = "ready";
    this.startBtn.disabled = false;
    this.updateModeUI();
    this.renderResumeButton();
  }
  setSlowMovements(enabled) {
    this.slowMovements = enabled;
    this.updateSlowMovementsUI();
  }
  syncMuteUI() {
    this.updateMuteButtons(this.sound.isMuted());
  }
  applyMenuPrefs(prefs) {
    this.config = { ...prefs };
    document.querySelectorAll("[data-game-mode]").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.gameMode === this.config.mode);
    });
    document.querySelectorAll("[data-bot-count]").forEach((b) => {
      b.classList.toggle("is-selected", Number(b.dataset.botCount) === this.config.botCount);
    });
    document.querySelectorAll("[data-local-count]").forEach((b) => {
      b.classList.toggle("is-selected", Number(b.dataset.localCount) === this.config.localPlayerCount);
    });
    document.querySelectorAll("[data-avatar]").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.avatar === this.config.playerAvatar);
    });
    document.querySelectorAll("[data-color]").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.color === this.config.playerColor);
    });
    this.updateModeUI();
    this.updateRoundsButtonLabel();
  }
  emitMenuPrefsChanged() {
    this.callbacks.onMenuPrefsChanged?.({ ...this.config });
  }
  updateSlowMovementsUI() {
    if (!this.slowMovementsBtn) return;
    this.slowMovementsBtn.classList.toggle("is-on", this.slowMovements);
    this.slowMovementsBtn.setAttribute("aria-checked", this.slowMovements ? "true" : "false");
    if (this.slowMovementsSub) {
      this.slowMovementsSub.textContent = this.slowMovements ? "Slower token step animation (ON)" : "Normal token speed (OFF)";
    }
  }
  setSavedMatch(saved) {
    this.savedMatch = saved;
    this.renderResumeButton();
  }
  renderResumeButton() {
    if (!this.resumeRow || !this.resumeBtn) return;
    if (!this.savedMatch || !this.isReady) {
      this.resumeRow.classList.add("is-hidden");
      return;
    }
    const isLocal = this.savedMatch.config?.mode === "local" || this.savedMatch.players.length >= 2 && this.savedMatch.players.every((p) => p.isHuman);
    const human = this.savedMatch.players.find((p) => p.isHuman) ?? this.savedMatch.players[0];
    const botsCount = Math.max(1, this.savedMatch.players.length - 1);
    const sub = this.resumeBtn.querySelector(".resume-btn-sub");
    if (sub) {
      if (isLocal) {
        sub.textContent = `Round ${this.savedMatch.round}/${this.savedMatch.maxRounds} \xB7 Local ${this.savedMatch.players.length}P Pass & Play`;
      } else {
        const cashStr = human ? `$${human.cash.toLocaleString()}` : "$1,500";
        sub.textContent = `Round ${this.savedMatch.round}/${this.savedMatch.maxRounds} \xB7 ${cashStr} \xB7 ${botsCount} ${botsCount === 1 ? "Bot" : "Bots"}`;
      }
    }
    this.resumeRow.classList.remove("is-hidden");
  }
  updateModeUI() {
    const isLocal = this.config.mode === "local";
    if (this.modeCardDesc) {
      this.modeCardDesc.textContent = isLocal ? "Face-to-face pass & play \xB7 Zero AI bots" : "Solo vs 1 to 3 smart AI bots";
    }
    if (this.tokenCardDesc) {
      this.tokenCardDesc.textContent = isLocal ? "Customize Player 1 avatar (P2\u2013P4 auto-assigned)" : "Customize your 3D board avatar";
    }
    if (this.rivalsBtnTag) {
      this.rivalsBtnTag.textContent = isLocal ? "PLAYERS" : "BOTS";
      this.rivalsBtnTag.classList.toggle("is-purple", isLocal);
    }
    if (this.rivalsCurrentLabel) {
      if (isLocal) {
        this.rivalsCurrentLabel.textContent = `${this.config.localPlayerCount} Players \xB7 Pass & Play`;
      } else {
        const botLabels = {
          1: "1 Bot \xB7 Duel",
          2: "2 Bots \xB7 Trio",
          3: "3 Bots \xB7 4P"
        };
        this.rivalsCurrentLabel.textContent = botLabels[this.config.botCount];
      }
    }
    this.rivalsToggleBtn?.classList.toggle("is-open", this.rivalsDropdownOpen);
    this.rivalsToggleBtn?.setAttribute("aria-expanded", this.rivalsDropdownOpen ? "true" : "false");
    this.botCountList?.classList.toggle("is-hidden", !this.rivalsDropdownOpen || isLocal);
    this.localCountList?.classList.toggle("is-hidden", !this.rivalsDropdownOpen || !isLocal);
    if (this.isReady) {
      const label = this.startBtn.querySelector(".start-btn-title");
      if (label) label.textContent = isLocal ? "START LOCAL MATCH" : "START YOUR MATCH";
      const sub = this.startBtn.querySelector(".start-btn-sub");
      if (sub) {
        sub.textContent = isLocal ? `${this.config.localPlayerCount}-Player local pass & play \xB7 No bots` : "Roll into Kiraku Board Game & build your empire";
      }
    }
  }
  updateRoundsButtonLabel() {
    const preset = ROUND_PRESETS.find((r) => r.id === this.config.roundPreset) ?? ROUND_PRESETS[0];
    if (this.roundsCurrentLabel) {
      this.roundsCurrentLabel.textContent = `${preset.label} \xB7 ${preset.rounds} Rounds`;
    }
  }
  openRoundsPopup() {
    this.roundsPopupOpen = true;
    this.renderRoundsPopup();
    this.roundsBackdrop.classList.remove("is-hidden");
  }
  closeRoundsPopup() {
    this.roundsPopupOpen = false;
    this.roundsBackdrop.classList.add("is-hidden");
  }
  renderRoundsPopup() {
    const isLocal = this.config.mode === "local";
    const optionsHtml = ROUND_PRESETS.map((preset) => {
      const selected = this.config.roundPreset === preset.id;
      const isPro = preset.id === "pro";
      const note = isLocal ? `${preset.rounds}-round local face-to-face match` : isPro ? "Medium bot difficulty \xB7 Smarter rivals" : preset.note;
      return `
        <button type="button"
          class="y2k-pill-btn ${selected ? "btn-lime" : isPro ? "btn-purple" : "btn-white"} ${selected ? "is-selected-round" : ""}"
          data-round-preset="${preset.id}">
          <span class="btn-circle">${preset.rounds}</span>
          <span>
            <b>${preset.label} \xB7 ${preset.rounds} Rounds ${selected ? '<em class="inline-tag">SELECTED</em>' : ""}</b>
            <small>${note}</small>
          </span>
        </button>
      `;
    }).join("");
    this.roundsCard.innerHTML = `
      <div class="modal-header-row">
        <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.globe}MATCH LENGTH</div>
        <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
      </div>
      <h2 class="modal-title">Select Rounds</h2>
      <p class="modal-sub">${isLocal ? "Pick how many rounds your local multiplayer match will run." : "Pick how long the match runs. Pro mode unlocks smarter Medium AI bots!"}</p>
      <div class="modal-actions">
        ${optionsHtml}
        <button id="btn-rounds-close" class="y2k-pill-btn btn-white" type="button" style="min-height:46px;">
          <span class="btn-circle">${Y2K_ICONS.close}</span>
          <span><b>Done</b><small>Return to main menu</small></span>
        </button>
      </div>
    `;
  }
  openBooks() {
    if (this.engine.screen !== "playing" || this.pauseMenuOpen) return;
    this.booksOpen = true;
    this.booksBackdrop.classList.remove("is-hidden");
    this.renderBooksModal(true);
  }
  closeBooks() {
    this.booksOpen = false;
    this.booksRenderKey = null;
    this.booksBackdrop.classList.add("is-hidden");
  }
  openPauseMenu() {
    if (this.engine.screen !== "playing") return;
    this.closeBooks();
    this.pauseMenuOpen = true;
    this.settingsSubView = false;
    this.engine.paused = true;
    this.renderPauseOverlay();
  }
  closePauseMenu() {
    this.pauseMenuOpen = false;
    this.settingsSubView = false;
    this.engine.paused = false;
    this.renderPauseOverlay();
  }
  renderPauseOverlay() {
    const show = this.pauseMenuOpen && this.engine.screen === "playing";
    this.pauseOverlay.classList.toggle("is-hidden", !show);
    if (!show) return;
    this.pauseMainView.classList.toggle("is-hidden", this.settingsSubView);
    this.pauseSettingsView.classList.toggle("is-hidden", !this.settingsSubView);
    this.updateMuteButtons(this.sound.isMuted());
    this.updateSlowMovementsUI();
  }
  bindMenuControls() {
    const modeBtns = document.querySelectorAll("[data-game-mode]");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        const nextMode = btn.dataset.gameMode === "local" ? "local" : "bots";
        this.config.mode = nextMode;
        this.rivalsDropdownOpen = false;
        modeBtns.forEach((b) => b.classList.toggle("is-selected", b.dataset.gameMode === nextMode));
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });
    this.rivalsToggleBtn?.addEventListener("click", () => {
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      this.rivalsDropdownOpen = !this.rivalsDropdownOpen;
      this.updateModeUI();
    });
    const botBtns = document.querySelectorAll("[data-bot-count]");
    botBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        const val = Number(btn.dataset.botCount);
        this.config.botCount = val;
        botBtns.forEach((b) => b.classList.toggle("is-selected", Number(b.dataset.botCount) === val));
        this.rivalsDropdownOpen = false;
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });
    const localBtns = document.querySelectorAll("[data-local-count]");
    localBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.play("click");
        const val = Number(btn.dataset.localCount);
        this.config.localPlayerCount = val;
        localBtns.forEach((b) => b.classList.toggle("is-selected", Number(b.dataset.localCount) === val));
        this.rivalsDropdownOpen = false;
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });
    this.updateModeUI();
    this.updateRoundsButtonLabel();
    this.roundsOpenBtn?.addEventListener("click", () => {
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      this.openRoundsPopup();
    });
    this.roundsBackdrop?.addEventListener("click", (e) => {
      if (e.target === this.roundsBackdrop) {
        this.sound.play("click");
        this.closeRoundsPopup();
      }
    });
    this.roundsCard?.addEventListener("click", (e) => {
      const target = e.target;
      if (!target) return;
      const presetBtn = target.closest("[data-round-preset]");
      if (presetBtn) {
        const id = presetBtn.dataset.roundPreset;
        const found = ROUND_PRESETS.find((r) => r.id === id);
        if (found) {
          this.sound.play("click");
          this.config.roundPreset = found.id;
          this.config.maxRounds = found.rounds;
          this.config.botDifficulty = found.botDifficulty;
          this.updateRoundsButtonLabel();
          this.emitMenuPrefsChanged();
          this.closeRoundsPopup();
        }
        return;
      }
      if (target.closest("#btn-rounds-close")) {
        this.sound.play("click");
        this.closeRoundsPopup();
      }
    });
    const avatarContainer = document.getElementById("avatar-selector");
    if (avatarContainer) {
      avatarContainer.innerHTML = AVATAR_OPTIONS.map(
        (av, idx) => `
        <button type="button" class="y2k-chip ${idx === 0 ? "is-selected" : ""}" data-avatar="${av.id}">
          <span class="chip-icon">${getAvatarIconSvg(av.id)}</span>
          <span class="chip-label">${av.name}</span>
        </button>
      `
      ).join("");
      const avBtns = avatarContainer.querySelectorAll("[data-avatar]");
      avBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.sound.play("click");
          this.config.playerAvatar = btn.dataset.avatar;
          avBtns.forEach((b) => b.classList.toggle("is-selected", b.dataset.avatar === this.config.playerAvatar));
          this.emitMenuPrefsChanged();
        });
      });
    }
    const colorContainer = document.getElementById("color-selector");
    if (colorContainer) {
      colorContainer.innerHTML = ACCENT_COLORS.map(
        (c, idx) => `
        <button type="button" class="color-swatch ${idx === 0 ? "is-selected" : ""}"
          data-color="${c.hex}" aria-label="${c.name}" title="${c.name}"
          style="background:${c.hex};"></button>
      `
      ).join("");
      const colBtns = colorContainer.querySelectorAll("[data-color]");
      colBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.sound.unlockAndStartBgm();
          this.sound.play("click");
          this.config.playerColor = btn.dataset.color ?? "#C1FC32";
          colBtns.forEach((b) => b.classList.toggle("is-selected", b.dataset.color === this.config.playerColor));
          this.emitMenuPrefsChanged();
        });
      });
    }
    this.resumeBtn?.addEventListener("click", () => {
      if (!this.isReady || !this.savedMatch) return;
      this.sound.unlockAndStartBgm();
      this.sound.play("buy");
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.rivalsDropdownOpen = false;
      this.closeRoundsPopup();
      this.closeBooks();
      this.toastFeed.innerHTML = "";
      this.callbacks.onResumeMatch?.();
    });
    this.resetMatchBtn?.addEventListener("click", () => {
      if (!this.isReady || !this.savedMatch) return;
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      this.callbacks.onResetSavedMatch?.();
    });
    this.startBtn.addEventListener("click", () => {
      if (this.startBtn.disabled) return;
      this.sound.unlockAndStartBgm();
      this.sound.play("buy");
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.rivalsDropdownOpen = false;
      this.closeRoundsPopup();
      this.closeBooks();
      this.toastFeed.innerHTML = "";
      this.engine.startNewGame({ ...this.config });
      this.callbacks.onStartNewMatch?.();
    });
    const toggleMute = () => {
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      const muted = this.sound.toggleMute();
      this.updateMuteButtons(muted);
      this.callbacks.onToggleMute?.(muted);
    };
    this.pauseMuteBtn.addEventListener("click", toggleMute);
    this.menuMuteBtn.addEventListener("click", toggleMute);
    this.updateMuteButtons(this.sound.isMuted());
  }
  bindHudControls() {
    this.rollBtn.addEventListener("click", () => {
      if (this.pauseMenuOpen) return;
      this.closeBooks();
      this.sound.unlockAndStartBgm();
      this.engine.rollDice();
    });
    this.buildBtn.addEventListener("click", () => {
      if (this.pauseMenuOpen) return;
      this.closeBooks();
      this.sound.unlockAndStartBgm();
      this.engine.openUpgradeDrawer();
    });
    this.booksBtn.addEventListener("click", () => {
      if (this.pauseMenuOpen) return;
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      if (this.booksOpen) this.closeBooks();
      else this.openBooks();
    });
    this.booksBackdrop.addEventListener("click", (e) => {
      if (e.target === this.booksBackdrop) {
        this.sound.play("click");
        this.closeBooks();
      }
    });
    this.booksCard.addEventListener("click", (e) => {
      const target = e.target;
      if (!target) return;
      const tabBtn = target.closest("[data-books-tab]");
      if (tabBtn) {
        const nextTab = tabBtn.dataset.booksTab;
        if (nextTab !== this.booksTab) {
          this.sound.play("click");
          this.booksTab = nextTab;
          this.renderBooksModal(true);
        }
        return;
      }
      const zoomBtn = target.closest("[data-zoom-tile]");
      if (zoomBtn) {
        const tileIndex = Number(zoomBtn.dataset.zoomTile);
        if (Number.isFinite(tileIndex)) {
          this.sound.play("click");
          this.closeBooks();
          this.callbacks.onFocusTile?.(tileIndex);
        }
        return;
      }
      if (target.closest("#btn-books-close")) {
        this.sound.play("click");
        this.closeBooks();
      }
    });
    document.getElementById("btn-menu-pause")?.addEventListener("click", () => {
      this.sound.play("click");
      this.openPauseMenu();
    });
    document.getElementById("btn-pause-continue")?.addEventListener("click", () => {
      this.sound.play("click");
      this.closePauseMenu();
    });
    document.getElementById("btn-pause-settings")?.addEventListener("click", () => {
      this.sound.play("click");
      this.settingsSubView = true;
      this.renderPauseOverlay();
    });
    this.slowMovementsBtn?.addEventListener("click", () => {
      this.sound.unlockAndStartBgm();
      this.sound.play("click");
      this.slowMovements = !this.slowMovements;
      this.updateSlowMovementsUI();
      this.callbacks.onToggleSlowMovements?.(this.slowMovements);
    });
    document.getElementById("btn-settings-back")?.addEventListener("click", () => {
      this.sound.play("click");
      this.settingsSubView = false;
      this.renderPauseOverlay();
    });
    document.getElementById("btn-settings-quit")?.addEventListener("click", () => {
      this.sound.play("click");
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = "";
      this.callbacks.onQuitToMenu?.();
      this.engine.returnToTitle();
    });
    document.getElementById("btn-rematch")?.addEventListener("click", () => {
      this.sound.unlockAndStartBgm();
      this.sound.play("buy");
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = "";
      this.engine.startNewGame({ ...this.config });
      this.callbacks.onStartNewMatch?.();
    });
    document.getElementById("btn-go-menu")?.addEventListener("click", () => {
      this.sound.play("click");
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = "";
      this.engine.returnToTitle();
    });
    window.addEventListener("keydown", (e) => {
      if (this.engine.screen === "title" && this.roundsPopupOpen && e.code === "Escape") {
        e.preventDefault();
        this.sound.play("click");
        this.closeRoundsPopup();
        return;
      }
      if (this.engine.screen !== "playing") return;
      if (e.code === "Escape") {
        e.preventDefault();
        this.sound.play("click");
        if (this.booksOpen) {
          this.closeBooks();
          return;
        }
        if (this.pauseMenuOpen) {
          if (this.settingsSubView) {
            this.settingsSubView = false;
            this.renderPauseOverlay();
          } else {
            this.closePauseMenu();
          }
        } else {
          this.openPauseMenu();
        }
        return;
      }
      if (this.pauseMenuOpen || this.booksOpen) return;
      if (e.code === "Space" || e.code === "Enter") {
        if (this.engine.wildcardReveal) {
          e.preventDefault();
          this.sound.play("click");
          this.engine.dismissWildcardReveal();
        } else if (this.engine.phase === "await_roll" && this.engine.activePlayer.isHuman && !this.engine.modal) {
          e.preventDefault();
          this.sound.unlockAndStartBgm();
          this.engine.rollDice();
        }
      } else if (e.code === "KeyM") {
        const muted = this.sound.toggleMute();
        this.updateMuteButtons(muted);
        this.callbacks.onToggleMute?.(muted);
      }
    });
  }
  updateMuteButtons(muted) {
    const icon = muted ? Y2K_ICONS.soundOff : Y2K_ICONS.soundOn;
    const label = muted ? "Sound Off" : "Sound On";
    const upperLabel = muted ? "SOUND OFF" : "SOUND ON";
    this.pauseMuteBtn.innerHTML = `${icon}<span>${label}</span>`;
    this.menuMuteBtn.innerHTML = `${icon}<span>${upperLabel}</span>`;
  }
  pushToast(text, accent) {
    const el = document.createElement("div");
    const usePurple = accent.toUpperCase() === "#7E50B5" || accent.toUpperCase() === "#FF5E9C";
    el.className = `y2k-toast${usePurple ? " is-purple-accent" : ""}`;
    const marker = document.createElement("span");
    marker.className = "toast-marker";
    marker.setAttribute("aria-hidden", "true");
    const body = document.createElement("span");
    body.className = "toast-text";
    body.textContent = text;
    el.append(marker, body);
    this.toastFeed.prepend(el);
    while (this.toastFeed.children.length > 3) {
      this.toastFeed.lastElementChild?.remove();
    }
    this.toastTimer = 4.2;
  }
  update(dt) {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0 && this.toastFeed.children.length > 1) {
        this.toastFeed.lastElementChild?.remove();
        this.toastTimer = 2.4;
      }
    }
  }
  render() {
    const screen = this.engine.screen;
    this.menuScreen.classList.toggle("is-hidden", screen !== "title");
    this.hudLayer.classList.toggle("is-hidden", screen !== "playing");
    this.gameoverScreen.classList.toggle("is-hidden", screen !== "gameover");
    if (screen === "title") {
      this.renderResumeButton();
    } else {
      this.closeRoundsPopup();
    }
    if (screen !== "playing") {
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.pauseOverlay.classList.add("is-hidden");
      this.wildcardOverlay.classList.add("is-hidden");
      this.renderedWildcardKey = null;
    }
    if (screen === "playing") {
      this.renderHud();
      this.renderWildcardCard();
      this.renderModal();
      this.renderPauseOverlay();
      if (this.booksOpen) this.renderBooksModal(false);
    } else if (screen === "gameover") {
      this.modalBackdrop.classList.add("is-hidden");
      this.renderGameOver();
    } else {
      this.modalBackdrop.classList.add("is-hidden");
    }
  }
  renderWildcardCard() {
    const wc = this.engine.wildcardReveal;
    if (!wc) {
      this.wildcardOverlay.classList.add("is-hidden");
      this.renderedWildcardKey = null;
      return;
    }
    this.wildcardOverlay.classList.remove("is-hidden");
    const key = `${wc.id}:${wc.triggeredBy}:${wc.title}:${this.engine.round}:${this.engine.activePlayerIndex}`;
    if (this.renderedWildcardKey === key) return;
    this.renderedWildcardKey = key;
    const cardAccent = wc.id === "neon_boom" ? "#C1FC32" : "#7E50B5";
    const isPurpleCard = cardAccent === "#7E50B5";
    const emblemColor = isPurpleCard ? "#FFFFFF" : "#121214";
    const meta = getWildcardCardMeta(wc.id);
    this.wildcardOverlay.innerHTML = `
      <div class="wc-stage">
        <div class="wc-front" style="--wc-accent:${cardAccent};">
          <div class="wc-card-stock">
            <div class="wc-card-inner">
              <div class="wc-card-header">
                <div class="wc-card-corner-badge ${isPurpleCard ? "is-dark-bg" : ""}" style="background:${cardAccent};">${meta.suit}</div>
                <div class="wc-card-title-wrap">
                  <span class="wc-card-kicker">WILDCARD DROP</span>
                  <h2 class="wc-title">${wc.title}</h2>
                </div>
                <div class="wc-duration-orb">
                  <strong>${wc.turnsLeft}R</strong>
                </div>
              </div>

              <div class="wc-art-frame" style="border-color:${cardAccent};">
                <div class="wc-art-grid"></div>
                <div class="wc-art-badge-tl">${meta.serial}</div>
                ${wc.targetDistrictName ? `<div class="wc-art-badge-br">${wc.targetDistrictName.toUpperCase()}</div>` : ""}
                <div class="wc-emblem-box icon-xl" style="background:${cardAccent};color:${emblemColor};">
                  ${getWildcardEventIcon(wc.id)}
                </div>
              </div>

              <div class="wc-type-bar">
                <span class="wc-type-label">${meta.subtype}</span>
                <span class="wc-rarity">\u2605\u2605\u2605</span>
              </div>

              <div class="wc-rule-box">
                <p class="wc-desc">${wc.description}</p>
              </div>

              <div class="wc-card-foot">
                <span class="wc-foot-drawn">DRAWN BY ${wc.triggeredBy}</span>
                <span class="wc-foot-serial">${meta.suit} ${meta.serial}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="wc-action-wrap">
          ${wc.isHuman ? `<button id="btn-wildcard-continue" class="pause-rect-btn btn-continue wc-continue-btn" type="button">
                   ${Y2K_ICONS.check}
                   <span>Apply &amp; Continue</span>
                 </button>` : `<button id="btn-wildcard-skip" class="wc-skip-pill" type="button">APPLYING EFFECT \xB7 TAP TO SKIP</button>`}
        </div>
      </div>
    `;
    const dismiss = () => {
      this.sound.play("click");
      this.engine.dismissWildcardReveal();
    };
    document.getElementById("btn-wildcard-continue")?.addEventListener("click", dismiss);
    document.getElementById("btn-wildcard-skip")?.addEventListener("click", dismiss);
    if (!wc.isHuman) {
      this.wildcardOverlay.querySelector(".wc-front")?.addEventListener("click", dismiss);
    }
  }
  renderHud() {
    const active = this.engine.activePlayer;
    const isLocal = this.engine.isLocalMultiplayer;
    this.roundBadge.innerHTML = `${Y2K_ICONS.globe}<span>RND ${this.engine.round}/${this.engine.maxRounds}</span>`;
    if (this.engine.activeEvent) {
      this.eventBadge.classList.remove("is-hidden");
      this.eventBadge.innerHTML = `${Y2K_ICONS.starburst}<span>${this.engine.activeEvent.name} (${this.engine.activeEvent.turnsLeft}R)</span>`;
    } else {
      this.eventBadge.classList.add("is-hidden");
    }
    if (this.engine.botStatusBanner) {
      this.botBanner.classList.remove("is-hidden", "is-local-turn");
      this.botBanner.style.removeProperty("--turn-accent");
      this.botBanner.innerHTML = `${Y2K_ICONS.orbitStar}<span>${this.engine.botStatusBanner}</span>`;
    } else if (isLocal && active) {
      this.botBanner.classList.remove("is-hidden");
      this.botBanner.classList.add("is-local-turn");
      this.botBanner.style.setProperty("--turn-accent", active.color);
      const darkDot = isDarkAccent(active.color);
      const statusText = this.engine.phase === "await_roll" ? `${active.name}'S TURN \xB7 ROLL DICE` : this.engine.phase === "rolling" || this.engine.phase === "moving" ? `${active.name} IS MOVING...` : `${active.name} IS DECIDING...`;
      this.botBanner.innerHTML = `<span class="turn-dot icon-sm ${darkDot ? "is-dark-bg" : ""}">${getAvatarIconSvg(active.avatar)}</span><span>${statusText}</span>`;
    } else {
      this.botBanner.classList.add("is-hidden");
      this.botBanner.classList.remove("is-local-turn");
    }
    this.playersStrip.innerHTML = this.engine.players.map((p) => {
      const isTurn = active && active.id === p.id;
      const ownedCount2 = this.engine.getOwnedProperties(p.id).length;
      const distCount = this.engine.getOwnedDistricts(p.id).length;
      const net = this.engine.getNetWorth(p);
      const darkDot = isDarkAccent(p.color);
      return `
          <div class="hud-player-pill ${isTurn ? "is-active" : ""} ${p.bankrupt ? "is-bankrupt" : ""}"
               style="--accent:${p.color};">
            <div class="hp-dot ${darkDot ? "is-dark-bg" : ""}" style="background:${p.color};">${getAvatarIconSvg(p.avatar)}</div>
            <div class="hp-info">
              <div class="hp-name">${p.name} ${isTurn ? `<span class="turn-tag icon-sm">${Y2K_ICONS.sparkle4}TURN</span>` : ""}</div>
              <div class="hp-cash">$${p.cash.toLocaleString()} <span class="hp-sub">NW $${net.toLocaleString()}</span></div>
              <div class="hp-meta">${ownedCount2} Lots${distCount > 0 ? ` \xB7 +${distCount * 5}% Dist` : ""}</div>
            </div>
          </div>
        `;
    }).join("");
    const human = this.engine.humanPlayer;
    const ownedCount = human ? this.engine.getOwnedProperties(human.id).length : 0;
    const perkCount = human ? human.perks.length : 0;
    const badgeTotal = ownedCount + perkCount;
    this.booksBtn.innerHTML = `${Y2K_ICONS.book}<span>BOOKS</span>${badgeTotal > 0 ? `<span class="books-count-pill">${badgeTotal}</span>` : ""}`;
    const canHumanRoll = Boolean(
      active?.isHuman && this.engine.phase === "await_roll" && !this.engine.modal && !this.engine.wildcardReveal
    );
    this.rollBtn.disabled = !canHumanRoll;
    if (active?.isHuman && this.engine.phase === "await_roll") {
      const rollLabel = isLocal ? `${active.name}: ROLL DICE` : "ROLL DICE";
      this.rollBtn.innerHTML = `<span class="btn-circle">${Y2K_ICONS.dice}</span><span>${rollLabel}</span>`;
    } else if (this.engine.phase === "rolling" || this.engine.phase === "moving") {
      this.rollBtn.innerHTML = `<span class="btn-circle">${this.engine.lastDice[0] + this.engine.lastDice[1]}</span><span>MOVING...</span>`;
    } else {
      this.rollBtn.innerHTML = `<span class="btn-circle">${Y2K_ICONS.sparkle4}</span><span>${active?.name ?? "BOT"} TURN</span>`;
    }
    const isHumanOnStart = Boolean(active?.isHuman && human && human.tileIndex === 0);
    this.buildBtn.classList.toggle("is-hidden", !isHumanOnStart);
    this.buildBtn.disabled = !isHumanOnStart || !canHumanRoll;
  }
  renderBooksModal(force) {
    const human = this.engine.humanPlayer;
    if (!this.booksOpen || !human || this.engine.screen !== "playing") {
      this.booksBackdrop.classList.add("is-hidden");
      return;
    }
    const ownedProps = this.engine.getOwnedProperties(human.id);
    const ownedDistricts = this.engine.getOwnedDistricts(human.id);
    const coInvestments = Array.from(this.engine.properties.values()).filter(
      (pr) => pr.coInvestors.includes(human.id)
    );
    const evKey = this.engine.activeEvent ? `${this.engine.activeEvent.id}:${this.engine.activeEvent.turnsLeft}` : "none";
    const propsSig = ownedProps.map((p) => `${p.tileIndex}:${p.tier}:${p.coInvestors.length}`).join(",");
    const ciSig = coInvestments.map((p) => p.tileIndex).join(",");
    const nextKey = `${human.id}|${this.booksTab}|${human.cash}|${propsSig}|${ciSig}|${human.perks.join(",")}|${evKey}`;
    if (!force && this.booksRenderKey === nextKey) return;
    this.booksRenderKey = nextKey;
    const netWorth = this.engine.getNetWorth(human);
    const distBonusRate = human.perks.includes("district_magnate") ? 7.5 : 5;
    const totalDistBonus = ownedDistricts.length * distBonusRate;
    const totalBonusesCount = human.perks.length + ownedDistricts.length + coInvestments.length + (this.engine.activeEvent ? 1 : 0);
    const showProps = this.booksTab === "all" || this.booksTab === "properties";
    const showBonuses = this.booksTab === "all" || this.booksTab === "bonuses";
    const bonusItemsHtml = [];
    if (this.engine.activeEvent) {
      const ev = this.engine.activeEvent;
      bonusItemsHtml.push(`
        <div class="y2k-book-entry is-purple">
          <span class="btn-circle">${Y2K_ICONS.starburst}</span>
          <span class="book-entry-body">
            <b>${ev.name} <em class="inline-tag">${ev.turnsLeft}R LEFT</em></b>
            <small>${ev.description}</small>
          </span>
        </div>
      `);
    }
    for (const distId of ownedDistricts) {
      const dist = DISTRICTS[distId];
      bonusItemsHtml.push(`
        <div class="y2k-book-entry is-lime">
          <span class="btn-circle">${Y2K_ICONS.diamond}</span>
          <span class="book-entry-body">
            <b>${dist.name} Monopoly <em class="inline-tag">+${distBonusRate}% PAYDAY</em></b>
            <small>Full district owned \xB7 +25% rent power &amp; payday bonus every lap.</small>
          </span>
        </div>
      `);
    }
    for (const perkId of human.perks) {
      const pk = PERKS.find((x) => x.id === perkId);
      if (!pk) continue;
      const darkBg = isDarkAccent(pk.color);
      bonusItemsHtml.push(`
        <div class="y2k-book-entry ${darkBg ? "is-purple" : "is-white"}">
          <span class="btn-circle" style="background:${pk.color};color:${darkBg ? "#FFFFFF" : "#121214"};">${Y2K_ICONS.sparkle4}</span>
          <span class="book-entry-body">
            <b>${pk.name} <em class="inline-tag">${pk.badge}</em></b>
            <small>${pk.description}</small>
          </span>
        </div>
      `);
    }
    for (const ci of coInvestments) {
      const def = BOARD_TILES[ci.tileIndex];
      const dist = def.district ? DISTRICTS[def.district] : null;
      const yieldPct = human.perks.includes("co_invest_boost") ? "0.8%" : "0.4%";
      bonusItemsHtml.push(`
        <button type="button" class="y2k-book-entry is-white is-zoomable" data-zoom-tile="${ci.tileIndex}">
          <span class="btn-circle" style="background:#4AE8FF;color:#121214;">${Y2K_ICONS.percent}</span>
          <span class="book-entry-body">
            <b>Co-Invest: ${def.name} <em class="inline-tag">+${yieldPct}/TURN</em></b>
            <span class="book-district-sub">${dist ? dist.name : "Street"}</span>
            <small>Tier 3 Tower stake \xB7 Tap to view</small>
          </span>
          <span class="book-zoom-cue">${Y2K_ICONS.crosshair}</span>
        </button>
      `);
    }
    const propsHtml = ownedProps.map((pr) => {
      const def = BOARD_TILES[pr.tileIndex];
      const dist = def.district ? DISTRICTS[def.district] : null;
      const rent = this.engine.getEffectiveRent(pr.tileIndex);
      const darkDot = isDarkAccent(def.color);
      return `
          <button type="button" class="y2k-book-entry is-white is-zoomable" data-zoom-tile="${pr.tileIndex}">
            <span class="btn-circle" style="background:${def.color};color:${darkDot ? "#FFFFFF" : "#121214"};">T${pr.tier}</span>
            <span class="book-entry-body">
              <b>${def.name} <em class="inline-tag">${TIER_NAMES[pr.tier].toUpperCase()}</em></b>
              <span class="book-district-sub">${dist ? dist.name : "Street"}</span>
              <small>Rent $${rent}${pr.coInvestors.length > 0 ? ` \xB7 ${pr.coInvestors.length} Co-Investor` : ""} \xB7 Tap to view</small>
            </span>
            <span class="book-zoom-cue">${Y2K_ICONS.crosshair}</span>
          </button>
        `;
    }).join("");
    const booksTitle = this.engine.isLocalMultiplayer ? `${human.name}'s Portfolio &amp; Bonuses` : "My Portfolio &amp; Bonuses";
    this.booksCard.innerHTML = `
      <div class="modal-header-row">
        <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.book}TYCOON BOOKS</div>
        <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
      </div>
      <h2 class="modal-title">${booksTitle}</h2>
      <div class="modal-stats">
        <div class="stat-box"><span>CASH</span><strong>$${human.cash.toLocaleString()}</strong></div>
        <div class="stat-box"><span>NET WORTH</span><strong>$${netWorth.toLocaleString()}</strong></div>
        <div class="stat-box"><span>DIST BONUS</span><strong>+${totalDistBonus}%</strong></div>
      </div>
      <div class="books-tabs">
        <button type="button" class="y2k-tab-btn ${this.booksTab === "all" ? "is-active" : ""}" data-books-tab="all">ALL</button>
        <button type="button" class="y2k-tab-btn ${this.booksTab === "properties" ? "is-active" : ""}" data-books-tab="properties" aria-label="Properties (${ownedProps.length})" title="Properties"><span>${ownedProps.length}</span>${Y2K_ICONS.building}</button>
        <button type="button" class="y2k-tab-btn ${this.booksTab === "bonuses" ? "is-active" : ""}" data-books-tab="bonuses" aria-label="Bonuses (${totalBonusesCount})" title="Bonuses"><span>${totalBonusesCount}</span>${Y2K_ICONS.percent}</button>
      </div>
      <div class="books-scroll">
        ${showBonuses ? `
              <div class="books-section-label">${Y2K_ICONS.orbitStar}<span>ACTIVE BONUSES &amp; PERKS</span></div>
              ${bonusItemsHtml.length > 0 ? bonusItemsHtml.join("") : `<div class="books-empty">No active perks or district bonuses yet. Visit a Perk Lab or complete a district!</div>`}
            ` : ""}
        ${showProps ? `
              <div class="books-section-label">${Y2K_ICONS.building}<span>OWNED PROPERTIES (${ownedProps.length}) \xB7 CLICK TO ZOOM</span></div>
              ${ownedProps.length > 0 ? propsHtml : `<div class="books-empty">No properties owned yet. Roll the dice and claim street lots!</div>`}
            ` : ""}
      </div>
      <div class="modal-actions">
        <button id="btn-books-close" class="y2k-pill-btn btn-lime" type="button">
          <span class="btn-circle">${Y2K_ICONS.close}</span>
          <span><b>Close Books</b><small>Return to board</small></span>
        </button>
      </div>
    `;
  }
  renderModal() {
    const modal = this.engine.modal;
    if (!modal || this.engine.wildcardReveal) {
      this.modalBackdrop.classList.add("is-hidden");
      return;
    }
    this.modalBackdrop.classList.remove("is-hidden");
    const human = this.engine.humanPlayer;
    const isLocal = this.engine.isLocalMultiplayer;
    const turnPrefix = isLocal ? `${human.name} \xB7 ` : "";
    if (modal.type === "buy_property" && modal.tileIndex !== void 0) {
      const def = BOARD_TILES[modal.tileIndex];
      const price = this.engine.getEffectivePrice(modal.tileIndex);
      const dist = def.district ? DISTRICTS[def.district] : null;
      const canAfford = human.cash >= price;
      const darkStamp = isDarkAccent(def.color);
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? "is-dark-bg" : ""}" style="background:${def.color};">${Y2K_ICONS.sparkle4}${turnPrefix}${dist ? dist.name.toUpperCase() : "PROPERTY"}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${def.name}</h2>
        <p class="modal-sub">Unowned street lot! Buying immediately builds a <b>Street Kiosk (Tier 1)</b>.</p>
        <div class="modal-stats">
          <div class="stat-box"><span>PRICE</span><strong>$${price}</strong></div>
          <div class="stat-box"><span>BASE RENT</span><strong>$${def.baseRent}</strong></div>
          <div class="stat-box"><span>UPGRADE</span><strong>$${def.upgradeCost}</strong></div>
        </div>
        <div class="modal-actions">
          <button id="m-buy" class="y2k-pill-btn btn-lime" ${canAfford ? "" : "disabled"}>
            <span class="btn-circle">${Y2K_ICONS.plus}</span>
            <span><b>Buy &amp; Build Kiosk</b><small>Pay $${price} (${human.name} Bal: $${human.cash})</small></span>
          </button>
          <button id="m-pass" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.arrowRight}</span>
            <span><b>Pass Turn</b><small>Save cash for later</small></span>
          </button>
        </div>
      `;
      document.getElementById("m-buy")?.addEventListener("click", () => this.engine.humanBuyProperty(modal.tileIndex));
      document.getElementById("m-pass")?.addEventListener("click", () => this.engine.humanPassOrCloseModal());
      return;
    }
    if (modal.type === "land_owned" && modal.tileIndex !== void 0) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex);
      const cost = this.engine.getEffectiveUpgradeCost(modal.tileIndex, human);
      const nextTierName = TIER_NAMES[Math.min(3, prop.tier + 1)];
      const canAfford = human.cash >= cost;
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.diamond}${isLocal ? `${human.name}'S TURF` : "YOUR TURF"} \xB7 TIER ${prop.tier}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${def.name}</h2>
        <p class="modal-sub">Renovate to <b>${nextTierName}</b>${prop.tier === 2 ? " \u2014 unlocks Co-Investment &amp; huge rent!" : " for higher rent!"}</p>
        <div class="modal-stats">
          <div class="stat-box"><span>CURRENT</span><strong>${TIER_NAMES[prop.tier]}</strong></div>
          <div class="stat-box"><span>NEXT TIER</span><strong>${nextTierName}</strong></div>
          <div class="stat-box"><span>COST</span><strong>$${cost}</strong></div>
        </div>
        <div class="modal-actions">
          <button id="m-upg" class="y2k-pill-btn btn-purple" ${canAfford ? "" : "disabled"}>
            <span class="btn-circle">${Y2K_ICONS.build}</span>
            <span><b>Renovate to ${nextTierName}</b><small>Pay $${cost}</small></span>
          </button>
          <button id="m-skip" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Keep Current</b><small>End turn</small></span>
          </button>
        </div>
      `;
      document.getElementById("m-upg")?.addEventListener("click", () => this.engine.humanUpgradeProperty(modal.tileIndex, true));
      document.getElementById("m-skip")?.addEventListener("click", () => this.engine.humanPassOrCloseModal());
      return;
    }
    if (modal.type === "opponent_property" && modal.tileIndex !== void 0) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex);
      const owner = this.engine.players.find((o) => o.id === prop.ownerId);
      const rent = modal.rentDue ?? 0;
      const buyoutCost = modal.buyoutCost ?? 0;
      const coInvestCost = modal.coInvestCost ?? 0;
      const canBuyout = human.cash >= buyoutCost;
      const canCoInvest = Boolean(modal.canCoInvest && human.cash >= coInvestCost);
      const ownerColor = owner?.color ?? "#FF5E9C";
      const darkStamp = isDarkAccent(ownerColor);
      const ownerIsHuman = Boolean(owner?.isHuman);
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? "is-dark-bg" : ""}" style="background:${ownerColor};">${Y2K_ICONS.crosshair}OWNED BY ${owner?.name ?? "RIVAL"}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${def.name}</h2>
        <p class="modal-sub">${TIER_NAMES[prop.tier]} \xB7 ${ownerIsHuman ? `${human.name} can pay rent, offer a Buyout to ${owner?.name}, or Co-Invest.` : "Pay rent, attempt a Hostile Buyout (bot secretly decides!), or Co-Invest."}</p>
        <div class="modal-actions">
          <button id="m-rent" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.coin}</span>
            <span><b>Pay Toll $${rent}</b><small>${rent === 0 ? "Blockade Riot waived toll!" : `Pay ${owner?.name}`}</small></span>
          </button>
          <button id="m-buyout" class="y2k-pill-btn btn-purple" ${canBuyout ? "" : "disabled"}>
            <span class="btn-circle">${Y2K_ICONS.bolt}</span>
            <span><b>${ownerIsHuman ? "Offer Buyout" : "Hostile Buyout"} ($${buyoutCost})</b><small>${ownerIsHuman ? `Ask ${owner?.name} to sell or defend` : `${owner?.name} secretly accepts or defends`}</small></span>
          </button>
          ${modal.canCoInvest ? `<button id="m-coinvest" class="y2k-pill-btn btn-lime" ${canCoInvest ? "" : "disabled"}>
                  <span class="btn-circle">${Y2K_ICONS.percent}</span>
                  <span><b>Co-Invest ($${coInvestCost})</b><small>Earn +0.4% yield every turn + 20% rent share</small></span>
                </button>` : ""}
        </div>
      `;
      document.getElementById("m-rent")?.addEventListener("click", () => this.engine.humanPayRent(modal.tileIndex));
      document.getElementById("m-buyout")?.addEventListener("click", () => this.engine.humanAttemptBuyout(modal.tileIndex));
      document.getElementById("m-coinvest")?.addEventListener("click", () => this.engine.humanCoInvest(modal.tileIndex));
      return;
    }
    if (modal.type === "buyout_offer" && modal.tileIndex !== void 0) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex);
      const owner = this.engine.players.find((o) => o.id === prop.ownerId);
      const buyer = this.engine.players.find((o) => o.id === modal.offerFromPlayerId) ?? human;
      const buyoutCost = modal.buyoutCost ?? 0;
      const rent = modal.rentDue ?? 0;
      const ownerColor = owner?.color ?? "#C1FC32";
      const darkStamp = isDarkAccent(ownerColor);
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? "is-dark-bg" : ""}" style="background:${ownerColor};">${Y2K_ICONS.bolt}${owner?.name ?? "OWNER"}'S DECISION</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">Buyout Offer: ${def.name}</h2>
        <p class="modal-sub"><b>${buyer.name}</b> offers <b>$${buyoutCost}</b> to buy ${def.name} from <b>${owner?.name ?? "Owner"}</b>!</p>
        <div class="modal-actions">
          <button id="m-buyout-accept" class="y2k-pill-btn btn-lime">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Accept &amp; Sell (+$${buyoutCost})</b><small>Transfer ${def.name} to ${buyer.name}</small></span>
          </button>
          <button id="m-buyout-reject" class="y2k-pill-btn btn-purple">
            <span class="btn-circle">${Y2K_ICONS.close}</span>
            <span><b>Defend Property</b><small>Reject buyout \xB7 ${buyer.name} pays $${rent} rent</small></span>
          </button>
        </div>
      `;
      document.getElementById("m-buyout-accept")?.addEventListener("click", () => this.engine.humanRespondBuyout(true));
      document.getElementById("m-buyout-reject")?.addEventListener("click", () => this.engine.humanRespondBuyout(false));
      return;
    }
    if (modal.type === "perk_pick" && modal.perkChoices) {
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm is-dark-bg" style="background:#7E50B5;">${Y2K_ICONS.orbitStar}${turnPrefix}PERK LAB \xB7 PICK 1</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${isLocal ? `Upgrade ${human.name}` : "Upgrade Your Tycoon"}</h2>
        <p class="modal-sub">Choose a permanent roguelike perk for this match!</p>
        <div class="modal-actions">
          ${modal.perkChoices.map(
        (pk, i) => `
            <button class="y2k-pill-btn ${i === 0 ? "btn-lime" : i === 1 ? "btn-purple" : "btn-white"}" data-pick-perk="${pk.id}">
              <span class="btn-circle">${Y2K_ICONS.sparkle4}</span>
              <span><b>${pk.name} <em class="inline-tag">${pk.badge}</em></b><small>${pk.description}</small></span>
            </button>
          `
      ).join("")}
        </div>
      `;
      this.modalCard.querySelectorAll("[data-pick-perk]").forEach((b) => {
        b.addEventListener("click", () => this.engine.humanPickPerk(b.dataset.pickPerk));
      });
      return;
    }
    if (modal.type === "event_alert") {
      const accent = modal.eventAccent ?? "#FF5E9C";
      const darkStamp = isDarkAccent(accent);
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? "is-dark-bg" : ""}" style="background:${accent};">${Y2K_ICONS.starburst}${modal.eventTag ?? "WILDCARD"}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${modal.eventTitle ?? "Wildcard Event"}</h2>
        <p class="modal-sub">${modal.eventBody ?? ""}</p>
        <div class="modal-actions">
          <button id="m-ok" class="y2k-pill-btn btn-lime">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Got It!</b><small>Continue match</small></span>
          </button>
        </div>
      `;
      document.getElementById("m-ok")?.addEventListener("click", () => this.engine.humanPassOrCloseModal());
      return;
    }
    if (modal.type === "upgrade_drawer") {
      const allOwned = this.engine.getOwnedProperties(human.id);
      const owned = allOwned.filter((p) => p.tier < 3);
      const emptyMsg = allOwned.length === 0 ? `${isLocal ? `${human.name} doesn't` : "You don't"} own any properties yet. Claim street lots first!` : `All ${isLocal ? `${human.name}'s` : "your"} properties are maxed out!`;
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.build}${turnPrefix}RENOVATION STUDIO</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">Upgrade Buildings</h2>
        <p class="modal-sub">Balance: <b>$${human.cash}</b> \xB7 Max out Towers to unlock Co-Investments!</p>
        <div class="modal-actions upgrade-scroll">
          ${owned.length === 0 ? `<p class="modal-sub">${emptyMsg}</p>` : owned.map((pr) => {
        const def = BOARD_TILES[pr.tileIndex];
        const cost = this.engine.getEffectiveUpgradeCost(pr.tileIndex, human);
        const nextName = TIER_NAMES[pr.tier + 1];
        const afford = human.cash >= cost;
        const darkTier = isDarkAccent(def.color);
        return `
                    <button class="y2k-pill-btn btn-white" data-upg-tile="${pr.tileIndex}" ${afford ? "" : "disabled"}>
                      <span class="btn-circle" style="background:${def.color};color:${darkTier ? "#FFFFFF" : "#121214"};">T${pr.tier}</span>
                      <span><b>${def.name} \u2192 ${nextName}</b><small>Cost: $${cost}</small></span>
                    </button>
                  `;
      }).join("")}
          <button id="m-close-upg" class="y2k-pill-btn btn-purple">
            <span class="btn-circle">${Y2K_ICONS.close}</span>
            <span><b>Back to Board</b><small>Ready to roll</small></span>
          </button>
        </div>
      `;
      this.modalCard.querySelectorAll("[data-upg-tile]").forEach((b) => {
        b.addEventListener("click", () => {
          this.engine.humanUpgradeProperty(Number(b.dataset.upgTile), false);
        });
      });
      document.getElementById("m-close-upg")?.addEventListener("click", () => this.engine.humanPassOrCloseModal());
    }
  }
  renderGameOver() {
    const winner = this.engine.winner;
    const isLocal = this.engine.isLocalMultiplayer;
    const isHumanWin = Boolean(winner?.isHuman);
    const titleEl = document.getElementById("go-title");
    const subEl = document.getElementById("go-sub");
    const boardEl = document.getElementById("go-standings");
    if (titleEl) {
      titleEl.innerHTML = isLocal ? `${winner?.name ?? "P1"} <span class="script-accent">crowned!</span>` : isHumanWin ? `STREET <span class="script-accent">crowned!</span>` : `MATCH <span class="script-accent">over!</span>`;
    }
    if (subEl) {
      subEl.textContent = isLocal ? `${winner?.name ?? "Player 1"} dominated the Local Multiplayer match!` : isHumanWin ? "You dominated Kiraku Board Game and outbuilt every rival!" : `${winner?.name ?? "A rival bot"} claimed the Kiraku Board Game crown.`;
    }
    if (boardEl) {
      const ranked = [...this.engine.players].sort((a, b) => {
        if (a.bankrupt !== b.bankrupt) return a.bankrupt ? 1 : -1;
        return this.engine.getNetWorth(b) - this.engine.getNetWorth(a);
      });
      boardEl.innerHTML = ranked.map(
        (p, i) => `
        <div class="go-row ${i === 0 ? "is-winner" : ""}">
          <span class="go-rank">#${i + 1}</span>
          <span class="go-name" style="color:${p.color};">${getAvatarIconSvg(p.avatar)} ${p.name}</span>
          <span class="go-nw">${p.bankrupt ? "BANKRUPT" : `$${this.engine.getNetWorth(p).toLocaleString()}`}</span>
        </div>
      `
      ).join("");
    }
  }
};

// src/main.ts
var SAVE_SLOT_KEY = "kiraku_active_match_v1";
var SETTINGS_KEY = "kiraku_settings_v1";
var MENU_PREFS_KEY = "kiraku_menu_prefs_v1";
var DEFAULT_MENU_PREFS = {
  mode: "bots",
  botCount: 1,
  localPlayerCount: 2,
  playerAvatar: "crown",
  playerColor: "#C1FC32",
  maxRounds: 20,
  roundPreset: "basic",
  botDifficulty: "normal"
};
function sanitizeMenuPrefs(raw) {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_MENU_PREFS };
  const obj = raw;
  const mode = obj.mode === "local" ? "local" : "bots";
  const botCount = obj.botCount === 2 ? 2 : obj.botCount === 3 ? 3 : 1;
  const localPlayerCount = obj.localPlayerCount === 3 ? 3 : obj.localPlayerCount === 4 ? 4 : 2;
  const validPresetId = obj.roundPreset === "pro" || obj.roundPreset === "businessman" ? obj.roundPreset : "basic";
  const preset = ROUND_PRESETS.find((r) => r.id === validPresetId) ?? ROUND_PRESETS[0];
  const playerAvatar = AVATAR_OPTIONS.some((a) => a.id === obj.playerAvatar) ? obj.playerAvatar : DEFAULT_MENU_PREFS.playerAvatar;
  const playerColor = typeof obj.playerColor === "string" && ACCENT_COLORS.some((c) => c.hex === obj.playerColor) ? obj.playerColor : DEFAULT_MENU_PREFS.playerColor;
  return {
    mode,
    botCount,
    localPlayerCount,
    playerAvatar,
    playerColor,
    maxRounds: preset.rounds,
    roundPreset: preset.id,
    botDifficulty: preset.botDifficulty
  };
}
async function bootstrap() {
  const canvas = document.getElementById("game-canvas");
  const sound = new SoundController();
  const engine = new GameEngine();
  const boardScene = new BoardScene(canvas, (tileIndex) => {
    const human = engine.humanPlayer;
    if (engine.screen === "playing" && engine.phase === "await_roll" && engine.activePlayer.isHuman && human && engine.properties.get(tileIndex)?.ownerId === human.id) {
      engine.openUpgradeDrawer();
    }
  });
  let saveTimer = null;
  let lastSavedMatch = null;
  let currentSettings = {
    slowMovements: false,
    muted: sound.isMuted()
  };
  const persistSettings = (settings) => {
    currentSettings = { ...settings };
    void saveState(SETTINGS_KEY, currentSettings);
    try {
      window.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(currentSettings));
    } catch {
    }
  };
  const persistMenuPrefs = (prefs) => {
    const clean = sanitizeMenuPrefs(prefs);
    void saveState(MENU_PREFS_KEY, clean);
    try {
      window.localStorage?.setItem(MENU_PREFS_KEY, JSON.stringify(clean));
    } catch {
    }
  };
  const applySlowMovements = (enabled, save = true) => {
    engine.slowMovements = enabled;
    boardScene.setSlowMovements(enabled);
    if (save) {
      persistSettings({ ...currentSettings, slowMovements: enabled });
    } else {
      currentSettings.slowMovements = enabled;
    }
    syncWindowGameState();
  };
  const flushSaveNow = () => {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    const snap = engine.exportSaveState();
    if (!snap) return;
    lastSavedMatch = snap;
    void saveState(SAVE_SLOT_KEY, snap);
    try {
      window.localStorage?.setItem(SAVE_SLOT_KEY, JSON.stringify(snap));
    } catch {
    }
  };
  const scheduleSave = () => {
    if (engine.screen !== "playing") return;
    if (saveTimer !== null) return;
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      flushSaveNow();
    }, 180);
  };
  const clearSavedMatch = () => {
    if (saveTimer !== null) {
      window.clearTimeout(saveTimer);
      saveTimer = null;
    }
    lastSavedMatch = null;
    void deleteState(SAVE_SLOT_KEY);
    try {
      window.localStorage?.removeItem(SAVE_SLOT_KEY);
    } catch {
    }
    ui.setSavedMatch(null);
  };
  const ui = new UIController(engine, sound, {
    onFocusTile: (tileIndex) => {
      boardScene.focusTile(tileIndex);
    },
    onStartNewMatch: () => {
      boardScene.syncPlayers(engine.players);
      flushSaveNow();
    },
    onResumeMatch: () => {
      if (!lastSavedMatch) return;
      if (engine.restoreSavedGame(lastSavedMatch)) {
        boardScene.syncPlayers(engine.players);
        const blockDist = engine.activeEvent?.id === "blockade_riot" ? engine.activeEvent.targetDistrict : void 0;
        boardScene.syncProperties(engine.properties, engine.players, blockDist);
        flushSaveNow();
      }
    },
    onResetSavedMatch: () => {
      clearSavedMatch();
    },
    onQuitToMenu: () => {
      flushSaveNow();
      ui.setSavedMatch(lastSavedMatch);
    },
    onToggleSlowMovements: (enabled) => {
      applySlowMovements(enabled, true);
    },
    onToggleMute: (muted) => {
      persistSettings({ ...currentSettings, muted });
    },
    onMenuPrefsChanged: (prefs) => {
      persistMenuPrefs(prefs);
    }
  });
  engine.on("sfx", (key) => sound.play(key));
  engine.on("diceRolled", (d1, d2) => boardScene.rollDiceVisual(d1, d2));
  engine.on("tokenHop", (pid, tileIdx, pIdx, total) => {
    boardScene.hopTokenToTile(pid, tileIdx, pIdx, total);
  });
  engine.on("cameraMode", (mode, pid) => boardScene.setCameraMode(mode, pid));
  engine.on("highlightTile", (tileIdx, col) => boardScene.setHighlightTile(tileIdx, col));
  engine.on("propertiesChanged", () => {
    const blockDist = engine.activeEvent?.id === "blockade_riot" ? engine.activeEvent.targetDistrict : void 0;
    boardScene.syncProperties(engine.properties, engine.players, blockDist);
    scheduleSave();
  });
  engine.on("matchFinished", () => {
    clearSavedMatch();
  });
  engine.on("stateChanged", () => {
    for (const p of engine.players) {
      boardScene.setTokenVisibility(p.id, !p.bankrupt);
    }
    syncWindowGameState();
    if (engine.screen === "playing") {
      scheduleSave();
    }
  });
  registerAutoSave(() => engine.exportSaveState(), {
    key: SAVE_SLOT_KEY,
    intervalMs: 1e4
  });
  window.addEventListener("pagehide", () => flushSaveNow());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushSaveNow();
  });
  const syncWindowGameState = () => {
    const human = engine.humanPlayer;
    const netWorth = human ? engine.getNetWorth(human) : 0;
    const handle = window.game;
    if (!handle) return;
    handle.state.screen = engine.screen;
    handle.state.score = netWorth;
    handle.state.lives = human && !human.bankrupt ? 1 : 0;
    handle.state.round = engine.round;
    handle.state.maxRounds = engine.maxRounds;
    handle.state.botDifficulty = engine.botDifficulty;
    handle.state.mode = engine.currentConfig.mode;
    handle.state.slowMovements = engine.slowMovements;
    handle.state.phase = engine.phase;
    handle.state.activePlayerId = engine.activePlayer?.id ?? "";
    handle.state.playersCount = engine.players.length;
    handle.state.activeEvent = engine.activeEvent?.name ?? null;
    handle.state.winnerName = engine.winner?.name ?? null;
    handle.state.player = {
      cash: human?.cash ?? 0,
      netWorth,
      tileIndex: human?.tileIndex ?? 0,
      properties: human ? engine.getOwnedProperties(human.id).length : 0,
      districts: human ? engine.getOwnedDistricts(human.id).length : 0,
      perks: human?.perks.length ?? 0
    };
  };
  const gameHandle = {
    state: {
      screen: "title",
      score: 0,
      lives: 1,
      round: 1,
      maxRounds: MAX_ROUNDS,
      botDifficulty: "normal",
      mode: "bots",
      slowMovements: false,
      phase: "await_roll",
      activePlayerId: "",
      player: { cash: 0, netWorth: 0, tileIndex: 0, properties: 0, districts: 0, perks: 0 },
      playersCount: 0,
      activeEvent: null,
      winnerName: null
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        engine.update(dt);
        boardScene.update(dt);
        ui.update(dt);
      }
      syncWindowGameState();
    },
    pause() {
      engine.paused = true;
    },
    resume() {
      engine.paused = false;
    },
    triggerRoll() {
      engine.rollDice();
    },
    startMatch(botCount = 1, maxRounds = 20, mode = "bots", localPlayerCount = 2) {
      const roundPreset = maxRounds === 60 ? "pro" : maxRounds === 40 ? "businessman" : "basic";
      const botDifficulty = maxRounds === 60 ? "medium" : "normal";
      engine.startNewGame({
        mode,
        botCount,
        localPlayerCount,
        playerAvatar: "crown",
        playerColor: "#C1FC32",
        maxRounds,
        roundPreset,
        botDifficulty
      });
      boardScene.syncPlayers(engine.players);
      flushSaveNow();
      syncWindowGameState();
    }
  };
  window.game = gameHandle;
  const onResize = () => boardScene.handleResize();
  window.addEventListener("resize", onResize);
  const loadSavedMatchSafe = async () => {
    const fromPlatform = await loadState(SAVE_SLOT_KEY, null);
    if (fromPlatform && fromPlatform.schemaVersion === 1 && Array.isArray(fromPlatform.players)) {
      return fromPlatform;
    }
    try {
      const raw = window.localStorage?.getItem(SAVE_SLOT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.schemaVersion === 1 && Array.isArray(parsed.players)) {
          return parsed;
        }
      }
    } catch {
    }
    return null;
  };
  const loadSettingsSafe = async () => {
    const defaultMuted = sound.isMuted();
    const parseSettings = (obj) => {
      if (!obj || typeof obj !== "object") return null;
      const rec = obj;
      if (typeof rec.slowMovements !== "boolean" && typeof rec.muted !== "boolean") return null;
      return {
        slowMovements: typeof rec.slowMovements === "boolean" ? rec.slowMovements : false,
        muted: typeof rec.muted === "boolean" ? rec.muted : defaultMuted
      };
    };
    const fromPlatform = parseSettings(await loadState(SETTINGS_KEY, null));
    if (fromPlatform) return fromPlatform;
    try {
      const raw = window.localStorage?.getItem(SETTINGS_KEY);
      if (raw) {
        const parsed = parseSettings(JSON.parse(raw));
        if (parsed) return parsed;
      }
    } catch {
    }
    return { slowMovements: false, muted: defaultMuted };
  };
  const loadMenuPrefsSafe = async () => {
    const fromPlatform = await loadState(MENU_PREFS_KEY, null);
    if (fromPlatform && typeof fromPlatform === "object") {
      return sanitizeMenuPrefs(fromPlatform);
    }
    try {
      const raw = window.localStorage?.getItem(MENU_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return sanitizeMenuPrefs(parsed);
        }
      }
    } catch {
    }
    return { ...DEFAULT_MENU_PREFS };
  };
  const [, , , savedMatch, savedSettings, savedMenuPrefs] = await Promise.all([
    document.fonts.ready,
    boardScene.loadModels(),
    sound.preload(),
    loadSavedMatchSafe(),
    loadSettingsSafe(),
    loadMenuPrefsSafe()
  ]);
  currentSettings = { ...savedSettings };
  sound.setMuted(savedSettings.muted);
  applySlowMovements(savedSettings.slowMovements, false);
  lastSavedMatch = savedMatch;
  boardScene.refreshBoardTextures();
  ui.applyMenuPrefs(savedMenuPrefs);
  ui.syncMuteUI();
  ui.setSavedMatch(lastSavedMatch);
  ui.setSlowMovements(savedSettings.slowMovements);
  ui.setReady();
  ui.render();
  syncWindowGameState();
  const timer = new THREE3.Timer();
  const tick = (now) => {
    requestAnimationFrame(tick);
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05);
    engine.update(dt);
    boardScene.update(dt);
    ui.update(dt);
    boardScene.render();
  };
  requestAnimationFrame(tick);
}
bootstrap().catch((err) => {
  console.error("Kiraku Board Game boot error:", err);
});
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4LmpzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW9NYW5hZ2VyLnRzIiwgIi4uL3NyYy9ib2FyZFNjZW5lLnRzIiwgIi4uL3NyYy9ib2FyZERhdGEudHMiLCAiLi4vc3JjL3NoYWRlcldhcm11cC50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9nYW1lRW5naW5lLnRzIiwgIi4uL3NyYy90eXBlcy50cyIsICIuLi9zcmMveTJrSWNvbnMudHMiLCAiLi4vc3JjL3VpQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IGRlbGV0ZVN0YXRlLCBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpb01hbmFnZXInO1xuaW1wb3J0IHsgQm9hcmRTY2VuZSB9IGZyb20gJy4vYm9hcmRTY2VuZSc7XG5pbXBvcnQgeyBHYW1lRW5naW5lLCBNQVhfUk9VTkRTIH0gZnJvbSAnLi9nYW1lRW5naW5lJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWlDb250cm9sbGVyJztcbmltcG9ydCB7IEFDQ0VOVF9DT0xPUlMsIEFWQVRBUl9PUFRJT05TIH0gZnJvbSAnLi9ib2FyZERhdGEnO1xuaW1wb3J0IHsgUk9VTkRfUFJFU0VUUyB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBBdmF0YXJJZCwgR2FtZUNvbmZpZywgR2FtZUhhbmRsZSwgUm91bmRQcmVzZXRJZCwgU2F2ZWRNYXRjaFN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfU0xPVF9LRVkgPSAna2lyYWt1X2FjdGl2ZV9tYXRjaF92MSc7XG5jb25zdCBTRVRUSU5HU19LRVkgPSAna2lyYWt1X3NldHRpbmdzX3YxJztcbmNvbnN0IE1FTlVfUFJFRlNfS0VZID0gJ2tpcmFrdV9tZW51X3ByZWZzX3YxJztcblxuaW50ZXJmYWNlIFNhdmVkU2V0dGluZ3Mge1xuICBzbG93TW92ZW1lbnRzOiBib29sZWFuO1xuICBtdXRlZDogYm9vbGVhbjtcbn1cblxuY29uc3QgREVGQVVMVF9NRU5VX1BSRUZTOiBHYW1lQ29uZmlnID0ge1xuICBtb2RlOiAnYm90cycsXG4gIGJvdENvdW50OiAxLFxuICBsb2NhbFBsYXllckNvdW50OiAyLFxuICBwbGF5ZXJBdmF0YXI6ICdjcm93bicsXG4gIHBsYXllckNvbG9yOiAnI0MxRkMzMicsXG4gIG1heFJvdW5kczogMjAsXG4gIHJvdW5kUHJlc2V0OiAnYmFzaWMnLFxuICBib3REaWZmaWN1bHR5OiAnbm9ybWFsJyxcbn07XG5cbmZ1bmN0aW9uIHNhbml0aXplTWVudVByZWZzKHJhdzogdW5rbm93bik6IEdhbWVDb25maWcge1xuICBpZiAoIXJhdyB8fCB0eXBlb2YgcmF3ICE9PSAnb2JqZWN0JykgcmV0dXJuIHsgLi4uREVGQVVMVF9NRU5VX1BSRUZTIH07XG4gIGNvbnN0IG9iaiA9IHJhdyBhcyBQYXJ0aWFsPEdhbWVDb25maWc+O1xuICBjb25zdCBtb2RlID0gb2JqLm1vZGUgPT09ICdsb2NhbCcgPyAnbG9jYWwnIDogJ2JvdHMnO1xuICBjb25zdCBib3RDb3VudDogMSB8IDIgfCAzID0gb2JqLmJvdENvdW50ID09PSAyID8gMiA6IG9iai5ib3RDb3VudCA9PT0gMyA/IDMgOiAxO1xuICBjb25zdCBsb2NhbFBsYXllckNvdW50OiAyIHwgMyB8IDQgPVxuICAgIG9iai5sb2NhbFBsYXllckNvdW50ID09PSAzID8gMyA6IG9iai5sb2NhbFBsYXllckNvdW50ID09PSA0ID8gNCA6IDI7XG4gIGNvbnN0IHZhbGlkUHJlc2V0SWQ6IFJvdW5kUHJlc2V0SWQgPVxuICAgIG9iai5yb3VuZFByZXNldCA9PT0gJ3BybycgfHwgb2JqLnJvdW5kUHJlc2V0ID09PSAnYnVzaW5lc3NtYW4nID8gb2JqLnJvdW5kUHJlc2V0IDogJ2Jhc2ljJztcbiAgY29uc3QgcHJlc2V0ID0gUk9VTkRfUFJFU0VUUy5maW5kKChyKSA9PiByLmlkID09PSB2YWxpZFByZXNldElkKSA/PyBST1VORF9QUkVTRVRTWzBdO1xuICBjb25zdCBwbGF5ZXJBdmF0YXI6IEF2YXRhcklkID0gQVZBVEFSX09QVElPTlMuc29tZSgoYSkgPT4gYS5pZCA9PT0gb2JqLnBsYXllckF2YXRhcilcbiAgICA/IChvYmoucGxheWVyQXZhdGFyIGFzIEF2YXRhcklkKVxuICAgIDogREVGQVVMVF9NRU5VX1BSRUZTLnBsYXllckF2YXRhcjtcbiAgY29uc3QgcGxheWVyQ29sb3IgPVxuICAgIHR5cGVvZiBvYmoucGxheWVyQ29sb3IgPT09ICdzdHJpbmcnICYmIEFDQ0VOVF9DT0xPUlMuc29tZSgoYykgPT4gYy5oZXggPT09IG9iai5wbGF5ZXJDb2xvcilcbiAgICAgID8gb2JqLnBsYXllckNvbG9yXG4gICAgICA6IERFRkFVTFRfTUVOVV9QUkVGUy5wbGF5ZXJDb2xvcjtcbiAgcmV0dXJuIHtcbiAgICBtb2RlLFxuICAgIGJvdENvdW50LFxuICAgIGxvY2FsUGxheWVyQ291bnQsXG4gICAgcGxheWVyQXZhdGFyLFxuICAgIHBsYXllckNvbG9yLFxuICAgIG1heFJvdW5kczogcHJlc2V0LnJvdW5kcyxcbiAgICByb3VuZFByZXNldDogcHJlc2V0LmlkLFxuICAgIGJvdERpZmZpY3VsdHk6IHByZXNldC5ib3REaWZmaWN1bHR5LFxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZENvbnRyb2xsZXIoKTtcbiAgY29uc3QgZW5naW5lID0gbmV3IEdhbWVFbmdpbmUoKTtcbiAgY29uc3QgYm9hcmRTY2VuZSA9IG5ldyBCb2FyZFNjZW5lKGNhbnZhcywgKHRpbGVJbmRleCkgPT4ge1xuICAgIC8vIENsaWNraW5nIGFuIG93bmVkIHByb3BlcnR5IHRpbGUgb24geW91ciB0dXJuIG9wZW5zIHVwZ3JhZGUgZHJhd2VyXG4gICAgY29uc3QgaHVtYW4gPSBlbmdpbmUuaHVtYW5QbGF5ZXI7XG4gICAgaWYgKFxuICAgICAgZW5naW5lLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICBlbmdpbmUucGhhc2UgPT09ICdhd2FpdF9yb2xsJyAmJlxuICAgICAgZW5naW5lLmFjdGl2ZVBsYXllci5pc0h1bWFuICYmXG4gICAgICBodW1hbiAmJlxuICAgICAgZW5naW5lLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk/Lm93bmVySWQgPT09IGh1bWFuLmlkXG4gICAgKSB7XG4gICAgICBlbmdpbmUub3BlblVwZ3JhZGVEcmF3ZXIoKTtcbiAgICB9XG4gIH0pO1xuXG4gIGxldCBzYXZlVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBsZXQgbGFzdFNhdmVkTWF0Y2g6IFNhdmVkTWF0Y2hTdGF0ZSB8IG51bGwgPSBudWxsO1xuICBsZXQgY3VycmVudFNldHRpbmdzOiBTYXZlZFNldHRpbmdzID0ge1xuICAgIHNsb3dNb3ZlbWVudHM6IGZhbHNlLFxuICAgIG11dGVkOiBzb3VuZC5pc011dGVkKCksXG4gIH07XG5cbiAgY29uc3QgcGVyc2lzdFNldHRpbmdzID0gKHNldHRpbmdzOiBTYXZlZFNldHRpbmdzKSA9PiB7XG4gICAgY3VycmVudFNldHRpbmdzID0geyAuLi5zZXR0aW5ncyB9O1xuICAgIHZvaWQgc2F2ZVN0YXRlKFNFVFRJTkdTX0tFWSwgY3VycmVudFNldHRpbmdzKTtcbiAgICB0cnkge1xuICAgICAgd2luZG93LmxvY2FsU3RvcmFnZT8uc2V0SXRlbShTRVRUSU5HU19LRVksIEpTT04uc3RyaW5naWZ5KGN1cnJlbnRTZXR0aW5ncykpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU2FuZGJveGVkIGlmcmFtZSB3aXRob3V0IGxvY2FsU3RvcmFnZSBhY2Nlc3M7IHBsYXRmb3JtIHN0b3JhZ2UgaGFuZGxlcyBwZXJzaXN0ZW5jZVxuICAgIH1cbiAgfTtcblxuICBjb25zdCBwZXJzaXN0TWVudVByZWZzID0gKHByZWZzOiBHYW1lQ29uZmlnKSA9PiB7XG4gICAgY29uc3QgY2xlYW4gPSBzYW5pdGl6ZU1lbnVQcmVmcyhwcmVmcyk7XG4gICAgdm9pZCBzYXZlU3RhdGUoTUVOVV9QUkVGU19LRVksIGNsZWFuKTtcbiAgICB0cnkge1xuICAgICAgd2luZG93LmxvY2FsU3RvcmFnZT8uc2V0SXRlbShNRU5VX1BSRUZTX0tFWSwgSlNPTi5zdHJpbmdpZnkoY2xlYW4pKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNhbmRib3hlZCBpZnJhbWUgd2l0aG91dCBsb2NhbFN0b3JhZ2UgYWNjZXNzOyBwbGF0Zm9ybSBzdG9yYWdlIGhhbmRsZXMgcGVyc2lzdGVuY2VcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYXBwbHlTbG93TW92ZW1lbnRzID0gKGVuYWJsZWQ6IGJvb2xlYW4sIHNhdmUgPSB0cnVlKSA9PiB7XG4gICAgZW5naW5lLnNsb3dNb3ZlbWVudHMgPSBlbmFibGVkO1xuICAgIGJvYXJkU2NlbmUuc2V0U2xvd01vdmVtZW50cyhlbmFibGVkKTtcbiAgICBpZiAoc2F2ZSkge1xuICAgICAgcGVyc2lzdFNldHRpbmdzKHsgLi4uY3VycmVudFNldHRpbmdzLCBzbG93TW92ZW1lbnRzOiBlbmFibGVkIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdXJyZW50U2V0dGluZ3Muc2xvd01vdmVtZW50cyA9IGVuYWJsZWQ7XG4gICAgfVxuICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgfTtcblxuICBjb25zdCBmbHVzaFNhdmVOb3cgPSAoKSA9PiB7XG4gICAgaWYgKHNhdmVUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dChzYXZlVGltZXIpO1xuICAgICAgc2F2ZVRpbWVyID0gbnVsbDtcbiAgICB9XG4gICAgY29uc3Qgc25hcCA9IGVuZ2luZS5leHBvcnRTYXZlU3RhdGUoKTtcbiAgICBpZiAoIXNuYXApIHJldHVybjtcbiAgICBsYXN0U2F2ZWRNYXRjaCA9IHNuYXA7XG4gICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9TTE9UX0tFWSwgc25hcCk7XG4gICAgdHJ5IHtcbiAgICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oU0FWRV9TTE9UX0tFWSwgSlNPTi5zdHJpbmdpZnkoc25hcCkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU2FuZGJveGVkIGlmcmFtZSB3aXRob3V0IGxvY2FsU3RvcmFnZSBhY2Nlc3M7IHBsYXRmb3JtIHN0b3JhZ2UgaGFuZGxlcyBwZXJzaXN0ZW5jZVxuICAgIH1cbiAgfTtcblxuICBjb25zdCBzY2hlZHVsZVNhdmUgPSAoKSA9PiB7XG4gICAgaWYgKGVuZ2luZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmIChzYXZlVGltZXIgIT09IG51bGwpIHJldHVybjtcbiAgICBzYXZlVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBzYXZlVGltZXIgPSBudWxsO1xuICAgICAgZmx1c2hTYXZlTm93KCk7XG4gICAgfSwgMTgwKTtcbiAgfTtcblxuICBjb25zdCBjbGVhclNhdmVkTWF0Y2ggPSAoKSA9PiB7XG4gICAgaWYgKHNhdmVUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dChzYXZlVGltZXIpO1xuICAgICAgc2F2ZVRpbWVyID0gbnVsbDtcbiAgICB9XG4gICAgbGFzdFNhdmVkTWF0Y2ggPSBudWxsO1xuICAgIHZvaWQgZGVsZXRlU3RhdGUoU0FWRV9TTE9UX0tFWSk7XG4gICAgdHJ5IHtcbiAgICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oU0FWRV9TTE9UX0tFWSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgaWYgc2FuZGJveGVkXG4gICAgfVxuICAgIHVpLnNldFNhdmVkTWF0Y2gobnVsbCk7XG4gIH07XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKGVuZ2luZSwgc291bmQsIHtcbiAgICBvbkZvY3VzVGlsZTogKHRpbGVJbmRleDogbnVtYmVyKSA9PiB7XG4gICAgICBib2FyZFNjZW5lLmZvY3VzVGlsZSh0aWxlSW5kZXgpO1xuICAgIH0sXG4gICAgb25TdGFydE5ld01hdGNoOiAoKSA9PiB7XG4gICAgICBib2FyZFNjZW5lLnN5bmNQbGF5ZXJzKGVuZ2luZS5wbGF5ZXJzKTtcbiAgICAgIGZsdXNoU2F2ZU5vdygpO1xuICAgIH0sXG4gICAgb25SZXN1bWVNYXRjaDogKCkgPT4ge1xuICAgICAgaWYgKCFsYXN0U2F2ZWRNYXRjaCkgcmV0dXJuO1xuICAgICAgaWYgKGVuZ2luZS5yZXN0b3JlU2F2ZWRHYW1lKGxhc3RTYXZlZE1hdGNoKSkge1xuICAgICAgICBib2FyZFNjZW5lLnN5bmNQbGF5ZXJzKGVuZ2luZS5wbGF5ZXJzKTtcbiAgICAgICAgY29uc3QgYmxvY2tEaXN0ID1cbiAgICAgICAgICBlbmdpbmUuYWN0aXZlRXZlbnQ/LmlkID09PSAnYmxvY2thZGVfcmlvdCcgPyBlbmdpbmUuYWN0aXZlRXZlbnQudGFyZ2V0RGlzdHJpY3QgOiB1bmRlZmluZWQ7XG4gICAgICAgIGJvYXJkU2NlbmUuc3luY1Byb3BlcnRpZXMoZW5naW5lLnByb3BlcnRpZXMsIGVuZ2luZS5wbGF5ZXJzLCBibG9ja0Rpc3QpO1xuICAgICAgICBmbHVzaFNhdmVOb3coKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIG9uUmVzZXRTYXZlZE1hdGNoOiAoKSA9PiB7XG4gICAgICBjbGVhclNhdmVkTWF0Y2goKTtcbiAgICB9LFxuICAgIG9uUXVpdFRvTWVudTogKCkgPT4ge1xuICAgICAgZmx1c2hTYXZlTm93KCk7XG4gICAgICB1aS5zZXRTYXZlZE1hdGNoKGxhc3RTYXZlZE1hdGNoKTtcbiAgICB9LFxuICAgIG9uVG9nZ2xlU2xvd01vdmVtZW50czogKGVuYWJsZWQ6IGJvb2xlYW4pID0+IHtcbiAgICAgIGFwcGx5U2xvd01vdmVtZW50cyhlbmFibGVkLCB0cnVlKTtcbiAgICB9LFxuICAgIG9uVG9nZ2xlTXV0ZTogKG11dGVkOiBib29sZWFuKSA9PiB7XG4gICAgICBwZXJzaXN0U2V0dGluZ3MoeyAuLi5jdXJyZW50U2V0dGluZ3MsIG11dGVkIH0pO1xuICAgIH0sXG4gICAgb25NZW51UHJlZnNDaGFuZ2VkOiAocHJlZnM6IEdhbWVDb25maWcpID0+IHtcbiAgICAgIHBlcnNpc3RNZW51UHJlZnMocHJlZnMpO1xuICAgIH0sXG4gIH0pO1xuXG4gIC8vIFdpcmUgZW5naW5lIGV2ZW50cyB0byAzRCBib2FyZCAmIGF1ZGlvXG4gIGVuZ2luZS5vbignc2Z4JywgKGtleSkgPT4gc291bmQucGxheShrZXkpKTtcbiAgZW5naW5lLm9uKCdkaWNlUm9sbGVkJywgKGQxLCBkMikgPT4gYm9hcmRTY2VuZS5yb2xsRGljZVZpc3VhbChkMSwgZDIpKTtcbiAgZW5naW5lLm9uKCd0b2tlbkhvcCcsIChwaWQsIHRpbGVJZHgsIHBJZHgsIHRvdGFsKSA9PiB7XG4gICAgYm9hcmRTY2VuZS5ob3BUb2tlblRvVGlsZShwaWQsIHRpbGVJZHgsIHBJZHgsIHRvdGFsKTtcbiAgfSk7XG4gIGVuZ2luZS5vbignY2FtZXJhTW9kZScsIChtb2RlLCBwaWQpID0+IGJvYXJkU2NlbmUuc2V0Q2FtZXJhTW9kZShtb2RlLCBwaWQpKTtcbiAgZW5naW5lLm9uKCdoaWdobGlnaHRUaWxlJywgKHRpbGVJZHgsIGNvbCkgPT4gYm9hcmRTY2VuZS5zZXRIaWdobGlnaHRUaWxlKHRpbGVJZHgsIGNvbCkpO1xuICBlbmdpbmUub24oJ3Byb3BlcnRpZXNDaGFuZ2VkJywgKCkgPT4ge1xuICAgIGNvbnN0IGJsb2NrRGlzdCA9XG4gICAgICBlbmdpbmUuYWN0aXZlRXZlbnQ/LmlkID09PSAnYmxvY2thZGVfcmlvdCcgPyBlbmdpbmUuYWN0aXZlRXZlbnQudGFyZ2V0RGlzdHJpY3QgOiB1bmRlZmluZWQ7XG4gICAgYm9hcmRTY2VuZS5zeW5jUHJvcGVydGllcyhlbmdpbmUucHJvcGVydGllcywgZW5naW5lLnBsYXllcnMsIGJsb2NrRGlzdCk7XG4gICAgc2NoZWR1bGVTYXZlKCk7XG4gIH0pO1xuICBlbmdpbmUub24oJ21hdGNoRmluaXNoZWQnLCAoKSA9PiB7XG4gICAgY2xlYXJTYXZlZE1hdGNoKCk7XG4gIH0pO1xuICBlbmdpbmUub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgZW5naW5lLnBsYXllcnMpIHtcbiAgICAgIGJvYXJkU2NlbmUuc2V0VG9rZW5WaXNpYmlsaXR5KHAuaWQsICFwLmJhbmtydXB0KTtcbiAgICB9XG4gICAgc3luY1dpbmRvd0dhbWVTdGF0ZSgpO1xuICAgIGlmIChlbmdpbmUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHNjaGVkdWxlU2F2ZSgpO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gQXV0by1zYXZlIG9uIHRhYiBjbG9zZSAvIHZpc2liaWxpdHkgaGlkZSAvIHBlcmlvZGljIGhvc3QgY2hlY2twb2ludFxuICByZWdpc3RlckF1dG9TYXZlKCgpID0+IGVuZ2luZS5leHBvcnRTYXZlU3RhdGUoKSwge1xuICAgIGtleTogU0FWRV9TTE9UX0tFWSxcbiAgICBpbnRlcnZhbE1zOiAxMDAwMCxcbiAgfSk7XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IGZsdXNoU2F2ZU5vdygpKTtcbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsICgpID0+IHtcbiAgICBpZiAoZG9jdW1lbnQudmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgZmx1c2hTYXZlTm93KCk7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgcGxheXRlc3RpbmdcbiAgY29uc3Qgc3luY1dpbmRvd0dhbWVTdGF0ZSA9ICgpID0+IHtcbiAgICBjb25zdCBodW1hbiA9IGVuZ2luZS5odW1hblBsYXllcjtcbiAgICBjb25zdCBuZXRXb3J0aCA9IGh1bWFuID8gZW5naW5lLmdldE5ldFdvcnRoKGh1bWFuKSA6IDA7XG4gICAgY29uc3QgaGFuZGxlID0gd2luZG93LmdhbWU7XG4gICAgaWYgKCFoYW5kbGUpIHJldHVybjtcbiAgICBoYW5kbGUuc3RhdGUuc2NyZWVuID0gZW5naW5lLnNjcmVlbjtcbiAgICBoYW5kbGUuc3RhdGUuc2NvcmUgPSBuZXRXb3J0aDtcbiAgICBoYW5kbGUuc3RhdGUubGl2ZXMgPSBodW1hbiAmJiAhaHVtYW4uYmFua3J1cHQgPyAxIDogMDtcbiAgICBoYW5kbGUuc3RhdGUucm91bmQgPSBlbmdpbmUucm91bmQ7XG4gICAgaGFuZGxlLnN0YXRlLm1heFJvdW5kcyA9IGVuZ2luZS5tYXhSb3VuZHM7XG4gICAgaGFuZGxlLnN0YXRlLmJvdERpZmZpY3VsdHkgPSBlbmdpbmUuYm90RGlmZmljdWx0eTtcbiAgICBoYW5kbGUuc3RhdGUubW9kZSA9IGVuZ2luZS5jdXJyZW50Q29uZmlnLm1vZGU7XG4gICAgaGFuZGxlLnN0YXRlLnNsb3dNb3ZlbWVudHMgPSBlbmdpbmUuc2xvd01vdmVtZW50cztcbiAgICBoYW5kbGUuc3RhdGUucGhhc2UgPSBlbmdpbmUucGhhc2U7XG4gICAgaGFuZGxlLnN0YXRlLmFjdGl2ZVBsYXllcklkID0gZW5naW5lLmFjdGl2ZVBsYXllcj8uaWQgPz8gJyc7XG4gICAgaGFuZGxlLnN0YXRlLnBsYXllcnNDb3VudCA9IGVuZ2luZS5wbGF5ZXJzLmxlbmd0aDtcbiAgICBoYW5kbGUuc3RhdGUuYWN0aXZlRXZlbnQgPSBlbmdpbmUuYWN0aXZlRXZlbnQ/Lm5hbWUgPz8gbnVsbDtcbiAgICBoYW5kbGUuc3RhdGUud2lubmVyTmFtZSA9IGVuZ2luZS53aW5uZXI/Lm5hbWUgPz8gbnVsbDtcbiAgICBoYW5kbGUuc3RhdGUucGxheWVyID0ge1xuICAgICAgY2FzaDogaHVtYW4/LmNhc2ggPz8gMCxcbiAgICAgIG5ldFdvcnRoLFxuICAgICAgdGlsZUluZGV4OiBodW1hbj8udGlsZUluZGV4ID8/IDAsXG4gICAgICBwcm9wZXJ0aWVzOiBodW1hbiA/IGVuZ2luZS5nZXRPd25lZFByb3BlcnRpZXMoaHVtYW4uaWQpLmxlbmd0aCA6IDAsXG4gICAgICBkaXN0cmljdHM6IGh1bWFuID8gZW5naW5lLmdldE93bmVkRGlzdHJpY3RzKGh1bWFuLmlkKS5sZW5ndGggOiAwLFxuICAgICAgcGVya3M6IGh1bWFuPy5wZXJrcy5sZW5ndGggPz8gMCxcbiAgICB9O1xuICB9O1xuXG4gIGNvbnN0IGdhbWVIYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgc3RhdGU6IHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgbGl2ZXM6IDEsXG4gICAgICByb3VuZDogMSxcbiAgICAgIG1heFJvdW5kczogTUFYX1JPVU5EUyxcbiAgICAgIGJvdERpZmZpY3VsdHk6ICdub3JtYWwnLFxuICAgICAgbW9kZTogJ2JvdHMnLFxuICAgICAgc2xvd01vdmVtZW50czogZmFsc2UsXG4gICAgICBwaGFzZTogJ2F3YWl0X3JvbGwnLFxuICAgICAgYWN0aXZlUGxheWVySWQ6ICcnLFxuICAgICAgcGxheWVyOiB7IGNhc2g6IDAsIG5ldFdvcnRoOiAwLCB0aWxlSW5kZXg6IDAsIHByb3BlcnRpZXM6IDAsIGRpc3RyaWN0czogMCwgcGVya3M6IDAgfSxcbiAgICAgIHBsYXllcnNDb3VudDogMCxcbiAgICAgIGFjdGl2ZUV2ZW50OiBudWxsLFxuICAgICAgd2lubmVyTmFtZTogbnVsbCxcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGVuZ2luZS51cGRhdGUoZHQpO1xuICAgICAgICBib2FyZFNjZW5lLnVwZGF0ZShkdCk7XG4gICAgICAgIHVpLnVwZGF0ZShkdCk7XG4gICAgICB9XG4gICAgICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGVuZ2luZS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZW5naW5lLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgdHJpZ2dlclJvbGwoKSB7XG4gICAgICBlbmdpbmUucm9sbERpY2UoKTtcbiAgICB9LFxuICAgIHN0YXJ0TWF0Y2goXG4gICAgICBib3RDb3VudDogMSB8IDIgfCAzID0gMSxcbiAgICAgIG1heFJvdW5kczogMjAgfCA0MCB8IDYwID0gMjAsXG4gICAgICBtb2RlOiAnYm90cycgfCAnbG9jYWwnID0gJ2JvdHMnLFxuICAgICAgbG9jYWxQbGF5ZXJDb3VudDogMiB8IDMgfCA0ID0gMixcbiAgICApIHtcbiAgICAgIGNvbnN0IHJvdW5kUHJlc2V0ID0gbWF4Um91bmRzID09PSA2MCA/ICdwcm8nIDogbWF4Um91bmRzID09PSA0MCA/ICdidXNpbmVzc21hbicgOiAnYmFzaWMnO1xuICAgICAgY29uc3QgYm90RGlmZmljdWx0eSA9IG1heFJvdW5kcyA9PT0gNjAgPyAnbWVkaXVtJyA6ICdub3JtYWwnO1xuICAgICAgZW5naW5lLnN0YXJ0TmV3R2FtZSh7XG4gICAgICAgIG1vZGUsXG4gICAgICAgIGJvdENvdW50LFxuICAgICAgICBsb2NhbFBsYXllckNvdW50LFxuICAgICAgICBwbGF5ZXJBdmF0YXI6ICdjcm93bicsXG4gICAgICAgIHBsYXllckNvbG9yOiAnI0MxRkMzMicsXG4gICAgICAgIG1heFJvdW5kcyxcbiAgICAgICAgcm91bmRQcmVzZXQsXG4gICAgICAgIGJvdERpZmZpY3VsdHksXG4gICAgICB9KTtcbiAgICAgIGJvYXJkU2NlbmUuc3luY1BsYXllcnMoZW5naW5lLnBsYXllcnMpO1xuICAgICAgZmx1c2hTYXZlTm93KCk7XG4gICAgICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG4gICAgfSxcbiAgfTtcbiAgd2luZG93LmdhbWUgPSBnYW1lSGFuZGxlO1xuXG4gIC8vIFJlc3BvbnNpdmUgcmVzaXplIGhhbmRsaW5nXG4gIGNvbnN0IG9uUmVzaXplID0gKCkgPT4gYm9hcmRTY2VuZS5oYW5kbGVSZXNpemUoKTtcbiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcblxuICAvLyBMb2FkIGFueSBzYXZlZCBtaWQtZ2FtZSBtYXRjaCBhbG9uZ3NpZGUgZm9udHMsIDNEIEdMQiBtb2RlbHMsIGFuZCBhdWRpb1xuICBjb25zdCBsb2FkU2F2ZWRNYXRjaFNhZmUgPSBhc3luYyAoKTogUHJvbWlzZTxTYXZlZE1hdGNoU3RhdGUgfCBudWxsPiA9PiB7XG4gICAgY29uc3QgZnJvbVBsYXRmb3JtID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVkTWF0Y2hTdGF0ZSB8IG51bGw+KFNBVkVfU0xPVF9LRVksIG51bGwpO1xuICAgIGlmIChmcm9tUGxhdGZvcm0gJiYgZnJvbVBsYXRmb3JtLnNjaGVtYVZlcnNpb24gPT09IDEgJiYgQXJyYXkuaXNBcnJheShmcm9tUGxhdGZvcm0ucGxheWVycykpIHtcbiAgICAgIHJldHVybiBmcm9tUGxhdGZvcm07XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlPy5nZXRJdGVtKFNBVkVfU0xPVF9LRVkpO1xuICAgICAgaWYgKHJhdykge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHJhdykgYXMgU2F2ZWRNYXRjaFN0YXRlO1xuICAgICAgICBpZiAocGFyc2VkICYmIHBhcnNlZC5zY2hlbWFWZXJzaW9uID09PSAxICYmIEFycmF5LmlzQXJyYXkocGFyc2VkLnBsYXllcnMpKSB7XG4gICAgICAgICAgcmV0dXJuIHBhcnNlZDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGxvY2FsU3RvcmFnZSBwYXJzZSBvciBzZWN1cml0eSBlcnJvcnNcbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH07XG5cbiAgY29uc3QgbG9hZFNldHRpbmdzU2FmZSA9IGFzeW5jICgpOiBQcm9taXNlPFNhdmVkU2V0dGluZ3M+ID0+IHtcbiAgICBjb25zdCBkZWZhdWx0TXV0ZWQgPSBzb3VuZC5pc011dGVkKCk7XG4gICAgY29uc3QgcGFyc2VTZXR0aW5ncyA9IChvYmo6IHVua25vd24pOiBTYXZlZFNldHRpbmdzIHwgbnVsbCA9PiB7XG4gICAgICBpZiAoIW9iaiB8fCB0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JykgcmV0dXJuIG51bGw7XG4gICAgICBjb25zdCByZWMgPSBvYmogYXMgUGFydGlhbDxTYXZlZFNldHRpbmdzPjtcbiAgICAgIGlmICh0eXBlb2YgcmVjLnNsb3dNb3ZlbWVudHMgIT09ICdib29sZWFuJyAmJiB0eXBlb2YgcmVjLm11dGVkICE9PSAnYm9vbGVhbicpIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2xvd01vdmVtZW50czogdHlwZW9mIHJlYy5zbG93TW92ZW1lbnRzID09PSAnYm9vbGVhbicgPyByZWMuc2xvd01vdmVtZW50cyA6IGZhbHNlLFxuICAgICAgICBtdXRlZDogdHlwZW9mIHJlYy5tdXRlZCA9PT0gJ2Jvb2xlYW4nID8gcmVjLm11dGVkIDogZGVmYXVsdE11dGVkLFxuICAgICAgfTtcbiAgICB9O1xuXG4gICAgY29uc3QgZnJvbVBsYXRmb3JtID0gcGFyc2VTZXR0aW5ncyhhd2FpdCBsb2FkU3RhdGU8U2F2ZWRTZXR0aW5ncyB8IG51bGw+KFNFVFRJTkdTX0tFWSwgbnVsbCkpO1xuICAgIGlmIChmcm9tUGxhdGZvcm0pIHJldHVybiBmcm9tUGxhdGZvcm07XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oU0VUVElOR1NfS0VZKTtcbiAgICAgIGlmIChyYXcpIHtcbiAgICAgICAgY29uc3QgcGFyc2VkID0gcGFyc2VTZXR0aW5ncyhKU09OLnBhcnNlKHJhdykpO1xuICAgICAgICBpZiAocGFyc2VkKSByZXR1cm4gcGFyc2VkO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGxvY2FsU3RvcmFnZSBwYXJzZSBvciBzZWN1cml0eSBlcnJvcnNcbiAgICB9XG4gICAgcmV0dXJuIHsgc2xvd01vdmVtZW50czogZmFsc2UsIG11dGVkOiBkZWZhdWx0TXV0ZWQgfTtcbiAgfTtcblxuICBjb25zdCBsb2FkTWVudVByZWZzU2FmZSA9IGFzeW5jICgpOiBQcm9taXNlPEdhbWVDb25maWc+ID0+IHtcbiAgICBjb25zdCBmcm9tUGxhdGZvcm0gPSBhd2FpdCBsb2FkU3RhdGU8UGFydGlhbDxHYW1lQ29uZmlnPiB8IG51bGw+KE1FTlVfUFJFRlNfS0VZLCBudWxsKTtcbiAgICBpZiAoZnJvbVBsYXRmb3JtICYmIHR5cGVvZiBmcm9tUGxhdGZvcm0gPT09ICdvYmplY3QnKSB7XG4gICAgICByZXR1cm4gc2FuaXRpemVNZW51UHJlZnMoZnJvbVBsYXRmb3JtKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJhdyA9IHdpbmRvdy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oTUVOVV9QUkVGU19LRVkpO1xuICAgICAgaWYgKHJhdykge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHJhdyk7XG4gICAgICAgIGlmIChwYXJzZWQgJiYgdHlwZW9mIHBhcnNlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICByZXR1cm4gc2FuaXRpemVNZW51UHJlZnMocGFyc2VkKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGxvY2FsU3RvcmFnZSBwYXJzZSBvciBzZWN1cml0eSBlcnJvcnNcbiAgICB9XG4gICAgcmV0dXJuIHsgLi4uREVGQVVMVF9NRU5VX1BSRUZTIH07XG4gIH07XG5cbiAgY29uc3QgWywgLCAsIHNhdmVkTWF0Y2gsIHNhdmVkU2V0dGluZ3MsIHNhdmVkTWVudVByZWZzXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcbiAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICBib2FyZFNjZW5lLmxvYWRNb2RlbHMoKSxcbiAgICBzb3VuZC5wcmVsb2FkKCksXG4gICAgbG9hZFNhdmVkTWF0Y2hTYWZlKCksXG4gICAgbG9hZFNldHRpbmdzU2FmZSgpLFxuICAgIGxvYWRNZW51UHJlZnNTYWZlKCksXG4gIF0pO1xuXG4gIGN1cnJlbnRTZXR0aW5ncyA9IHsgLi4uc2F2ZWRTZXR0aW5ncyB9O1xuICBzb3VuZC5zZXRNdXRlZChzYXZlZFNldHRpbmdzLm11dGVkKTtcbiAgYXBwbHlTbG93TW92ZW1lbnRzKHNhdmVkU2V0dGluZ3Muc2xvd01vdmVtZW50cywgZmFsc2UpO1xuICBsYXN0U2F2ZWRNYXRjaCA9IHNhdmVkTWF0Y2g7XG4gIGJvYXJkU2NlbmUucmVmcmVzaEJvYXJkVGV4dHVyZXMoKTtcbiAgdWkuYXBwbHlNZW51UHJlZnMoc2F2ZWRNZW51UHJlZnMpO1xuICB1aS5zeW5jTXV0ZVVJKCk7XG4gIHVpLnNldFNhdmVkTWF0Y2gobGFzdFNhdmVkTWF0Y2gpO1xuICB1aS5zZXRTbG93TW92ZW1lbnRzKHNhdmVkU2V0dGluZ3Muc2xvd01vdmVtZW50cyk7XG4gIHVpLnNldFJlYWR5KCk7XG4gIHVpLnJlbmRlcigpO1xuICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG5cbiAgLy8gTWFpbiByZW5kZXIgbG9vcCB3aXRoIFRIUkVFLlRpbWVyXG4gIGNvbnN0IHRpbWVyID0gbmV3IFRIUkVFLlRpbWVyKCk7XG4gIGNvbnN0IHRpY2sgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgdGltZXIudXBkYXRlKG5vdyk7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbih0aW1lci5nZXREZWx0YSgpLCAwLjA1KTtcbiAgICBlbmdpbmUudXBkYXRlKGR0KTtcbiAgICBib2FyZFNjZW5lLnVwZGF0ZShkdCk7XG4gICAgdWkudXBkYXRlKGR0KTtcbiAgICBib2FyZFNjZW5lLnJlbmRlcigpO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG59XG5cbmJvb3RzdHJhcCgpLmNhdGNoKChlcnIpID0+IHtcbiAgY29uc29sZS5lcnJvcignS2lyYWt1IEJvYXJkIEdhbWUgYm9vdCBlcnJvcjonLCBlcnIpO1xufSk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBTRlhfVFJBQ0tTID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3kyay5tcDMnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgaG9wOiAnYXNzZXRzL2F1ZGlvL3NmeF9ob3Aud2F2JyxcbiAgZGljZTogJ2Fzc2V0cy9hdWRpby9zZnhfZGljZS53YXYnLFxuICBjYXNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYXNoLndhdicsXG4gIGJ1eTogJ2Fzc2V0cy9hdWRpby9zZnhfYnV5LndhdicsXG4gIHVwZ3JhZGU6ICdhc3NldHMvYXVkaW8vc2Z4X3VwZ3JhZGUud2F2JyxcbiAgZXZlbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X2V2ZW50LndhdicsXG4gIHdpbjogJ2Fzc2V0cy9hdWRpby9zZnhfd2luLndhdicsXG4gIGJhbmtydXB0OiAnYXNzZXRzL2F1ZGlvL3NmeF9iYW5rcnVwdC53YXYnLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID0gRXhjbHVkZTxrZXlvZiB0eXBlb2YgU0ZYX1RSQUNLUywgJ2JnbSc+O1xuXG5leHBvcnQgY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzYsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3NrZXRjaF9zdHJlZXRfdHljb29uX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKCd2aXNpYmlsaXR5Y2hhbmdlJywgKCkgPT4ge1xuICAgICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgICAgaWYgKCFjdHgpIHJldHVybjtcbiAgICAgIGlmIChkb2N1bWVudC5oaWRkZW4pIHtcbiAgICAgICAgY3R4LnN1c3BlbmQoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9IGVsc2UgaWYgKCF0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkge1xuICAgICAgICBjdHgucmVzdW1lKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZChTRlhfVFJBQ0tTKTtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpZiBhdWRpbyBmYWlscyBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudW5sb2NrZWQpIHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDQ1MCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheShrZXk6IFNmeEtleSwgb3B0cz86IHsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyOyB2b2x1bWU/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIGlmICghdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHtcbiAgICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNzgsXG4gICAgICByYXRlOiBvcHRzPy5yYXRlID8/IDEuMCxcbiAgICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDYsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIGlmICghbXV0ZWQgJiYgdGhpcy51bmxvY2tlZCAmJiAhdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiAyNTAgfSk7XG4gICAgfVxuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uc2V0TXV0ZWQobXV0ZWQpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgR0xURkxvYWRlciB9IGZyb20gJ3RocmVlL2FkZG9ucy9sb2FkZXJzL0dMVEZMb2FkZXIuanMnO1xuaW1wb3J0IHtcbiAgQVZBVEFSX09QVElPTlMsXG4gIEJPQVJEX0hBTEYsXG4gIEJPQVJEX1RJTEVTLFxuICBESVNUUklDVFMsXG4gIFRJTEVfU1BBQ0lORyxcbiAgZ2V0VGlsZVdvcmxkUG9zLFxufSBmcm9tICcuL2JvYXJkRGF0YSc7XG5pbXBvcnQgdHlwZSB7IEF2YXRhcklkLCBEaXN0cmljdElkLCBQbGF5ZXJTdGF0ZSwgUHJvcGVydHlTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgd2FybXVwU2hhZGVycyB9IGZyb20gJy4vc2hhZGVyV2FybXVwJztcblxuaW50ZXJmYWNlIFRva2VuVmlzdWFsIHtcbiAgcGxheWVySWQ6IHN0cmluZztcbiAgcm9vdDogVEhSRUUuR3JvdXA7XG4gIG1vZGVsOiBUSFJFRS5PYmplY3QzRDtcbiAgc2hhZG93OiBUSFJFRS5NZXNoO1xuICBjdXJyZW50UG9zOiBUSFJFRS5WZWN0b3IzO1xuICBiYXNlWTogbnVtYmVyO1xuICBob3BUOiBudW1iZXI7XG4gIGhvcEFjdGl2ZTogYm9vbGVhbjtcbiAgaG9wU3RhcnQ6IFRIUkVFLlZlY3RvcjM7XG4gIGhvcEVuZDogVEhSRUUuVmVjdG9yMztcbiAgaWRsZVBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBCdWlsZGluZ1Nsb3Qge1xuICB0aWxlSW5kZXg6IG51bWJlcjtcbiAgYW5jaG9yOiBUSFJFRS5Hcm91cDtcbiAgY3VycmVudFRpZXI6IG51bWJlcjtcbiAgbWVzaDogVEhSRUUuT2JqZWN0M0QgfCBudWxsO1xuICBwb3BUaW1lcjogbnVtYmVyO1xuICBvd25lck1hcmtlcjogVEhSRUUuTWVzaDtcbiAgYmxvY2thZGVSaW5nOiBUSFJFRS5NZXNoO1xufVxuXG5pbnRlcmZhY2UgRGllQW5pbSB7XG4gIG1lc2g6IFRIUkVFLkdyb3VwO1xuICBzaGFkb3c6IFRIUkVFLk1lc2g7XG4gIGhhbGZIZWlnaHQ6IG51bWJlcjtcbiAgYWN0aXZlOiBib29sZWFuO1xuICB0OiBudW1iZXI7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG4gIHZlbDogVEhSRUUuVmVjdG9yMztcbiAgYW5nVmVsOiBUSFJFRS5WZWN0b3IzO1xuICB0YXJnZXRRdWF0OiBUSFJFRS5RdWF0ZXJuaW9uO1xuICBzZXR0bGVTdGFydFF1YXQ6IFRIUkVFLlF1YXRlcm5pb247XG4gIHNldHRsaW5nOiBib29sZWFuO1xuICB2YWx1ZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgV2lsZGNhcmREaXNwbGF5U2xvdCB7XG4gIGZsb2F0aW5nQ2FyZDogVEhSRUUuTWVzaDtcbiAgY2FyZE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWw7XG4gIHZhcmlhbnQ6ICdwdXJwbGUnIHwgJ2xpbWUnO1xuICBiYXNlWTogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBiYXNlUm90WjogbnVtYmVyO1xufVxuXG5jb25zdCBCT0FSRF9DT1VSVFlBUkRfWSA9IDAuMTI1O1xuY29uc3QgRElFX0ZBQ0VfUVVBVFM6IFJlY29yZDxudW1iZXIsIFRIUkVFLlF1YXRlcm5pb24+ID0ge1xuICAxOiBuZXcgVEhSRUUuUXVhdGVybmlvbigpLnNldEZyb21FdWxlcihuZXcgVEhSRUUuRXVsZXIoMCwgMCwgMCkpLFxuICA2OiBuZXcgVEhSRUUuUXVhdGVybmlvbigpLnNldEZyb21FdWxlcihuZXcgVEhSRUUuRXVsZXIoTWF0aC5QSSwgMCwgMCkpLFxuICAyOiBuZXcgVEhSRUUuUXVhdGVybmlvbigpLnNldEZyb21FdWxlcihuZXcgVEhSRUUuRXVsZXIoTWF0aC5QSSAvIDIsIDAsIDApKSxcbiAgNTogbmV3IFRIUkVFLlF1YXRlcm5pb24oKS5zZXRGcm9tRXVsZXIobmV3IFRIUkVFLkV1bGVyKC1NYXRoLlBJIC8gMiwgMCwgMCkpLFxuICAzOiBuZXcgVEhSRUUuUXVhdGVybmlvbigpLnNldEZyb21FdWxlcihuZXcgVEhSRUUuRXVsZXIoMCwgMCwgTWF0aC5QSSAvIDIpKSxcbiAgNDogbmV3IFRIUkVFLlF1YXRlcm5pb24oKS5zZXRGcm9tRXVsZXIobmV3IFRIUkVFLkV1bGVyKDAsIDAsIC1NYXRoLlBJIC8gMikpLFxufTtcblxuZXhwb3J0IGNsYXNzIEJvYXJkU2NlbmUge1xuICBwdWJsaWMgcmVhZG9ubHkgcmVuZGVyZXI6IFRIUkVFLldlYkdMUmVuZGVyZXI7XG4gIHB1YmxpYyByZWFkb25seSBzY2VuZTogVEhSRUUuU2NlbmU7XG4gIHB1YmxpYyByZWFkb25seSBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgbG9hZGVyID0gbmV3IEdMVEZMb2FkZXIoKTtcbiAgcHJpdmF0ZSByZWFkb25seSBhdmF0YXJUZW1wbGF0ZXMgPSBuZXcgTWFwPEF2YXRhcklkLCBUSFJFRS5PYmplY3QzRD4oKTtcbiAgcHJpdmF0ZSByZWFkb25seSBidWlsZGluZ1RlbXBsYXRlcyA9IG5ldyBNYXA8MSB8IDIgfCAzLCBUSFJFRS5PYmplY3QzRD4oKTtcbiAgcHJpdmF0ZSBkaWVUZW1wbGF0ZTogVEhSRUUuT2JqZWN0M0QgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjZW50ZXJwaWVjZU1lc2g6IFRIUkVFLk9iamVjdDNEIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2VudGVyT3JiaXRSaW5nOiBUSFJFRS5PYmplY3QzRCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlYWRvbmx5IHdpbGRjYXJkRGlzcGxheXM6IFdpbGRjYXJkRGlzcGxheVNsb3RbXSA9IFtdO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgdG9rZW5zID0gbmV3IE1hcDxzdHJpbmcsIFRva2VuVmlzdWFsPigpO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ1aWxkaW5nU2xvdHMgPSBuZXcgTWFwPG51bWJlciwgQnVpbGRpbmdTbG90PigpO1xuICBwcml2YXRlIHJlYWRvbmx5IGRpY2VBbmltczogRGllQW5pbVtdID0gW107XG4gIHByaXZhdGUgcmVhZG9ubHkgdGlsZUhpZ2hsaWdodE1lc2g6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgcmVhZG9ubHkgY29udGFjdFNoYWRvd01hdDogVEhSRUUuU2hhZGVyTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgdG1wTWF0NCA9IG5ldyBUSFJFRS5NYXRyaXg0KCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdG1wUXVhdCA9IG5ldyBUSFJFRS5RdWF0ZXJuaW9uKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgdG1wQXhpcyA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG5cbiAgLy8gQ2FtZXJhIHN0YXRlXG4gIHByaXZhdGUgY2FtVGFyZ2V0UG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoMCwgMTcuNSwgMTMuNSk7XG4gIHByaXZhdGUgY2FtVGFyZ2V0TG9vayA9IG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAsIDAuNSk7XG4gIHByaXZhdGUgY2FtQ3VycmVudExvb2sgPSBuZXcgVEhSRUUuVmVjdG9yMygwLCAwLCAwLjUpO1xuICBwcml2YXRlIGNhbU1vZGU6ICdvdmVydmlldycgfCAnZm9sbG93JyB8ICd0aXRsZScgfCAnZm9jdXNfdGlsZScgPSAndGl0bGUnO1xuICBwcml2YXRlIGZvbGxvd1BsYXllcklkOiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmb2N1c1RpbGVJbmRleDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZHJhZ1lhd09mZnNldCA9IDA7XG4gIHByaXZhdGUgZHJhZ1BpdGNoT2Zmc2V0ID0gMDtcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFBvaW50ZXJYID0gMDtcbiAgcHJpdmF0ZSBsYXN0UG9pbnRlclkgPSAwO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHNsb3dNb3ZlbWVudHMgPSBmYWxzZTtcblxuICBwcml2YXRlIHJlYWRvbmx5IG9uVGlsZUNsaWNrPzogKHRpbGVJbmRleDogbnVtYmVyKSA9PiB2b2lkO1xuICBwcml2YXRlIHJlYWRvbmx5IHRpbGVQaWNrTWVzaGVzOiBUSFJFRS5NZXNoW10gPSBbXTtcbiAgcHJpdmF0ZSByZWFkb25seSB0aWxlVG9wTWF0ZXJpYWxzOiBBcnJheTx7IGluZGV4OiBudW1iZXI7IG1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwgfT4gPSBbXTtcbiAgcHJpdmF0ZSBjb3VydE1hdDogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWFkb25seSByYXljYXN0ZXIgPSBuZXcgVEhSRUUuUmF5Y2FzdGVyKCk7XG4gIHByaXZhdGUgcmVhZG9ubHkgcG9pbnRlck5kYyA9IG5ldyBUSFJFRS5WZWN0b3IyKCk7XG5cbiAgY29uc3RydWN0b3IoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCwgb25UaWxlQ2xpY2s/OiAodGlsZUluZGV4OiBudW1iZXIpID0+IHZvaWQpIHtcbiAgICB0aGlzLm9uVGlsZUNsaWNrID0gb25UaWxlQ2xpY2s7XG5cbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IFRIUkVFLldlYkdMUmVuZGVyZXIoe1xuICAgICAgY2FudmFzLFxuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgcG93ZXJQcmVmZXJlbmNlOiAnaGlnaC1wZXJmb3JtYW5jZScsXG4gICAgfSk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRQaXhlbFJhdGlvKE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpKTtcbiAgICB0aGlzLnJlbmRlcmVyLm91dHB1dENvbG9yU3BhY2UgPSBUSFJFRS5TUkdCQ29sb3JTcGFjZTtcbiAgICB0aGlzLnJlbmRlcmVyLnRvbmVNYXBwaW5nID0gVEhSRUUuQUNFU0ZpbG1pY1RvbmVNYXBwaW5nO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmdFeHBvc3VyZSA9IDEuMDg7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAuZW5hYmxlZCA9IHRydWU7XG4gICAgdGhpcy5yZW5kZXJlci5zaGFkb3dNYXAudHlwZSA9IFRIUkVFLlBDRlNoYWRvd01hcDtcblxuICAgIHRoaXMuc2NlbmUgPSBuZXcgVEhSRUUuU2NlbmUoKTtcbiAgICB0aGlzLnNjZW5lLmJhY2tncm91bmQgPSBuZXcgVEhSRUUuQ29sb3IoJyMxMjEyMTYnKTtcbiAgICB0aGlzLnNjZW5lLmZvZyA9IG5ldyBUSFJFRS5Gb2dFeHAyKCcjMTIxMjE2JywgMC4wMTUpO1xuXG4gICAgdGhpcy5jYW1lcmEgPSBuZXcgVEhSRUUuUGVyc3BlY3RpdmVDYW1lcmEoNDIsIDE2IC8gOSwgMC41LCA5MCk7XG4gICAgdGhpcy5jYW1lcmEucG9zaXRpb24uc2V0KDAsIDE3LjUsIDEzLjUpO1xuICAgIHRoaXMuY2FtZXJhLmxvb2tBdCgwLCAwLCAwLjUpO1xuXG4gICAgLy8gQ29udGFjdCBzaGFkb3cgc2hhZGVyIG1hdGVyaWFsIChyZXVzZWQgYWNyb3NzIGFsbCB0b2tlbnMpXG4gICAgdGhpcy5jb250YWN0U2hhZG93TWF0ID0gbmV3IFRIUkVFLlNoYWRlck1hdGVyaWFsKHtcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICBwb2x5Z29uT2Zmc2V0OiB0cnVlLFxuICAgICAgcG9seWdvbk9mZnNldEZhY3RvcjogLTEsXG4gICAgICB1bmlmb3JtczogeyB1T3BhY2l0eTogeyB2YWx1ZTogMC41MiB9IH0sXG4gICAgICB2ZXJ0ZXhTaGFkZXI6IGBcbiAgICAgICAgdmFyeWluZyB2ZWMyIHZVdjtcbiAgICAgICAgdm9pZCBtYWluKCkge1xuICAgICAgICAgIHZVdiA9IHV2O1xuICAgICAgICAgIGdsX1Bvc2l0aW9uID0gcHJvamVjdGlvbk1hdHJpeCAqIG1vZGVsVmlld01hdHJpeCAqIHZlYzQocG9zaXRpb24sIDEuMCk7XG4gICAgICAgIH1cbiAgICAgIGAsXG4gICAgICBmcmFnbWVudFNoYWRlcjogYFxuICAgICAgICB1bmlmb3JtIGZsb2F0IHVPcGFjaXR5O1xuICAgICAgICB2YXJ5aW5nIHZlYzIgdlV2O1xuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgZmxvYXQgZCA9IGxlbmd0aCh2VXYgLSAwLjUpICogMi4wO1xuICAgICAgICAgIGZsb2F0IGFscGhhID0gKDEuMCAtIHNtb290aHN0ZXAoMC4xNSwgMS4wLCBkKSkgKiB1T3BhY2l0eTtcbiAgICAgICAgICBnbF9GcmFnQ29sb3IgPSB2ZWM0KDAuMDIsIDAuMDIsIDAuMDUsIGFscGhhKTtcbiAgICAgICAgfVxuICAgICAgYCxcbiAgICB9KTtcblxuICAgIC8vIEFjdGl2ZSB0aWxlIG5lb24gaGlnaGxpZ2h0IGZyYW1lXG4gICAgY29uc3QgaGxHZW8gPSBuZXcgVEhSRUUuUmluZ0dlb21ldHJ5KDAuODYsIDEuMDIsIDQpO1xuICAgIGhsR2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICBobEdlby5yb3RhdGVZKE1hdGguUEkgLyA0KTtcbiAgICBjb25zdCBobE1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogJyNDMUZDMzInLFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjkyLFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcbiAgICB0aGlzLnRpbGVIaWdobGlnaHRNZXNoID0gbmV3IFRIUkVFLk1lc2goaGxHZW8sIGhsTWF0KTtcbiAgICB0aGlzLnRpbGVIaWdobGlnaHRNZXNoLnBvc2l0aW9uLnkgPSAwLjI3O1xuICAgIHRoaXMudGlsZUhpZ2hsaWdodE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMudGlsZUhpZ2hsaWdodE1lc2gpO1xuXG4gICAgdGhpcy5zZXR1cExpZ2h0aW5nKCk7XG4gICAgdGhpcy5zZXR1cFN0dWRpb0JhY2tkcm9wKCk7XG4gICAgdGhpcy5idWlsZEJvYXJkQmFzZSgpO1xuICAgIHRoaXMuYmluZElucHV0KGNhbnZhcyk7XG4gICAgdGhpcy5oYW5kbGVSZXNpemUoKTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBMaWdodGluZygpOiB2b2lkIHtcbiAgICBjb25zdCBoZW1pID0gbmV3IFRIUkVFLkhlbWlzcGhlcmVMaWdodCgnI2YyZjZmZicsICcjMmEyMDM4JywgMS4zNSk7XG4gICAgdGhpcy5zY2VuZS5hZGQoaGVtaSk7XG5cbiAgICBjb25zdCBrZXkgPSBuZXcgVEhSRUUuRGlyZWN0aW9uYWxMaWdodCgnI2ZmZjhlYicsIDIuNCk7XG4gICAga2V5LnBvc2l0aW9uLnNldCgxMSwgMjIsIDEyKTtcbiAgICBrZXkuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAga2V5LnNoYWRvdy5tYXBTaXplLnNldCgxMDI0LCAxMDI0KTtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5uZWFyID0gNDtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5mYXIgPSA0NTtcbiAgICBjb25zdCBkID0gMTIuNTtcbiAgICBrZXkuc2hhZG93LmNhbWVyYS5sZWZ0ID0gLWQ7XG4gICAga2V5LnNoYWRvdy5jYW1lcmEucmlnaHQgPSBkO1xuICAgIGtleS5zaGFkb3cuY2FtZXJhLnRvcCA9IGQ7XG4gICAga2V5LnNoYWRvdy5jYW1lcmEuYm90dG9tID0gLWQ7XG4gICAga2V5LnNoYWRvdy5iaWFzID0gLTAuMDAwNTtcbiAgICB0aGlzLnNjZW5lLmFkZChrZXkpO1xuXG4gICAgLy8gT3Bwb3NpdGUgZWxlY3RyaWMgcHVycGxlIHJpbSBmaWxsXG4gICAgY29uc3QgcmltID0gbmV3IFRIUkVFLkRpcmVjdGlvbmFsTGlnaHQoJyM3RTUwQjUnLCAwLjk1KTtcbiAgICByaW0ucG9zaXRpb24uc2V0KC0xNCwgMTAsIC0xMCk7XG4gICAgdGhpcy5zY2VuZS5hZGQocmltKTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBTdHVkaW9CYWNrZHJvcCgpOiB2b2lkIHtcbiAgICBjb25zdCBmbG9vckdlbyA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDcwLCA3MCk7XG4gICAgZmxvb3JHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IGZsb29yTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAnIzBkMGQxMScsXG4gICAgICByb3VnaG5lc3M6IDAuOTIsXG4gICAgICBtZXRhbG5lc3M6IDAuMDUsXG4gICAgfSk7XG4gICAgY29uc3QgZmxvb3IgPSBuZXcgVEhSRUUuTWVzaChmbG9vckdlbywgZmxvb3JNYXQpO1xuICAgIGZsb29yLnBvc2l0aW9uLnkgPSAtMC4zNTtcbiAgICBmbG9vci5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChmbG9vcik7XG4gIH1cblxuICBwcml2YXRlIGRyYXdGb3VyUG9pbnRTdGFyKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCBvdXRlclI6IG51bWJlciwgaW5uZXJSOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhjeCwgY3kgLSBvdXRlclIpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGN4ICsgaW5uZXJSLCBjeSAtIGlubmVyUiwgY3ggKyBvdXRlclIsIGN5KTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbyhjeCArIGlubmVyUiwgY3kgKyBpbm5lclIsIGN4LCBjeSArIG91dGVyUik7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oY3ggLSBpbm5lclIsIGN5ICsgaW5uZXJSLCBjeCAtIG91dGVyUiwgY3kpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKGN4IC0gaW5uZXJSLCBjeSAtIGlubmVyUiwgY3gsIGN5IC0gb3V0ZXJSKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N0YXJidXJzdChjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCwgY3g6IG51bWJlciwgY3k6IG51bWJlciwgb3V0ZXJSOiBudW1iZXIsIGlubmVyUjogbnVtYmVyLCBzcGlrZXMgPSA4KTogdm9pZCB7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3Bpa2VzICogMjsgaSsrKSB7XG4gICAgICBjb25zdCByID0gaSAlIDIgPT09IDAgPyBvdXRlclIgOiBpbm5lclI7XG4gICAgICBjb25zdCBhID0gKGkgKiBNYXRoLlBJKSAvIHNwaWtlcyAtIE1hdGguUEkgLyAyO1xuICAgICAgY29uc3QgeCA9IGN4ICsgTWF0aC5jb3MoYSkgKiByO1xuICAgICAgY29uc3QgeSA9IGN5ICsgTWF0aC5zaW4oYSkgKiByO1xuICAgICAgaWYgKGkgPT09IDApIGN0eC5tb3ZlVG8oeCwgeSk7XG4gICAgICBlbHNlIGN0eC5saW5lVG8oeCwgeSk7XG4gICAgfVxuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2lyZUdsb2JlKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9yO1xuICAgIGN0eC5saW5lV2lkdGggPSA1O1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKGN4LCBjeSwgciwgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguZWxsaXBzZShjeCwgY3ksIHIgKiAwLjQ4LCByLCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oY3ggLSByLCBjeSk7XG4gICAgY3R4LmxpbmVUbyhjeCArIHIsIGN5KTtcbiAgICBjdHgubW92ZVRvKGN4IC0gciAqIDAuODYsIGN5IC0gciAqIDAuNDgpO1xuICAgIGN0eC5saW5lVG8oY3ggKyByICogMC44NiwgY3kgLSByICogMC40OCk7XG4gICAgY3R4Lm1vdmVUbyhjeCAtIHIgKiAwLjg2LCBjeSArIHIgKiAwLjQ4KTtcbiAgICBjdHgubGluZVRvKGN4ICsgciAqIDAuODYsIGN5ICsgciAqIDAuNDgpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3T3JiaXRTdGFyKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC50cmFuc2xhdGUoY3gsIGN5KTtcbiAgICBjdHgucm90YXRlKC0wLjM1KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcjtcbiAgICBjdHgubGluZVdpZHRoID0gNTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmVsbGlwc2UoMCwgMCwgciAqIDEuMjIsIHIgKiAwLjUyLCAwLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5yb3RhdGUoMC4zNSk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGNvbG9yO1xuICAgIHRoaXMuZHJhd0ZvdXJQb2ludFN0YXIoY3R4LCAwLCAwLCByICogMC43OCwgciAqIDAuMTYpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdEaWFtb25kRW1ibGVtKGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELCBjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IGNvbG9yO1xuICAgIGN0eC5saW5lV2lkdGggPSA1O1xuICAgIGN0eC5saW5lSm9pbiA9ICdyb3VuZCc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oY3ggLSByICogMC42NSwgY3kgLSByICogMC42NSk7XG4gICAgY3R4LmxpbmVUbyhjeCArIHIgKiAwLjY1LCBjeSAtIHIgKiAwLjY1KTtcbiAgICBjdHgubGluZVRvKGN4ICsgciwgY3kgLSByICogMC4xKTtcbiAgICBjdHgubGluZVRvKGN4LCBjeSArIHIgKiAwLjk1KTtcbiAgICBjdHgubGluZVRvKGN4IC0gciwgY3kgLSByICogMC4xKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDE5MywgMjUyLCA1MCwgMC4xNCknO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKGN4IC0gciwgY3kgLSByICogMC4xKTtcbiAgICBjdHgubGluZVRvKGN4ICsgciwgY3kgLSByICogMC4xKTtcbiAgICBjdHgubW92ZVRvKGN4IC0gciAqIDAuNjUsIGN5IC0gciAqIDAuNjUpO1xuICAgIGN0eC5saW5lVG8oY3ggLSByICogMC4zLCBjeSAtIHIgKiAwLjEpO1xuICAgIGN0eC5saW5lVG8oY3gsIGN5ICsgciAqIDAuOTUpO1xuICAgIGN0eC5saW5lVG8oY3ggKyByICogMC4zLCBjeSAtIHIgKiAwLjEpO1xuICAgIGN0eC5saW5lVG8oY3ggKyByICogMC42NSwgY3kgLSByICogMC42NSk7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb3VuZFJlY3QoY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsIHg6IG51bWJlciwgeTogbnVtYmVyLCB3OiBudW1iZXIsIGg6IG51bWJlciwgcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oeCArIHIsIHkpO1xuICAgIGN0eC5saW5lVG8oeCArIHcgLSByLCB5KTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbyh4ICsgdywgeSwgeCArIHcsIHkgKyByKTtcbiAgICBjdHgubGluZVRvKHggKyB3LCB5ICsgaCAtIHIpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHggKyB3LCB5ICsgaCwgeCArIHcgLSByLCB5ICsgaCk7XG4gICAgY3R4LmxpbmVUbyh4ICsgciwgeSArIGgpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHkgKyBoLCB4LCB5ICsgaCAtIHIpO1xuICAgIGN0eC5saW5lVG8oeCwgeSArIHIpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHgsIHksIHggKyByLCB5KTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gIH1cblxuICAvKipcbiAgICogR2VuZXJhdGVzIGEgY2xlYW4sIG1pbmltYWwgWTJLIHNrZXRjaCBjb3VydHlhcmQgbWF0IHNvIHRoZSBjZW50ZXIgb2YgdGhlIGJvYXJkXG4gICAqIHN0YXlzIGNhbG0sIHJlYWRhYmxlLCBhbmQgdW5vYnN0cnVjdGVkIGZvciB0aGUgM0QgZGljZSBhbmQgY2VudGVycGllY2UuXG4gICAqL1xuICBwcml2YXRlIGNyZWF0ZUNvdXJ0eWFyZFRleHR1cmUoKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3Qgc2l6ZSA9IDEwMjQ7XG4gICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIGMud2lkdGggPSBzaXplO1xuICAgIGMuaGVpZ2h0ID0gc2l6ZTtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuXG4gICAgLy8gQ2xlYW4gbWF0dGUgZGFyayBpbmsgYmFja2dyb3VuZFxuICAgIGN0eC5maWxsU3R5bGUgPSAnIzEzMTMxOCc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gICAgLy8gU3VidGxlIHJhZGlhbCBzcG90bGlnaHQgdmlnbmV0dGVcbiAgICBjb25zdCByYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoc2l6ZSAvIDIsIHNpemUgLyAyLCA2MCwgc2l6ZSAvIDIsIHNpemUgLyAyLCBzaXplICogMC41Nik7XG4gICAgcmFkLmFkZENvbG9yU3RvcCgwLCAncmdiYSgxMjYsIDgwLCAxODEsIDAuMTApJyk7XG4gICAgcmFkLmFkZENvbG9yU3RvcCgwLjU1LCAncmdiYSgxOSwgMTksIDI0LCAwKScpO1xuICAgIHJhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoOCwgOCwgMTIsIDAuMzgpJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IHJhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgc2l6ZSwgc2l6ZSk7XG5cbiAgICAvLyBWZXJ5IGNhbG0sIHNwYXJzZSBkb3QgbWF0cml4XG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDM1KSc7XG4gICAgZm9yIChsZXQgeSA9IDY0OyB5IDw9IHNpemUgLSA2NDsgeSArPSA2NCkge1xuICAgICAgZm9yIChsZXQgeCA9IDY0OyB4IDw9IHNpemUgLSA2NDsgeCArPSA2NCkge1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoeCwgeSwgMi4yLCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5maWxsKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gTWluaW1hbCBvdXRlciBkb3VibGUgZnJhbWVcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMjYsIDgwLCAxODEsIDAuNDUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICB0aGlzLmRyYXdSb3VuZFJlY3QoY3R4LCA0MiwgNDIsIHNpemUgLSA4NCwgc2l6ZSAtIDg0LCAzNCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAxLjU7XG4gICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgNjQsIDY0LCBzaXplIC0gMTI4LCBzaXplIC0gMTI4LCAyMik7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gTWluaW1hbCBZMksgNC1wb2ludCBzdGFycyBpbiBlYWNoIGNvcm5lclxuICAgIGNvbnN0IGNvcm5lcnMgPSBbXG4gICAgICBbMTA0LCAxMDRdLFxuICAgICAgW3NpemUgLSAxMDQsIDEwNF0sXG4gICAgICBbMTA0LCBzaXplIC0gMTA0XSxcbiAgICAgIFtzaXplIC0gMTA0LCBzaXplIC0gMTA0XSxcbiAgICBdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY29ybmVycy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgW2N4LCBjeV0gPSBjb3JuZXJzW2ldO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGkgJSAyID09PSAwID8gJ3JnYmEoMTkzLCAyNTIsIDUwLCAwLjcyKScgOiAncmdiYSgxMjYsIDgwLCAxODEsIDAuODUpJztcbiAgICAgIHRoaXMuZHJhd0ZvdXJQb2ludFN0YXIoY3R4LCBjeCwgY3ksIDE4LCA0KTtcbiAgICB9XG5cbiAgICAvLyBDbGVhbiBjb25jZW50cmljIGNlbnRlciByaW5nIGFyb3VuZCBwZWRlc3RhbFxuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDE5MywgMjUyLCA1MCwgMC4yNCknO1xuICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKHNpemUgLyAyLCBzaXplIC8gMiwgMTk1LCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc2V0TGluZURhc2goWzEyLCAxNF0pO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDEyNiwgODAsIDE4MSwgMC40NSknO1xuICAgIGN0eC5saW5lV2lkdGggPSAyLjU7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoc2l6ZSAvIDIsIHNpemUgLyAyLCAyMzIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIC8vIFN1YnRsZSBjYXJkaW5hbCB0aWNrcyBvbiB0aGUgY2VudGVyIHJpbmdcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxOTMsIDI1MiwgNTAsIDAuNDUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjb25zdCBkaXJzID0gW1xuICAgICAgWzAsIC0xXSxcbiAgICAgIFsxLCAwXSxcbiAgICAgIFswLCAxXSxcbiAgICAgIFstMSwgMF0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFtkeCwgZHldIG9mIGRpcnMpIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oc2l6ZSAvIDIgKyBkeCAqIDIwNCwgc2l6ZSAvIDIgKyBkeSAqIDIwNCk7XG4gICAgICBjdHgubGluZVRvKHNpemUgLyAyICsgZHggKiAyNDYsIHNpemUgLyAyICsgZHkgKiAyNDYpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIFRhc3RlZnVsIG1pbmltYWwgd2F0ZXJtYXJrIHRleHRcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LCAyNTUsIDI1NSwgMC4wOCknO1xuICAgIGN0eC5mb250ID0gJ2JvbGQgMzRweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KCdLSVJBS1UnLCBzaXplIC8gMiwgMTI4KTtcbiAgICBjdHguZmlsbFRleHQoJ0JPQVJEIEdBTUUnLCBzaXplIC8gMiwgc2l6ZSAtIDEyNCk7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRleC5hbmlzb3Ryb3B5ID0gNDtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVXaWxkY2FyZENhcmRUZXh0dXJlKHZhcmlhbnQ6ICdwdXJwbGUnIHwgJ2xpbWUnKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3QgdyA9IDM4NDtcbiAgICBjb25zdCBoID0gNTEyO1xuICAgIGNvbnN0IGMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKTtcbiAgICBjLndpZHRoID0gdztcbiAgICBjLmhlaWdodCA9IGg7XG4gICAgY29uc3QgY3R4ID0gYy5nZXRDb250ZXh0KCcyZCcpITtcblxuICAgIGNvbnN0IGlzUHVycGxlID0gdmFyaWFudCA9PT0gJ3B1cnBsZSc7XG4gICAgY29uc3QgcHJpbWFyeSA9IGlzUHVycGxlID8gJyM3RTUwQjUnIDogJyNDMUZDMzInO1xuICAgIGNvbnN0IGFjY2VudCA9IGlzUHVycGxlID8gJyNDMUZDMzInIDogJyM3RTUwQjUnO1xuICAgIGNvbnN0IGlua1RleHQgPSBpc1B1cnBsZSA/ICcjRkZGRkZGJyA6ICcjMTIxMjE0JztcblxuICAgIC8vIENhcmQgZGFyayBZMksgYmFzZVxuICAgIGN0eC5maWxsU3R5bGUgPSAnIzE1MTUxZSc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgLy8gU3VidGxlIGRvdCBncmlkXG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMDQ1KSc7XG4gICAgZm9yIChsZXQgeSA9IDI0OyB5IDwgaDsgeSArPSAyOCkge1xuICAgICAgZm9yIChsZXQgeCA9IDI0OyB4IDwgdzsgeCArPSAyOCkge1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMoeCwgeSwgMiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRoaWNrIG5lb24gb3V0ZXIgZnJhbWVcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBwcmltYXJ5O1xuICAgIGN0eC5saW5lV2lkdGggPSAxNDtcbiAgICB0aGlzLmRyYXdSb3VuZFJlY3QoY3R4LCAxNCwgMTQsIHcgLSAyOCwgaCAtIDI4LCAyOCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gSW5uZXIgZGFzaGVkIHNrZXRjaCBib3JkZXJcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5zZXRMaW5lRGFzaChbMTIsIDEwXSk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gYWNjZW50O1xuICAgIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgMzQsIDM0LCB3IC0gNjgsIGggLSA2OCwgMTgpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gVG9wIHN0aWNrZXIgaGVhZGVyIHBpbGxcbiAgICBjdHguZmlsbFN0eWxlID0gcHJpbWFyeTtcbiAgICB0aGlzLmRyYXdSb3VuZFJlY3QoY3R4LCA1MiwgNTQsIHcgLSAxMDQsIDU4LCAxNik7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzEyMTIxNCc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDU7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IGlua1RleHQ7XG4gICAgY3R4LmZvbnQgPSAnYm9sZCAyOHB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgIGN0eC50ZXh0QmFzZWxpbmUgPSAnbWlkZGxlJztcbiAgICBjdHguZmlsbFRleHQoJ1dJTERDQVJEJywgdyAvIDIsIDg0KTtcblxuICAgIC8vIENlbnRlciBlbWJsZW1cbiAgICBpZiAoaXNQdXJwbGUpIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBwcmltYXJ5O1xuICAgICAgdGhpcy5kcmF3U3RhcmJ1cnN0KGN0eCwgdyAvIDIsIDIzNiwgOTQsIDQ2LCAxMCk7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYWNjZW50O1xuICAgICAgdGhpcy5kcmF3Rm91clBvaW50U3RhcihjdHgsIHcgLyAyLCAyMzYsIDU2LCAxMyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBhY2NlbnQ7XG4gICAgICB0aGlzLmRyYXdTdGFyYnVyc3QoY3R4LCB3IC8gMiwgMjM2LCA5NCwgNDYsIDEwKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBwcmltYXJ5O1xuICAgICAgdGhpcy5kcmF3Rm91clBvaW50U3RhcihjdHgsIHcgLyAyLCAyMzYsIDU2LCAxMyk7XG4gICAgfVxuXG4gICAgLy8gQ29ybmVyIHNwYXJrbGVzXG4gICAgY3R4LmZpbGxTdHlsZSA9IGFjY2VudDtcbiAgICB0aGlzLmRyYXdGb3VyUG9pbnRTdGFyKGN0eCwgNjQsIDE1MiwgMTQsIDMuMik7XG4gICAgdGhpcy5kcmF3Rm91clBvaW50U3RhcihjdHgsIHcgLSA2NCwgMzI2LCAxNCwgMy4yKTtcblxuICAgIC8vIEJvdHRvbSB0aXRsZSAmIGJhcmNvZGVcbiAgICBjdHguZmlsbFN0eWxlID0gJyNGRkZGRkYnO1xuICAgIGN0eC5mb250ID0gJ2JvbGQgMzRweCBcIkxpbGl0YU9uZVwiLCBzYW5zLXNlcmlmJztcbiAgICBjdHguZmlsbFRleHQoaXNQdXJwbGUgPyAnQ0hBT1MgREVDSycgOiAnRVZFTlQgREVDSycsIHcgLyAyLCAzNzgpO1xuXG4gICAgLy8gTWluaSBiYXJjb2RlXG4gICAgY29uc3QgYmFyVyA9IFs2LCAzLCA4LCA0LCAzLCA5LCA0LCA3LCAzLCA2LCA0LCA4XTtcbiAgICBsZXQgYnggPSB3IC8gMiAtIDc4O1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjcyKSc7XG4gICAgZm9yIChjb25zdCBidyBvZiBiYXJXKSB7XG4gICAgICBjdHguZmlsbFJlY3QoYngsIDQxMiwgYncsIDM2KTtcbiAgICAgIGJ4ICs9IGJ3ICsgNjtcbiAgICB9XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRleC5hbmlzb3Ryb3B5ID0gNDtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdpbGRjYXJkRGlzcGxheXMoKTogdm9pZCB7XG4gICAgY29uc3QgY29uZmlnczogQXJyYXk8eyB4OiBudW1iZXI7IHo6IG51bWJlcjsgeWF3OiBudW1iZXI7IHZhcmlhbnQ6ICdwdXJwbGUnIHwgJ2xpbWUnOyBwaGFzZTogbnVtYmVyIH0+ID0gW1xuICAgICAgeyB4OiAtMy4xLCB6OiAtMC4yLCB5YXc6IDAuMjQsIHZhcmlhbnQ6ICdwdXJwbGUnLCBwaGFzZTogMCB9LFxuICAgICAgeyB4OiAzLjEsIHo6IC0wLjIsIHlhdzogLTAuMjQsIHZhcmlhbnQ6ICdsaW1lJywgcGhhc2U6IE1hdGguUEkgfSxcbiAgICBdO1xuXG4gICAgZm9yIChjb25zdCBjZmcgb2YgY29uZmlncykge1xuICAgICAgY29uc3QgZ3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIGdyb3VwLnBvc2l0aW9uLnNldChjZmcueCwgQk9BUkRfQ09VUlRZQVJEX1ksIGNmZy56KTtcbiAgICAgIGdyb3VwLnJvdGF0aW9uLnkgPSBjZmcueWF3O1xuXG4gICAgICBjb25zdCBhY2NlbnRDb2xvciA9IGNmZy52YXJpYW50ID09PSAncHVycGxlJyA/ICcjN0U1MEI1JyA6ICcjQzFGQzMyJztcblxuICAgICAgLy8gRGFyayBiZXZlbGVkIGRpc3BsYXkgdHJheVxuICAgICAgY29uc3QgdHJheUdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjYyLCAwLjE0LCAyLjA4KTtcbiAgICAgIGNvbnN0IHRyYXlNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICBjb2xvcjogJyMxOTE5MjQnLFxuICAgICAgICByb3VnaG5lc3M6IDAuNSxcbiAgICAgICAgbWV0YWxuZXNzOiAwLjIyLFxuICAgICAgfSk7XG4gICAgICBjb25zdCB0cmF5ID0gbmV3IFRIUkVFLk1lc2godHJheUdlbywgdHJheU1hdCk7XG4gICAgICB0cmF5LnBvc2l0aW9uLnkgPSAwLjA3O1xuICAgICAgdHJheS5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgIHRyYXkucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgICBncm91cC5hZGQodHJheSk7XG5cbiAgICAgIC8vIE5lb24gcmltIHN0cmlwIGFyb3VuZCBkaXNwbGF5IHRyYXlcbiAgICAgIGNvbnN0IHJpbUdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeSgxLjcsIDAuMDU1LCAyLjE2KTtcbiAgICAgIGNvbnN0IHJpbU1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiBhY2NlbnRDb2xvcixcbiAgICAgICAgZW1pc3NpdmU6IGFjY2VudENvbG9yLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC41NSxcbiAgICAgICAgcm91Z2huZXNzOiAwLjM1LFxuICAgICAgICBtZXRhbG5lc3M6IDAuMTUsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IHJpbSA9IG5ldyBUSFJFRS5NZXNoKHJpbUdlbywgcmltTWF0KTtcbiAgICAgIHJpbS5wb3NpdGlvbi55ID0gMC4wNDtcbiAgICAgIGdyb3VwLmFkZChyaW0pO1xuXG4gICAgICAvLyBTdGFja2VkIDNEIGNhcmQgZGVjayAoNSB0aGluIHN0YWdnZXJlZCBjYXJkIHNsYWJzKVxuICAgICAgY29uc3QgZGVja0NhcmRHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS4yNCwgMC4wNDIsIDEuNjYpO1xuICAgICAgY29uc3QgZWRnZU1hdEEgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoeyBjb2xvcjogJyMyNjI2MzQnLCByb3VnaG5lc3M6IDAuNTUgfSk7XG4gICAgICBjb25zdCBlZGdlTWF0QiA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICAgIGNvbG9yOiBhY2NlbnRDb2xvcixcbiAgICAgICAgZW1pc3NpdmU6IGFjY2VudENvbG9yLFxuICAgICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC4yOCxcbiAgICAgICAgcm91Z2huZXNzOiAwLjQsXG4gICAgICB9KTtcbiAgICAgIGZvciAobGV0IGxheWVyID0gMDsgbGF5ZXIgPCA1OyBsYXllcisrKSB7XG4gICAgICAgIGNvbnN0IHNsYWIgPSBuZXcgVEhSRUUuTWVzaChkZWNrQ2FyZEdlbywgbGF5ZXIgJSAyID09PSAwID8gZWRnZU1hdEEgOiBlZGdlTWF0Qik7XG4gICAgICAgIHNsYWIucG9zaXRpb24uc2V0KChsYXllciAtIDIpICogMC4wMTIsIDAuMTY1ICsgbGF5ZXIgKiAwLjA0NiwgKGxheWVyIC0gMikgKiAwLjAxKTtcbiAgICAgICAgc2xhYi5yb3RhdGlvbi55ID0gKGxheWVyIC0gMikgKiAwLjAyNTtcbiAgICAgICAgc2xhYi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgc2xhYi5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICAgICAgZ3JvdXAuYWRkKHNsYWIpO1xuICAgICAgfVxuXG4gICAgICAvLyBGbG9hdGluZyBoZXJvIDNEIFdpbGRjYXJkIGRpc3BsYXkgY2FyZCBob3ZlcmluZyBhYm92ZSB0aGUgc3RhY2tcbiAgICAgIGNvbnN0IGNhcmRUZXggPSB0aGlzLmNyZWF0ZVdpbGRjYXJkQ2FyZFRleHR1cmUoY2ZnLnZhcmlhbnQpO1xuICAgICAgY29uc3QgY2FyZEZhY2VNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICBtYXA6IGNhcmRUZXgsXG4gICAgICAgIHJvdWdobmVzczogMC4zOCxcbiAgICAgICAgbWV0YWxuZXNzOiAwLjEsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGNhcmRTaWRlTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgY29sb3I6IGFjY2VudENvbG9yLFxuICAgICAgICBlbWlzc2l2ZTogYWNjZW50Q29sb3IsXG4gICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjQ1LFxuICAgICAgICByb3VnaG5lc3M6IDAuMzUsXG4gICAgICB9KTtcbiAgICAgIGNvbnN0IGNhcmRHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoMS4zLCAwLjA1NSwgMS43NCk7XG4gICAgICBjb25zdCBjYXJkTWF0cyA9IFtjYXJkU2lkZU1hdCwgY2FyZFNpZGVNYXQsIGNhcmRGYWNlTWF0LCBjYXJkRmFjZU1hdCwgY2FyZFNpZGVNYXQsIGNhcmRTaWRlTWF0XTtcbiAgICAgIGNvbnN0IGZsb2F0aW5nQ2FyZCA9IG5ldyBUSFJFRS5NZXNoKGNhcmRHZW8sIGNhcmRNYXRzKTtcbiAgICAgIGNvbnN0IGJhc2VZID0gMC43MjtcbiAgICAgIGZsb2F0aW5nQ2FyZC5wb3NpdGlvbi5zZXQoMCwgYmFzZVksIDApO1xuICAgICAgZmxvYXRpbmdDYXJkLnJvdGF0aW9uLnggPSAwLjI4OyAvLyB0aWx0ZWQgZ2VudGx5IHRvd2FyZCB0aGUgY2FtZXJhIGZvciBjcmlzcCByZWFkYWJpbGl0eVxuICAgICAgZmxvYXRpbmdDYXJkLnJvdGF0aW9uLnogPSBjZmcudmFyaWFudCA9PT0gJ3B1cnBsZScgPyAtMC4wOCA6IDAuMDg7XG4gICAgICBmbG9hdGluZ0NhcmQuY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICBncm91cC5hZGQoZmxvYXRpbmdDYXJkKTtcblxuICAgICAgdGhpcy5zY2VuZS5hZGQoZ3JvdXApO1xuICAgICAgdGhpcy53aWxkY2FyZERpc3BsYXlzLnB1c2goe1xuICAgICAgICBmbG9hdGluZ0NhcmQsXG4gICAgICAgIGNhcmRNYXQ6IGNhcmRGYWNlTWF0LFxuICAgICAgICB2YXJpYW50OiBjZmcudmFyaWFudCxcbiAgICAgICAgYmFzZVksXG4gICAgICAgIHBoYXNlOiBjZmcucGhhc2UsXG4gICAgICAgIGJhc2VSb3RaOiBmbG9hdGluZ0NhcmQucm90YXRpb24ueixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlVGlsZUNhbnZhc1RleHR1cmUodGlsZUlkeDogbnVtYmVyKTogVEhSRUUuQ2FudmFzVGV4dHVyZSB7XG4gICAgY29uc3QgdGlsZSA9IEJPQVJEX1RJTEVTW3RpbGVJZHhdO1xuICAgIGNvbnN0IGlzQ29ybmVyID0gdGlsZS5pbmRleCAlIDYgPT09IDA7XG4gICAgY29uc3Qgc2l6ZSA9IDUxMjtcbiAgICBjb25zdCBjID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnY2FudmFzJyk7XG4gICAgYy53aWR0aCA9IHNpemU7XG4gICAgYy5oZWlnaHQgPSBzaXplO1xuICAgIGNvbnN0IGN0eCA9IGMuZ2V0Q29udGV4dCgnMmQnKSE7XG5cbiAgICBpZiAoaXNDb3JuZXIpIHtcbiAgICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgICAgLy8gRElTVElOQ1QgQ09STkVSIFNRVUFSRSBMQU5EIERFU0lHTiAoRnVsbC1mcmFtZSBZMksgQmFkZ2UpXG4gICAgICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgICAgIGNvbnN0IGJnVGludCA9XG4gICAgICAgIHRpbGUua2luZCA9PT0gJ3N0YXJ0JyB8fCB0aWxlLmtpbmQgPT09ICdtYXJrZXQnXG4gICAgICAgICAgPyAnIzE4MjEwZidcbiAgICAgICAgICA6IHRpbGUua2luZCA9PT0gJ3BlcmsnXG4gICAgICAgICAgICA/ICcjMWMxNDI4J1xuICAgICAgICAgICAgOiAnIzFkMWQyNCc7XG4gICAgICBjdHguZmlsbFN0eWxlID0gYmdUaW50O1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gICAgICAvLyBSYWRpYWwgZ2xvdyBiZWhpbmQgZW1ibGVtXG4gICAgICBjb25zdCBnbG93ID0gY3R4LmNyZWF0ZVJhZGlhbEdyYWRpZW50KHNpemUgLyAyLCAxOTAsIDIwLCBzaXplIC8gMiwgMTkwLCAyMTApO1xuICAgICAgZ2xvdy5hZGRDb2xvclN0b3AoMCwgdGlsZS5jb2xvciA9PT0gJyNGRkZGRkYnID8gJ3JnYmEoMjU1LDI1NSwyNTUsMC4xNiknIDogYCR7dGlsZS5jb2xvcn0zM2ApO1xuICAgICAgZ2xvdy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMCwwLDAsMCknKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBnbG93O1xuICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIHNpemUsIHNpemUpO1xuXG4gICAgICAvLyBPdXRlciB0aGljayBhY2NlbnQgZnJhbWUgKyBpbm5lciBkYXNoZWQgc2tldGNoIGZyYW1lXG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSB0aWxlLmNvbG9yO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDE0O1xuICAgICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgMTYsIDE2LCBzaXplIC0gMzIsIHNpemUgLSAzMiwgMzQpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFsxNiwgMTJdKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuMjIpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgMzgsIDM4LCBzaXplIC0gNzYsIHNpemUgLSA3NiwgMjApO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgLy8gQ29ybmVyIGFjY2VudCB0aWNrc1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IHRpbGUuY29sb3I7XG4gICAgICB0aGlzLmRyYXdGb3VyUG9pbnRTdGFyKGN0eCwgNjgsIDY4LCAxNiwgMy41KTtcbiAgICAgIHRoaXMuZHJhd0ZvdXJQb2ludFN0YXIoY3R4LCBzaXplIC0gNjgsIDY4LCAxNiwgMy41KTtcblxuICAgICAgLy8gRGlzdGluY3QgY3VzdG9tIFkySyBlbWJsZW0gcGVyIGNvcm5lclxuICAgICAgaWYgKHRpbGUua2luZCA9PT0gJ3N0YXJ0Jykge1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gJyNDMUZDMzInO1xuICAgICAgICB0aGlzLmRyYXdGb3VyUG9pbnRTdGFyKGN0eCwgc2l6ZSAvIDIsIDE2OCwgNzIsIDE2KTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNGRkZGRkYnO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gNDtcbiAgICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgICBjdHguZWxsaXBzZShzaXplIC8gMiwgMTY4LCA5MiwgMzYsIC0wLjMyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5raW5kID09PSAncGVyaycpIHtcbiAgICAgICAgdGhpcy5kcmF3T3JiaXRTdGFyKGN0eCwgc2l6ZSAvIDIsIDE2OCwgNjQsICcjQzFGQzMyJyk7XG4gICAgICB9IGVsc2UgaWYgKHRpbGUua2luZCA9PT0gJ2xvdW5nZScpIHtcbiAgICAgICAgdGhpcy5kcmF3V2lyZUdsb2JlKGN0eCwgc2l6ZSAvIDIsIDE2OCwgNjAsICcjRkZGRkZGJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmRyYXdEaWFtb25kRW1ibGVtKGN0eCwgc2l6ZSAvIDIsIDE2OCwgNjIsICcjQzFGQzMyJyk7XG4gICAgICB9XG5cbiAgICAgIC8vIEJvbGQgYW5nbGVkIHN0aWNrZXIgcGxhdGUgZm9yIGNvcm5lciB0aXRsZVxuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC50cmFuc2xhdGUoc2l6ZSAvIDIsIDMxNik7XG4gICAgICBjdHgucm90YXRlKC0wLjA0KTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSB0aWxlLmNvbG9yO1xuICAgICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgLTE4NCwgLTQ0LCAzNjgsIDg4LCAyMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDY7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzEyMTIxNCc7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSB0aWxlLmNvbG9yID09PSAnIzdFNTBCNScgPyAnI0ZGRkZGRicgOiAnIzEyMTIxNCc7XG4gICAgICBjdHguZm9udCA9ICdib2xkIDUwcHggXCJMaWxpdGFPbmVcIiwgc2Fucy1zZXJpZic7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICBjdHguZmlsbFRleHQodGlsZS5zaG9ydE5hbWUsIDAsIDMpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcblxuICAgICAgLy8gQ29ybmVyIHJld2FyZCBwaWxsIGF0IGJvdHRvbVxuICAgICAgY29uc3Qgc3ViVGV4dCA9XG4gICAgICAgIHRpbGUua2luZCA9PT0gJ3N0YXJ0J1xuICAgICAgICAgID8gJyskNDAwICYgKzUlIERJU1QnXG4gICAgICAgICAgOiB0aWxlLmtpbmQgPT09ICdwZXJrJ1xuICAgICAgICAgICAgPyAnUElDSyAxIFBFUksnXG4gICAgICAgICAgICA6IHRpbGUua2luZCA9PT0gJ21hcmtldCdcbiAgICAgICAgICAgICAgPyAnKyQyMDAgRElWSURFTkQnXG4gICAgICAgICAgICAgIDogJyskMTUwIFJFU1QgR1JBTlQnO1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjRkZGRkZGJztcbiAgICAgIGN0eC5mb250ID0gJ2JvbGQgMjhweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KHN1YlRleHQsIHNpemUgLyAyLCA0MjQpO1xuXG4gICAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICAgIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgICB0ZXguYW5pc290cm9weSA9IDQ7XG4gICAgICByZXR1cm4gdGV4O1xuICAgIH1cblxuICAgIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgIC8vIFNJREUgUFJPUEVSVFkgJiBTUEVDSUFMIExBTkRTIChTbGVlayBZMksgU3RyZWV0d2VhciBEZWVkIENhcmQpXG4gICAgLy8gPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjMTUxNTFjJztcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgc2l6ZSwgc2l6ZSk7XG5cbiAgICAvLyBTdWJ0bGUgZGlhZ29uYWwgZG90IHRleHR1cmVcbiAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LDI1NSwyNTUsMC4wMzIpJztcbiAgICBmb3IgKGxldCB5ID0gMzI7IHkgPCBzaXplOyB5ICs9IDM2KSB7XG4gICAgICBmb3IgKGxldCB4ID0gMzI7IHggPCBzaXplOyB4ICs9IDM2KSB7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYyh4LCB5LCAyLjYsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDcmlzcCBvdXRlciBjYXJkIGZyYW1lXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyMyZDJkM2QnO1xuICAgIGN0eC5saW5lV2lkdGggPSAxMDtcbiAgICB0aGlzLmRyYXdSb3VuZFJlY3QoY3R4LCAxMCwgMTAsIHNpemUgLSAyMCwgc2l6ZSAtIDIwLCAyNik7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gSW5uZXIgc3VidGxlIGFjY2VudCBoYWlybGluZVxuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuMDgpJztcbiAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgIHRoaXMuZHJhd1JvdW5kUmVjdChjdHgsIDI2LCAyNiwgc2l6ZSAtIDUyLCBzaXplIC0gNTIsIDE4KTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjb25zdCBkYXJrVGV4dE9uSGVhZGVyID0gdGlsZS5jb2xvciAhPT0gJyM3RTUwQjUnO1xuXG4gICAgaWYgKHRpbGUua2luZCA9PT0gJ3Byb3BlcnR5Jykge1xuICAgICAgLy8gVG9wIHJvdW5kZWQgZGlzdHJpY3QgaGVhZGVyIGJhbm5lclxuICAgICAgY3R4LmZpbGxTdHlsZSA9IHRpbGUuY29sb3I7XG4gICAgICB0aGlzLmRyYXdSb3VuZFJlY3QoY3R4LCAyOCwgMjgsIHNpemUgLSA1NiwgMTA4LCAxOCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMxMjEyMTQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDY7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIC8vIFRpbnkgWTJLIDQtcG9pbnQgc3RhciBvbiBsZWZ0IG9mIGhlYWRlclxuICAgICAgY3R4LmZpbGxTdHlsZSA9IGRhcmtUZXh0T25IZWFkZXIgPyAnIzEyMTIxNCcgOiAnI0MxRkMzMic7XG4gICAgICB0aGlzLmRyYXdGb3VyUG9pbnRTdGFyKGN0eCwgNzQsIDgyLCAxOCwgNCk7XG5cbiAgICAgIC8vIFByaWNlIHRhZyBjZW50ZXJlZCBpbiBoZWFkZXJcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBkYXJrVGV4dE9uSGVhZGVyID8gJyMxMjEyMTQnIDogJyNGRkZGRkYnO1xuICAgICAgY3R4LmZvbnQgPSAnYm9sZCA0OHB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICBjdHguZmlsbFRleHQoYCQke3RpbGUucHJpY2V9YCwgc2l6ZSAvIDIsIDg0KTtcblxuICAgICAgLy8gTWluaSBzdHJlZXR3ZWFyIGJhcmNvZGUgbW90aWYgb24gcmlnaHQgb2YgaGVhZGVyXG4gICAgICBjb25zdCBieCA9IHNpemUgLSAxMDI7XG4gICAgICBjb25zdCB3aWR0aHMgPSBbNSwgMywgNywgMywgNiwgNF07XG4gICAgICBsZXQgY3VyWCA9IGJ4O1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGRhcmtUZXh0T25IZWFkZXIgPyAncmdiYSgxOCwxOCwyMCwwLjY1KScgOiAncmdiYSgyNTUsMjU1LDI1NSwwLjc1KSc7XG4gICAgICBmb3IgKGNvbnN0IHcgb2Ygd2lkdGhzKSB7XG4gICAgICAgIGN0eC5maWxsUmVjdChjdXJYLCA2MiwgdywgNDApO1xuICAgICAgICBjdXJYICs9IHcgKyA1O1xuICAgICAgfVxuXG4gICAgICAvLyBQcm9wZXJ0eSBOYW1lXG4gICAgICBjdHguZmlsbFN0eWxlID0gJyNGRkZGRkYnO1xuICAgICAgY3R4LmZvbnQgPSAnYm9sZCA1NnB4IFwiTGlsaXRhT25lXCIsIHNhbnMtc2VyaWYnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KHRpbGUuc2hvcnROYW1lLCBzaXplIC8gMiwgMjMyKTtcblxuICAgICAgLy8gUmVudCBwaWxsXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjU1LDI1NSwyNTUsMC4wNyknO1xuICAgICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgMTA2LCAyOTAsIHNpemUgLSAyMTIsIDYyLCAzMSk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gdGlsZS5jb2xvcjtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAzLjU7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI0VBRUFGNCc7XG4gICAgICBjdHguZm9udCA9ICdib2xkIDMwcHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgICAgIGN0eC5maWxsVGV4dChgUkVOVCAkJHt0aWxlLmJhc2VSZW50fWAsIHNpemUgLyAyLCAzMjMpO1xuXG4gICAgICAvLyAzIFRpZXIgcGlwcyBhbG9uZyBib3R0b21cbiAgICAgIGZvciAobGV0IHQgPSAwOyB0IDwgMzsgdCsrKSB7XG4gICAgICAgIGNvbnN0IHB4ID0gc2l6ZSAvIDIgKyAodCAtIDEpICogNDQ7XG4gICAgICAgIGNvbnN0IHB5ID0gNDE0O1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyNTUsMjU1LDI1NSwwLjI4KSc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8ocHgsIHB5IC0gMTIpO1xuICAgICAgICBjdHgubGluZVRvKHB4ICsgMTIsIHB5KTtcbiAgICAgICAgY3R4LmxpbmVUbyhweCwgcHkgKyAxMik7XG4gICAgICAgIGN0eC5saW5lVG8ocHggLSAxMiwgcHkpO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU2lkZSBTcGVjaWFsIFRpbGVzOiBXSUxEQ0FSRCwgQVVESVQsIFNpZGUgUEVSSyBMQUJcbiAgICAgIGN0eC5maWxsU3R5bGUgPSB0aWxlLmNvbG9yO1xuICAgICAgdGhpcy5kcmF3Um91bmRSZWN0KGN0eCwgMjgsIDI4LCBzaXplIC0gNTYsIDg2LCAxOCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMxMjEyMTQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDY7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIGN0eC5maWxsU3R5bGUgPSBkYXJrVGV4dE9uSGVhZGVyID8gJyMxMjEyMTQnIDogJyNGRkZGRkYnO1xuICAgICAgY3R4LmZvbnQgPSAnYm9sZCAzNHB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgICBjb25zdCBoZWFkZXJUYWcgPSB0aWxlLmtpbmQgPT09ICdldmVudCcgPyAnQ0FSRCBEUk9QJyA6IHRpbGUua2luZCA9PT0gJ3RheCcgPyAnOCUgQVVESVQnIDogJ1BFUksgRFJPUCc7XG4gICAgICBjdHguZmlsbFRleHQoaGVhZGVyVGFnLCBzaXplIC8gMiwgNzIpO1xuXG4gICAgICAvLyBDZW50ZXIgWTJLIGdyYXBoaWNcbiAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdldmVudCcpIHtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjN0U1MEI1JztcbiAgICAgICAgdGhpcy5kcmF3U3RhcmJ1cnN0KGN0eCwgc2l6ZSAvIDIsIDIxNCwgNzAsIDMyLCA5KTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjQzFGQzMyJztcbiAgICAgICAgdGhpcy5kcmF3Rm91clBvaW50U3RhcihjdHgsIHNpemUgLyAyLCAyMTQsIDM0LCA4KTtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5raW5kID09PSAndGF4Jykge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI0ZGNUU5Qyc7XG4gICAgICAgIGN0eC5saW5lV2lkdGggPSA4O1xuICAgICAgICBjdHgubGluZUpvaW4gPSAncm91bmQnO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5tb3ZlVG8oc2l6ZSAvIDIsIDE1Mik7XG4gICAgICAgIGN0eC5saW5lVG8oc2l6ZSAvIDIgKyA2NCwgMjYyKTtcbiAgICAgICAgY3R4LmxpbmVUbyhzaXplIC8gMiAtIDY0LCAyNjIpO1xuICAgICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjRkY1RTlDJztcbiAgICAgICAgY3R4LmZvbnQgPSAnYm9sZCA2MHB4IFwiU3BhY2VNb25vXCIsIG1vbm9zcGFjZSc7XG4gICAgICAgIGN0eC5maWxsVGV4dCgnIScsIHNpemUgLyAyLCAyMjQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5kcmF3T3JiaXRTdGFyKGN0eCwgc2l6ZSAvIDIsIDIxMiwgNTQsICcjQzFGQzMyJyk7XG4gICAgICB9XG5cbiAgICAgIC8vIFRpbGUgdGl0bGVcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnI0ZGRkZGRic7XG4gICAgICBjdHguZm9udCA9ICdib2xkIDUycHggXCJMaWxpdGFPbmVcIiwgc2Fucy1zZXJpZic7XG4gICAgICBjdHguZmlsbFRleHQodGlsZS5zaG9ydE5hbWUsIHNpemUgLyAyLCAzNDIpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gdGlsZS5raW5kID09PSAnZXZlbnQnID8gJyNDMUZDMzInIDogdGlsZS5jb2xvcjtcbiAgICAgIGN0eC5mb250ID0gJ2JvbGQgMjZweCBcIlNwYWNlTW9ub1wiLCBtb25vc3BhY2UnO1xuICAgICAgY29uc3QgZm9vdCA9IHRpbGUua2luZCA9PT0gJ2V2ZW50JyA/ICdEUkFXIFdJTERDQVJEJyA6IHRpbGUua2luZCA9PT0gJ3RheCcgPyAnQ0lUWSBUQVgnIDogJ1BJQ0sgUEVSSyc7XG4gICAgICBjdHguZmlsbFRleHQoZm9vdCwgc2l6ZSAvIDIsIDQwNCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHRpbGUgaW5kZXggc3RhbXAgYm90dG9tLXJpZ2h0XG4gICAgY3R4LmZpbGxTdHlsZSA9ICdyZ2JhKDI1NSwyNTUsMjU1LDAuMjIpJztcbiAgICBjdHguZm9udCA9ICdib2xkIDIycHggXCJTcGFjZU1vbm9cIiwgbW9ub3NwYWNlJztcbiAgICBjdHgudGV4dEFsaWduID0gJ3JpZ2h0JztcbiAgICBjdHguZmlsbFRleHQoYCMke1N0cmluZyh0aWxlLmluZGV4ICsgMSkucGFkU3RhcnQoMiwgJzAnKX1gLCBzaXplIC0gMzQsIHNpemUgLSAzMik7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRleC5hbmlzb3Ryb3B5ID0gNDtcbiAgICByZXR1cm4gdGV4O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJvYXJkQmFzZSgpOiB2b2lkIHtcbiAgICBjb25zdCBvdXRlclNwYW4gPSBCT0FSRF9IQUxGICogMiArIFRJTEVfU1BBQ0lORyArIDAuNztcbiAgICAvLyBNYWluIGJldmVsZWQgdGFibGV0b3Agc2xhYlxuICAgIGNvbnN0IGJhc2VHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkob3V0ZXJTcGFuLCAwLjQyLCBvdXRlclNwYW4pO1xuICAgIGNvbnN0IGJhc2VNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6ICcjMTYxNjFlJyxcbiAgICAgIHJvdWdobmVzczogMC42NSxcbiAgICAgIG1ldGFsbmVzczogMC4xOCxcbiAgICB9KTtcbiAgICBjb25zdCBiYXNlTWVzaCA9IG5ldyBUSFJFRS5NZXNoKGJhc2VHZW8sIGJhc2VNYXQpO1xuICAgIGJhc2VNZXNoLnBvc2l0aW9uLnkgPSAtMC4xMTtcbiAgICBiYXNlTWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChiYXNlTWVzaCk7XG5cbiAgICAvLyBTdWJ0bGUgcHVycGxlIG5lb24gcmltIGJvcmRlciBhcm91bmQgb3V0ZXIgYm9hcmQgZWRnZVxuICAgIGNvbnN0IHJpbUdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShvdXRlclNwYW4gKyAwLjE2LCAwLjEyLCBvdXRlclNwYW4gKyAwLjE2KTtcbiAgICBjb25zdCByaW1NYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6ICcjMjMxYzMwJyxcbiAgICAgIGVtaXNzaXZlOiAnIzdFNTBCNScsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC4zNSxcbiAgICAgIHJvdWdobmVzczogMC40LFxuICAgICAgbWV0YWxuZXNzOiAwLjM1LFxuICAgIH0pO1xuICAgIGNvbnN0IHJpbU1lc2ggPSBuZXcgVEhSRUUuTWVzaChyaW1HZW8sIHJpbU1hdCk7XG4gICAgcmltTWVzaC5wb3NpdGlvbi55ID0gLTAuMTg7XG4gICAgdGhpcy5zY2VuZS5hZGQocmltTWVzaCk7XG5cbiAgICAvLyBTaW1wbGlmaWVkLCBtaW5pbWFsIFkySyBjZW50ZXIgY291cnR5YXJkIG1hdFxuICAgIGNvbnN0IGlubmVyU3BhbiA9IEJPQVJEX0hBTEYgKiAyIC0gVElMRV9TUEFDSU5HIC0gMC4xODtcbiAgICBjb25zdCBjb3VydHlhcmRUZXggPSB0aGlzLmNyZWF0ZUNvdXJ0eWFyZFRleHR1cmUoKTtcbiAgICBjb25zdCBjb3VydEdlbyA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KGlubmVyU3BhbiwgaW5uZXJTcGFuKTtcbiAgICBjb3VydEdlby5yb3RhdGVYKC1NYXRoLlBJIC8gMik7XG4gICAgY29uc3QgY291cnRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiBjb3VydHlhcmRUZXgsXG4gICAgICByb3VnaG5lc3M6IDAuNzgsXG4gICAgICBtZXRhbG5lc3M6IDAuMDYsXG4gICAgfSk7XG4gICAgdGhpcy5jb3VydE1hdCA9IGNvdXJ0TWF0O1xuICAgIGNvbnN0IGNvdXJ0TWVzaCA9IG5ldyBUSFJFRS5NZXNoKGNvdXJ0R2VvLCBjb3VydE1hdCk7XG4gICAgY291cnRNZXNoLnBvc2l0aW9uLnkgPSAwLjEyO1xuICAgIGNvdXJ0TWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLmFkZChjb3VydE1lc2gpO1xuXG4gICAgLy8gM0QgV2lsZGNhcmQgZGlzcGxheXMgZmxhbmtpbmcgdGhlIGxlZnQgYW5kIHJpZ2h0IHNpZGVzIG9mIHRoZSBjZW50ZXIgQ3J5c3RhbFxuICAgIHRoaXMuYnVpbGRXaWxkY2FyZERpc3BsYXlzKCk7XG5cbiAgICAvLyBCdWlsZCBhbGwgMjQgM0QgdGlsZXMgKGNvcm5lcnMgZ2V0IGRpc3RpbmN0IGVsZXZhdGVkIHBlZGVzdGFsICsgYWNjZW50IHRyaW0pXG4gICAgY29uc3QgdGlsZVcgPSBUSUxFX1NQQUNJTkcgLSAwLjE7XG4gICAgY29uc3QgdGlsZVNpZGVNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6ICcjMjIyMjJlJyxcbiAgICAgIHJvdWdobmVzczogMC41NSxcbiAgICAgIG1ldGFsbmVzczogMC4xNSxcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgdGlsZSBvZiBCT0FSRF9USUxFUykge1xuICAgICAgY29uc3QgcG9zID0gZ2V0VGlsZVdvcmxkUG9zKHRpbGUuaW5kZXgpO1xuICAgICAgY29uc3QgaXNDb3JuZXIgPSB0aWxlLmluZGV4ICUgNiA9PT0gMDtcbiAgICAgIGNvbnN0IHRvcFRleCA9IHRoaXMuY3JlYXRlVGlsZUNhbnZhc1RleHR1cmUodGlsZS5pbmRleCk7XG4gICAgICBjb25zdCB0b3BNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICBtYXA6IHRvcFRleCxcbiAgICAgICAgcm91Z2huZXNzOiAwLjUsXG4gICAgICAgIG1ldGFsbmVzczogMC4wOCxcbiAgICAgIH0pO1xuICAgICAgdGhpcy50aWxlVG9wTWF0ZXJpYWxzLnB1c2goeyBpbmRleDogdGlsZS5pbmRleCwgbWF0OiB0b3BNYXQgfSk7XG5cbiAgICAgIGNvbnN0IGggPSBpc0Nvcm5lciA/IDAuMjUgOiAwLjI7XG4gICAgICBjb25zdCB3ID0gaXNDb3JuZXIgPyB0aWxlVyArIDAuMDYgOiB0aWxlVztcbiAgICAgIGNvbnN0IHRpbGVHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkodywgaCwgdyk7XG4gICAgICBjb25zdCBjb3JuZXJTaWRlTWF0ID0gaXNDb3JuZXJcbiAgICAgICAgPyBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgICAgY29sb3I6ICcjMjUyNTM0JyxcbiAgICAgICAgICAgIGVtaXNzaXZlOiB0aWxlLmNvbG9yLFxuICAgICAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuMTgsXG4gICAgICAgICAgICByb3VnaG5lc3M6IDAuNDUsXG4gICAgICAgICAgICBtZXRhbG5lc3M6IDAuMjUsXG4gICAgICAgICAgfSlcbiAgICAgICAgOiB0aWxlU2lkZU1hdDtcbiAgICAgIGNvbnN0IG1hdHMgPSBbY29ybmVyU2lkZU1hdCwgY29ybmVyU2lkZU1hdCwgdG9wTWF0LCB0aWxlU2lkZU1hdCwgY29ybmVyU2lkZU1hdCwgY29ybmVyU2lkZU1hdF07XG4gICAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2godGlsZUdlbywgbWF0cyk7XG4gICAgICBtZXNoLnBvc2l0aW9uLnNldChwb3MueCwgaXNDb3JuZXIgPyAwLjE0NSA6IDAuMTIsIHBvcy56KTtcbiAgICAgIG1lc2gucm90YXRpb24ueSA9IHBvcy55YXc7XG4gICAgICBtZXNoLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgbWVzaC51c2VyRGF0YS50aWxlSW5kZXggPSB0aWxlLmluZGV4O1xuICAgICAgdGhpcy5zY2VuZS5hZGQobWVzaCk7XG4gICAgICB0aGlzLnRpbGVQaWNrTWVzaGVzLnB1c2gobWVzaCk7XG5cbiAgICAgIGlmICh0aWxlLmtpbmQgPT09ICdwcm9wZXJ0eScpIHtcbiAgICAgICAgY29uc3QgYW5jaG9yID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICAgIC8vIFBsYWNlIGJ1aWxkaW5nIHNsaWdodGx5IHRvd2FyZCB0aGUgaW5uZXIgc2lkZSBvZiB0aGUgdGlsZSBzbyB0b2tlbnMgaGF2ZSBjbGVhciBzdGFuZGluZyByb29tXG4gICAgICAgIGNvbnN0IGlud2FyZFggPSBwb3Muc2lkZSA9PT0gJ2xlZnQnID8gMC41MiA6IHBvcy5zaWRlID09PSAncmlnaHQnID8gLTAuNTIgOiAwO1xuICAgICAgICBjb25zdCBpbndhcmRaID0gcG9zLnNpZGUgPT09ICd0b3AnID8gMC41MiA6IHBvcy5zaWRlID09PSAnYm90dG9tJyA/IC0wLjUyIDogMDtcbiAgICAgICAgYW5jaG9yLnBvc2l0aW9uLnNldChwb3MueCArIGlud2FyZFgsIDAuMjIsIHBvcy56ICsgaW53YXJkWik7XG4gICAgICAgIGFuY2hvci5yb3RhdGlvbi55ID0gcG9zLnlhdztcbiAgICAgICAgdGhpcy5zY2VuZS5hZGQoYW5jaG9yKTtcblxuICAgICAgICAvLyBPd25lciBkZWVkIGdsb3cgc3RyaXAgYWxvbmcgdGhlIG91dGVyIHJpbSBvZiB0aGUgdGlsZVxuICAgICAgICBjb25zdCBtYXJrZXJHZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkodGlsZVcgKiAwLjg4LCAwLjA2LCAwLjE2KTtcbiAgICAgICAgY29uc3QgbWFya2VyTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICAgIGVtaXNzaXZlOiAnI2ZmZmZmZicsXG4gICAgICAgICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNzUsXG4gICAgICAgICAgcm91Z2huZXNzOiAwLjI1LFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3Qgb3duZXJNYXJrZXIgPSBuZXcgVEhSRUUuTWVzaChtYXJrZXJHZW8sIG1hcmtlck1hdCk7XG4gICAgICAgIGNvbnN0IG91dFggPSBwb3Muc2lkZSA9PT0gJ2xlZnQnID8gLTAuODYgOiBwb3Muc2lkZSA9PT0gJ3JpZ2h0JyA/IDAuODYgOiAwO1xuICAgICAgICBjb25zdCBvdXRaID0gcG9zLnNpZGUgPT09ICd0b3AnID8gLTAuODYgOiBwb3Muc2lkZSA9PT0gJ2JvdHRvbScgPyAwLjg2IDogMDtcbiAgICAgICAgb3duZXJNYXJrZXIucG9zaXRpb24uc2V0KHBvcy54ICsgb3V0WCwgMC4yNCwgcG9zLnogKyBvdXRaKTtcbiAgICAgICAgb3duZXJNYXJrZXIucm90YXRpb24ueSA9IHBvcy55YXc7XG4gICAgICAgIG93bmVyTWFya2VyLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zY2VuZS5hZGQob3duZXJNYXJrZXIpO1xuXG4gICAgICAgIC8vIEJsb2NrYWRlIFJpb3QgcHVsc2luZyByaW5nXG4gICAgICAgIGNvbnN0IGJsb2NrR2VvID0gbmV3IFRIUkVFLlJpbmdHZW9tZXRyeSgwLjc1LCAwLjk0LCA0KTtcbiAgICAgICAgYmxvY2tHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgICAgICBibG9ja0dlby5yb3RhdGVZKE1hdGguUEkgLyA0KTtcbiAgICAgICAgY29uc3QgYmxvY2tNYXQgPSBuZXcgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwoe1xuICAgICAgICAgIGNvbG9yOiAnI0ZGM0I3RicsXG4gICAgICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICAgICAgb3BhY2l0eTogMC44OCxcbiAgICAgICAgICBzaWRlOiBUSFJFRS5Eb3VibGVTaWRlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29uc3QgYmxvY2thZGVSaW5nID0gbmV3IFRIUkVFLk1lc2goYmxvY2tHZW8sIGJsb2NrTWF0KTtcbiAgICAgICAgYmxvY2thZGVSaW5nLnBvc2l0aW9uLnNldChwb3MueCwgMC4yNDUsIHBvcy56KTtcbiAgICAgICAgYmxvY2thZGVSaW5nLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5zY2VuZS5hZGQoYmxvY2thZGVSaW5nKTtcblxuICAgICAgICB0aGlzLmJ1aWxkaW5nU2xvdHMuc2V0KHRpbGUuaW5kZXgsIHtcbiAgICAgICAgICB0aWxlSW5kZXg6IHRpbGUuaW5kZXgsXG4gICAgICAgICAgYW5jaG9yLFxuICAgICAgICAgIGN1cnJlbnRUaWVyOiAwLFxuICAgICAgICAgIG1lc2g6IG51bGwsXG4gICAgICAgICAgcG9wVGltZXI6IDAsXG4gICAgICAgICAgb3duZXJNYXJrZXIsXG4gICAgICAgICAgYmxvY2thZGVSaW5nLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVmcmVzaEJvYXJkVGV4dHVyZXMoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY291cnRNYXQpIHtcbiAgICAgIGNvbnN0IHByZXYgPSB0aGlzLmNvdXJ0TWF0Lm1hcDtcbiAgICAgIHRoaXMuY291cnRNYXQubWFwID0gdGhpcy5jcmVhdGVDb3VydHlhcmRUZXh0dXJlKCk7XG4gICAgICB0aGlzLmNvdXJ0TWF0Lm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgICAgIHByZXY/LmRpc3Bvc2UoKTtcbiAgICB9XG4gICAgZm9yIChjb25zdCBzbG90IG9mIHRoaXMud2lsZGNhcmREaXNwbGF5cykge1xuICAgICAgY29uc3QgcHJldiA9IHNsb3QuY2FyZE1hdC5tYXA7XG4gICAgICBzbG90LmNhcmRNYXQubWFwID0gdGhpcy5jcmVhdGVXaWxkY2FyZENhcmRUZXh0dXJlKHNsb3QudmFyaWFudCk7XG4gICAgICBzbG90LmNhcmRNYXQubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgICAgcHJldj8uZGlzcG9zZSgpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGVudHJ5IG9mIHRoaXMudGlsZVRvcE1hdGVyaWFscykge1xuICAgICAgY29uc3QgcHJldiA9IGVudHJ5Lm1hdC5tYXA7XG4gICAgICBlbnRyeS5tYXQubWFwID0gdGhpcy5jcmVhdGVUaWxlQ2FudmFzVGV4dHVyZShlbnRyeS5pbmRleCk7XG4gICAgICBlbnRyeS5tYXQubmVlZHNVcGRhdGUgPSB0cnVlO1xuICAgICAgcHJldj8uZGlzcG9zZSgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBsb2FkTW9kZWxzKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGxvYWRHbGIgPSAodXJsOiBzdHJpbmcpOiBQcm9taXNlPFRIUkVFLkdyb3VwPiA9PlxuICAgICAgbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICB0aGlzLmxvYWRlci5sb2FkKHVybCwgKGdsdGYpID0+IHJlc29sdmUoZ2x0Zi5zY2VuZSksIHVuZGVmaW5lZCwgcmVqZWN0KTtcbiAgICAgIH0pO1xuXG4gICAgY29uc3QgW1xuICAgICAgY3Jvd24sXG4gICAgICBzbmVha2VyLFxuICAgICAgY2F0LFxuICAgICAgYm9vbWJveCxcbiAgICAgIHQxLFxuICAgICAgdDIsXG4gICAgICB0MyxcbiAgICAgIGRpZSxcbiAgICAgIGNlbnRlcnBpZWNlLFxuICAgIF0gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICBsb2FkR2xiKEFWQVRBUl9PUFRJT05TWzBdLm1vZGVsUGF0aCksXG4gICAgICBsb2FkR2xiKEFWQVRBUl9PUFRJT05TWzFdLm1vZGVsUGF0aCksXG4gICAgICBsb2FkR2xiKEFWQVRBUl9PUFRJT05TWzJdLm1vZGVsUGF0aCksXG4gICAgICBsb2FkR2xiKEFWQVRBUl9PUFRJT05TWzNdLm1vZGVsUGF0aCksXG4gICAgICBsb2FkR2xiKCdhc3NldHMvbW9kZWxzL2JsZGdfdGllcjFfa2lvc2suZ2xiJyksXG4gICAgICBsb2FkR2xiKCdhc3NldHMvbW9kZWxzL2JsZGdfdGllcjJfbG9mdC5nbGInKSxcbiAgICAgIGxvYWRHbGIoJ2Fzc2V0cy9tb2RlbHMvYmxkZ190aWVyM190b3dlci5nbGInKSxcbiAgICAgIGxvYWRHbGIoJ2Fzc2V0cy9tb2RlbHMvZGljZS5nbGInKSxcbiAgICAgIGxvYWRHbGIoJ2Fzc2V0cy9tb2RlbHMvY2VudGVycGllY2UuZ2xiJyksXG4gICAgXSk7XG5cbiAgICBjb25zdCBwcmVwID0gKG9iajogVEhSRUUuT2JqZWN0M0QpID0+IHtcbiAgICAgIG9iai50cmF2ZXJzZSgoY2hpbGQpID0+IHtcbiAgICAgICAgaWYgKGNoaWxkIGluc3RhbmNlb2YgVEhSRUUuTWVzaCkge1xuICAgICAgICAgIGNoaWxkLmNhc3RTaGFkb3cgPSB0cnVlO1xuICAgICAgICAgIGNoaWxkLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9O1xuXG4gICAgW2Nyb3duLCBzbmVha2VyLCBjYXQsIGJvb21ib3gsIHQxLCB0MiwgdDMsIGRpZSwgY2VudGVycGllY2VdLmZvckVhY2gocHJlcCk7XG5cbiAgICAvLyBFbmZvcmNlIGZ1bGx5IG9wYXF1ZSwgaGlnaC1jb250cmFzdCBkYXJrIHBpcHMgd2l0aCB6ZXJvIGFscGhhIGJsZW5kaW5nIG9yIHotZmlnaHRpbmdcbiAgICBkaWUudHJhdmVyc2UoKGNoaWxkKSA9PiB7XG4gICAgICBpZiAoY2hpbGQgaW5zdGFuY2VvZiBUSFJFRS5NZXNoICYmIGNoaWxkLm1hdGVyaWFsIGluc3RhbmNlb2YgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwpIHtcbiAgICAgICAgaWYgKGNoaWxkLm1hdGVyaWFsLm5hbWUgPT09ICdEaWVQaXAnIHx8IGNoaWxkLm1hdGVyaWFsLm5hbWUgPT09ICdEaWVQaXBMaW1lJykge1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLmNvbG9yLnNldCgnIzBhMGExMicpO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLmVtaXNzaXZlLnNldCgnIzAwMDAwMCcpO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLmVtaXNzaXZlSW50ZW5zaXR5ID0gMDtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5yb3VnaG5lc3MgPSAwLjQyO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLm1ldGFsbmVzcyA9IDAuMDtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC50cmFuc3BhcmVudCA9IGZhbHNlO1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLm9wYWNpdHkgPSAxLjA7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwuZGVwdGhXcml0ZSA9IHRydWU7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwuc2lkZSA9IFRIUkVFLkZyb250U2lkZTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5wb2x5Z29uT2Zmc2V0ID0gdHJ1ZTtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5wb2x5Z29uT2Zmc2V0RmFjdG9yID0gLTI7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwucG9seWdvbk9mZnNldFVuaXRzID0gLTI7XG4gICAgICAgIH0gZWxzZSBpZiAoY2hpbGQubWF0ZXJpYWwubmFtZSA9PT0gJ0RpZUJvZHknKSB7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwuY29sb3Iuc2V0KCcjZjRmNGY4Jyk7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwucm91Z2huZXNzID0gMC4yODtcbiAgICAgICAgICBjaGlsZC5tYXRlcmlhbC5tZXRhbG5lc3MgPSAwLjA0O1xuICAgICAgICAgIGNoaWxkLm1hdGVyaWFsLnRyYW5zcGFyZW50ID0gZmFsc2U7XG4gICAgICAgICAgY2hpbGQubWF0ZXJpYWwub3BhY2l0eSA9IDEuMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5hdmF0YXJUZW1wbGF0ZXMuc2V0KCdjcm93bicsIGNyb3duKTtcbiAgICB0aGlzLmF2YXRhclRlbXBsYXRlcy5zZXQoJ3NuZWFrZXInLCBzbmVha2VyKTtcbiAgICB0aGlzLmF2YXRhclRlbXBsYXRlcy5zZXQoJ2NhdCcsIGNhdCk7XG4gICAgdGhpcy5hdmF0YXJUZW1wbGF0ZXMuc2V0KCdib29tYm94JywgYm9vbWJveCk7XG4gICAgdGhpcy5idWlsZGluZ1RlbXBsYXRlcy5zZXQoMSwgdDEpO1xuICAgIHRoaXMuYnVpbGRpbmdUZW1wbGF0ZXMuc2V0KDIsIHQyKTtcbiAgICB0aGlzLmJ1aWxkaW5nVGVtcGxhdGVzLnNldCgzLCB0Myk7XG4gICAgdGhpcy5kaWVUZW1wbGF0ZSA9IGRpZTtcblxuICAgIC8vIFBsYWNlIGNlbnRlcnBpZWNlIGluIHRoZSBjb3VydHlhcmRcbiAgICB0aGlzLmNlbnRlcnBpZWNlTWVzaCA9IGNlbnRlcnBpZWNlO1xuICAgIHRoaXMuY2VudGVycGllY2VNZXNoLnBvc2l0aW9uLnNldCgwLCAwLjEzLCAwKTtcbiAgICB0aGlzLmNlbnRlcnBpZWNlTWVzaC5zY2FsZS5zZXRTY2FsYXIoMS4wNSk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5jZW50ZXJwaWVjZU1lc2gpO1xuICAgIHRoaXMuY2VudGVyT3JiaXRSaW5nID0gdGhpcy5jZW50ZXJwaWVjZU1lc2guZ2V0T2JqZWN0QnlOYW1lKCdPcmJpdFJpbmcnKSA/PyBudWxsO1xuXG4gICAgLy8gTWVhc3VyZSBkaWUgbW9kZWwgYm91bmRzIHNvIHdlIGNhbiBjZW50ZXIgZWFjaCBkaWUgYXQgaXRzIHRydWUgZ2VvbWV0cmljIHBpdm90XG4gICAgY29uc3QgZGllQm94ID0gbmV3IFRIUkVFLkJveDMoKS5zZXRGcm9tT2JqZWN0KGRpZSk7XG4gICAgY29uc3QgZGllQ2VudGVyID0gZGllQm94LmdldENlbnRlcihuZXcgVEhSRUUuVmVjdG9yMygpKTtcbiAgICBjb25zdCBkaWVTaXplID0gZGllQm94LmdldFNpemUobmV3IFRIUkVFLlZlY3RvcjMoKSk7XG4gICAgY29uc3QgZGllU2NhbGUgPSAxLjA1O1xuICAgIGNvbnN0IGhhbGZIZWlnaHQgPSAoZGllU2l6ZS55ICogMC41KSAqIGRpZVNjYWxlO1xuXG4gICAgLy8gQ3JlYXRlIDIgcGh5c2ljYWwgM0QgZGljZSBpbiB0aGUgY291cnR5YXJkIHdpdGggY2VudGVyZWQgcGl2b3RzICYgZ3JvdW5kZWQgc2hhZG93c1xuICAgIHRoaXMuZGljZUFuaW1zLmxlbmd0aCA9IDA7XG4gICAgY29uc3Qgc2hHZW8gPSBuZXcgVEhSRUUuUGxhbmVHZW9tZXRyeSgxLjE4LCAxLjE4KTtcbiAgICBzaEdlby5yb3RhdGVYKC1NYXRoLlBJIC8gMik7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgICAgY29uc3QgcGl2b3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICAgIGNvbnN0IGRNZXNoID0gZGllLmNsb25lKHRydWUpO1xuICAgICAgZE1lc2gucG9zaXRpb24uc2V0KC1kaWVDZW50ZXIueCwgLWRpZUNlbnRlci55LCAtZGllQ2VudGVyLnopO1xuICAgICAgcGl2b3QuYWRkKGRNZXNoKTtcbiAgICAgIHBpdm90LnNjYWxlLnNldFNjYWxhcihkaWVTY2FsZSk7XG5cbiAgICAgIGNvbnN0IHJlc3RYID0gaSA9PT0gMCA/IC0xLjQgOiAxLjQ7XG4gICAgICBjb25zdCByZXN0WiA9IDIuMjU7XG4gICAgICBjb25zdCByZXN0WSA9IEJPQVJEX0NPVVJUWUFSRF9ZICsgaGFsZkhlaWdodDtcbiAgICAgIHBpdm90LnBvc2l0aW9uLnNldChyZXN0WCwgcmVzdFksIHJlc3RaKTtcbiAgICAgIHBpdm90LnF1YXRlcm5pb24uY29weShESUVfRkFDRV9RVUFUU1sxXSk7XG4gICAgICBwaXZvdC52aXNpYmxlID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKHBpdm90KTtcblxuICAgICAgY29uc3Qgc2hhZG93ID0gbmV3IFRIUkVFLk1lc2goc2hHZW8sIHRoaXMuY29udGFjdFNoYWRvd01hdCk7XG4gICAgICBzaGFkb3cucG9zaXRpb24uc2V0KHJlc3RYLCBCT0FSRF9DT1VSVFlBUkRfWSArIDAuMDA4LCByZXN0Wik7XG4gICAgICB0aGlzLnNjZW5lLmFkZChzaGFkb3cpO1xuXG4gICAgICB0aGlzLmRpY2VBbmltcy5wdXNoKHtcbiAgICAgICAgbWVzaDogcGl2b3QsXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgaGFsZkhlaWdodCxcbiAgICAgICAgYWN0aXZlOiBmYWxzZSxcbiAgICAgICAgdDogMSxcbiAgICAgICAgZHVyYXRpb246IDAuODYsXG4gICAgICAgIHZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgYW5nVmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICB0YXJnZXRRdWF0OiBESUVfRkFDRV9RVUFUU1sxXS5jbG9uZSgpLFxuICAgICAgICBzZXR0bGVTdGFydFF1YXQ6IERJRV9GQUNFX1FVQVRTWzFdLmNsb25lKCksXG4gICAgICAgIHNldHRsaW5nOiBmYWxzZSxcbiAgICAgICAgdmFsdWU6IDEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBXYXJtIHVwIHNoYWRlcnMgd2l0aCBhbGwgdGVtcGxhdGVzIHN0YWdlZFxuICAgIGF3YWl0IHdhcm11cFNoYWRlcnMoe1xuICAgICAgcmVuZGVyZXI6IHRoaXMucmVuZGVyZXIsXG4gICAgICBzY2VuZTogdGhpcy5zY2VuZSxcbiAgICAgIGNhbWVyYTogdGhpcy5jYW1lcmEsXG4gICAgICBkZWZlcnJlZE9iamVjdHM6IFtjcm93biwgc25lYWtlciwgY2F0LCBib29tYm94LCB0MSwgdDIsIHQzXSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jUGxheWVycyhwbGF5ZXJzOiBQbGF5ZXJTdGF0ZVtdKTogdm9pZCB7XG4gICAgLy8gQ2xlYXIgcHJldmlvdXMgdG9rZW5zXG4gICAgZm9yIChjb25zdCB0diBvZiB0aGlzLnRva2Vucy52YWx1ZXMoKSkge1xuICAgICAgdGhpcy5zY2VuZS5yZW1vdmUodHYucm9vdCk7XG4gICAgfVxuICAgIHRoaXMudG9rZW5zLmNsZWFyKCk7XG5cbiAgICBwbGF5ZXJzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgdGVtcGxhdGUgPSB0aGlzLmF2YXRhclRlbXBsYXRlcy5nZXQocC5hdmF0YXIpID8/IHRoaXMuYXZhdGFyVGVtcGxhdGVzLmdldCgnY3Jvd24nKTtcbiAgICAgIGlmICghdGVtcGxhdGUpIHJldHVybjtcblxuICAgICAgY29uc3Qgcm9vdCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICAgICAgY29uc3QgbW9kZWwgPSB0ZW1wbGF0ZS5jbG9uZSh0cnVlKTtcbiAgICAgIG1vZGVsLnNjYWxlLnNldFNjYWxhcigxLjA4KTtcblxuICAgICAgLy8gVGludCBBY2NlbnRHbG93IG1hdGVyaWFsIHRvIHBsYXllcidzIGFjY2VudCBjb2xvclxuICAgICAgY29uc3QgYWNjZW50Q29sID0gbmV3IFRIUkVFLkNvbG9yKHAuY29sb3IpO1xuICAgICAgbW9kZWwudHJhdmVyc2UoKGNoaWxkKSA9PiB7XG4gICAgICAgIGlmIChjaGlsZCBpbnN0YW5jZW9mIFRIUkVFLk1lc2ggJiYgY2hpbGQubWF0ZXJpYWwgaW5zdGFuY2VvZiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCkge1xuICAgICAgICAgIGlmIChjaGlsZC5tYXRlcmlhbC5uYW1lID09PSAnQWNjZW50R2xvdycpIHtcbiAgICAgICAgICAgIGNvbnN0IG1hdCA9IGNoaWxkLm1hdGVyaWFsLmNsb25lKCk7XG4gICAgICAgICAgICBtYXQuY29sb3IuY29weShhY2NlbnRDb2wpO1xuICAgICAgICAgICAgbWF0LmVtaXNzaXZlLmNvcHkoYWNjZW50Q29sKTtcbiAgICAgICAgICAgIG1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDAuNTU7XG4gICAgICAgICAgICBjaGlsZC5tYXRlcmlhbCA9IG1hdDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICAvLyBDb250YWN0IHNoYWRvdyBkZWNhbCB1bmRlciB0b2tlbiAobm8gYW5pbWF0ZWQgYm9yZGVyIHJpbmdzIGFyb3VuZCB0b2tlbnMpXG4gICAgICBjb25zdCBzaEdlbyA9IG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDEuMDUsIDEuMDUpO1xuICAgICAgc2hHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgICAgY29uc3Qgc2hhZG93ID0gbmV3IFRIUkVFLk1lc2goc2hHZW8sIHRoaXMuY29udGFjdFNoYWRvd01hdCk7XG4gICAgICBzaGFkb3cucG9zaXRpb24ueSA9IDAuMDE1O1xuICAgICAgcm9vdC5hZGQoc2hhZG93KTtcblxuICAgICAgcm9vdC5hZGQobW9kZWwpO1xuXG4gICAgICBjb25zdCBwb3MgPSB0aGlzLmdldFRva2VuU2xvdFBvcyhwLnRpbGVJbmRleCwgaWR4LCBwbGF5ZXJzLmxlbmd0aCk7XG4gICAgICByb290LnBvc2l0aW9uLmNvcHkocG9zKTtcbiAgICAgIHRoaXMuc2NlbmUuYWRkKHJvb3QpO1xuXG4gICAgICB0aGlzLnRva2Vucy5zZXQocC5pZCwge1xuICAgICAgICBwbGF5ZXJJZDogcC5pZCxcbiAgICAgICAgcm9vdCxcbiAgICAgICAgbW9kZWwsXG4gICAgICAgIHNoYWRvdyxcbiAgICAgICAgY3VycmVudFBvczogcG9zLmNsb25lKCksXG4gICAgICAgIGJhc2VZOiAwLjIyLFxuICAgICAgICBob3BUOiAxLFxuICAgICAgICBob3BBY3RpdmU6IGZhbHNlLFxuICAgICAgICBob3BTdGFydDogcG9zLmNsb25lKCksXG4gICAgICAgIGhvcEVuZDogcG9zLmNsb25lKCksXG4gICAgICAgIGlkbGVQaGFzZTogaWR4ICogMS40LFxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGdldFRva2VuU2xvdFBvcyh0aWxlSW5kZXg6IG51bWJlciwgcGxheWVySWR4OiBudW1iZXIsIHRvdGFsUGxheWVyczogbnVtYmVyKTogVEhSRUUuVmVjdG9yMyB7XG4gICAgY29uc3QgdFBvcyA9IGdldFRpbGVXb3JsZFBvcyh0aWxlSW5kZXgpO1xuICAgIC8vIE9mZnNldCB0b2tlbnMgc2xpZ2h0bHkgdG93YXJkIHRoZSBvdXRlciBlZGdlIG9mIHByb3BlcnR5IHRpbGVzIHNvIHRoZXkgbmV2ZXIgY2xpcCBidWlsZGluZ3NcbiAgICBjb25zdCBvdXRlclggPSB0UG9zLnNpZGUgPT09ICdsZWZ0JyA/IC0wLjMyIDogdFBvcy5zaWRlID09PSAncmlnaHQnID8gMC4zMiA6IDA7XG4gICAgY29uc3Qgb3V0ZXJaID0gdFBvcy5zaWRlID09PSAndG9wJyA/IC0wLjMyIDogdFBvcy5zaWRlID09PSAnYm90dG9tJyA/IDAuMzIgOiAwO1xuICAgIGNvbnN0IGFuZ2xlID0gKHBsYXllcklkeCAvIE1hdGgubWF4KHRvdGFsUGxheWVycywgMSkpICogTWF0aC5QSSAqIDIgKyBNYXRoLlBJIC8gNDtcbiAgICBjb25zdCBzcHJlYWQgPSB0b3RhbFBsYXllcnMgPiAxID8gMC40NSA6IDA7XG4gICAgcmV0dXJuIG5ldyBUSFJFRS5WZWN0b3IzKFxuICAgICAgdFBvcy54ICsgb3V0ZXJYICsgTWF0aC5jb3MoYW5nbGUpICogc3ByZWFkLFxuICAgICAgMC4yMixcbiAgICAgIHRQb3MueiArIG91dGVyWiArIE1hdGguc2luKGFuZ2xlKSAqIHNwcmVhZCxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGhvcFRva2VuVG9UaWxlKFxuICAgIHBsYXllcklkOiBzdHJpbmcsXG4gICAgdGFyZ2V0VGlsZUluZGV4OiBudW1iZXIsXG4gICAgcGxheWVySWR4OiBudW1iZXIsXG4gICAgdG90YWxQbGF5ZXJzOiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHR2ID0gdGhpcy50b2tlbnMuZ2V0KHBsYXllcklkKTtcbiAgICBpZiAoIXR2KSByZXR1cm47XG4gICAgdHYuaG9wU3RhcnQuY29weSh0di5yb290LnBvc2l0aW9uKTtcbiAgICB0di5ob3BFbmQuY29weSh0aGlzLmdldFRva2VuU2xvdFBvcyh0YXJnZXRUaWxlSW5kZXgsIHBsYXllcklkeCwgdG90YWxQbGF5ZXJzKSk7XG4gICAgdHYuaG9wVCA9IDA7XG4gICAgdHYuaG9wQWN0aXZlID0gdHJ1ZTtcblxuICAgIC8vIEZhY2UgZGlyZWN0aW9uIG9mIHRyYXZlbFxuICAgIGNvbnN0IGR4ID0gdHYuaG9wRW5kLnggLSB0di5ob3BTdGFydC54O1xuICAgIGNvbnN0IGR6ID0gdHYuaG9wRW5kLnogLSB0di5ob3BTdGFydC56O1xuICAgIGlmIChkeCAqIGR4ICsgZHogKiBkeiA+IDAuMDEpIHtcbiAgICAgIHR2Lm1vZGVsLnJvdGF0aW9uLnkgPSBNYXRoLmF0YW4yKGR4LCBkeik7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFRva2VuVmlzaWJpbGl0eShwbGF5ZXJJZDogc3RyaW5nLCB2aXNpYmxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgdHYgPSB0aGlzLnRva2Vucy5nZXQocGxheWVySWQpO1xuICAgIGlmICh0dikgdHYucm9vdC52aXNpYmxlID0gdmlzaWJsZTtcbiAgfVxuXG4gIHB1YmxpYyByb2xsRGljZVZpc3VhbChkMTogbnVtYmVyLCBkMjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdmFscyA9IFtkMSwgZDJdO1xuICAgIHRoaXMuZGljZUFuaW1zLmZvckVhY2goKGFuaW0sIGkpID0+IHtcbiAgICAgIGFuaW0uYWN0aXZlID0gdHJ1ZTtcbiAgICAgIGFuaW0udCA9IDA7XG4gICAgICBhbmltLmR1cmF0aW9uID0gMC44NjtcbiAgICAgIGFuaW0udmFsdWUgPSB2YWxzW2ldO1xuICAgICAgYW5pbS5zZXR0bGluZyA9IGZhbHNlO1xuXG4gICAgICAvLyBMYXVuY2ggZnJvbSBzbGlnaHRseSBvdXRzaWRlICYgYWJvdmUgdGhlIGZyb250IGNvdXJ0eWFyZCB3aXRoIHJlYWxpc3RpYyBhcmMgJiB0dW1ibGVcbiAgICAgIGNvbnN0IHNpZ24gPSBpID09PSAwID8gLTEgOiAxO1xuICAgICAgY29uc3Qgc3RhcnRYID0gc2lnbiAqICgyLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNDUpO1xuICAgICAgY29uc3Qgc3RhcnRZID0gQk9BUkRfQ09VUlRZQVJEX1kgKyBhbmltLmhhbGZIZWlnaHQgKyAyLjE1ICsgaSAqIDAuMzI7XG4gICAgICBjb25zdCBzdGFydFogPSAzLjA1ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMC4zO1xuICAgICAgYW5pbS5tZXNoLnBvc2l0aW9uLnNldChzdGFydFgsIHN0YXJ0WSwgc3RhcnRaKTtcblxuICAgICAgYW5pbS52ZWwuc2V0KFxuICAgICAgICAtc2lnbiAqICgxLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuNTUpLFxuICAgICAgICAxLjggKyBNYXRoLnJhbmRvbSgpICogMC42NSxcbiAgICAgICAgLSgxLjE1ICsgTWF0aC5yYW5kb20oKSAqIDAuNSksXG4gICAgICApO1xuICAgICAgYW5pbS5hbmdWZWwuc2V0KFxuICAgICAgICAoOS41ICsgTWF0aC5yYW5kb20oKSAqIDUuMCkgKiAoTWF0aC5yYW5kb20oKSA8IDAuNSA/IDEgOiAtMSksXG4gICAgICAgICg2LjAgKyBNYXRoLnJhbmRvbSgpICogNC41KSAqIHNpZ24sXG4gICAgICAgICg5LjAgKyBNYXRoLnJhbmRvbSgpICogNS4wKSAqIChNYXRoLnJhbmRvbSgpIDwgMC41ID8gMSA6IC0xKSxcbiAgICAgICk7XG5cbiAgICAgIC8vIFJhbmRvbWl6ZSBpbml0aWFsIHR1bWJsZSBvcmllbnRhdGlvblxuICAgICAgYW5pbS5tZXNoLnF1YXRlcm5pb24uc2V0RnJvbUV1bGVyKFxuICAgICAgICBuZXcgVEhSRUUuRXVsZXIoTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLCBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsIE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMiksXG4gICAgICApO1xuXG4gICAgICAvLyBUYXJnZXQgcXVhdGVybmlvbjogZXhhY3QgZmFjZSBvbiB0b3AgKyBzbGlnaHQgbmF0dXJhbCByYW5kb20geWF3IGFyb3VuZCB3b3JsZCBZXG4gICAgICBjb25zdCBmYWNlUSA9IERJRV9GQUNFX1FVQVRTW3ZhbHNbaV1dID8/IERJRV9GQUNFX1FVQVRTWzFdO1xuICAgICAgY29uc3QgeWF3USA9IG5ldyBUSFJFRS5RdWF0ZXJuaW9uKCkuc2V0RnJvbUF4aXNBbmdsZShcbiAgICAgICAgbmV3IFRIUkVFLlZlY3RvcjMoMCwgMSwgMCksXG4gICAgICAgIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuNjUsXG4gICAgICApO1xuICAgICAgYW5pbS50YXJnZXRRdWF0LmNvcHkoeWF3USkubXVsdGlwbHkoZmFjZVEpO1xuICAgICAgYW5pbS5zZXR0bGVTdGFydFF1YXQuY29weShhbmltLm1lc2gucXVhdGVybmlvbik7XG5cbiAgICAgIGFuaW0uc2hhZG93LnBvc2l0aW9uLnNldChzdGFydFgsIEJPQVJEX0NPVVJUWUFSRF9ZICsgMC4wMDgsIHN0YXJ0Wik7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3luY1Byb3BlcnRpZXMoXG4gICAgcHJvcGVydGllczogTWFwPG51bWJlciwgUHJvcGVydHlTdGF0ZT4sXG4gICAgcGxheWVyczogUGxheWVyU3RhdGVbXSxcbiAgICBibG9ja2FkZWREaXN0cmljdD86IERpc3RyaWN0SWQsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHBsYXllck1hcCA9IG5ldyBNYXAocGxheWVycy5tYXAoKHApID0+IFtwLmlkLCBwXSkpO1xuXG4gICAgZm9yIChjb25zdCBbdGlsZUlkeCwgc2xvdF0gb2YgdGhpcy5idWlsZGluZ1Nsb3RzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3QgcHJvcCA9IHByb3BlcnRpZXMuZ2V0KHRpbGVJZHgpO1xuICAgICAgY29uc3QgdGlsZURlZiA9IEJPQVJEX1RJTEVTW3RpbGVJZHhdO1xuICAgICAgY29uc3Qgb3duZXIgPSBwcm9wPy5vd25lcklkID8gcGxheWVyTWFwLmdldChwcm9wLm93bmVySWQpIDogbnVsbDtcblxuICAgICAgLy8gT3duZXIgbmVvbiBzdHJpcFxuICAgICAgaWYgKG93bmVyKSB7XG4gICAgICAgIHNsb3Qub3duZXJNYXJrZXIudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIGNvbnN0IG0gPSBzbG90Lm93bmVyTWFya2VyLm1hdGVyaWFsIGFzIFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICAgICAgICBtLmNvbG9yLnNldChvd25lci5jb2xvcik7XG4gICAgICAgIG0uZW1pc3NpdmUuc2V0KG93bmVyLmNvbG9yKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNsb3Qub3duZXJNYXJrZXIudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgfVxuXG4gICAgICAvLyBCbG9ja2FkZSByaW5nXG4gICAgICBzbG90LmJsb2NrYWRlUmluZy52aXNpYmxlID0gQm9vbGVhbihibG9ja2FkZWREaXN0cmljdCAmJiB0aWxlRGVmLmRpc3RyaWN0ID09PSBibG9ja2FkZWREaXN0cmljdCk7XG5cbiAgICAgIGNvbnN0IHRhcmdldFRpZXIgPSBwcm9wPy50aWVyID8/IDA7XG4gICAgICBpZiAoc2xvdC5jdXJyZW50VGllciAhPT0gdGFyZ2V0VGllcikge1xuICAgICAgICBpZiAoc2xvdC5tZXNoKSB7XG4gICAgICAgICAgc2xvdC5hbmNob3IucmVtb3ZlKHNsb3QubWVzaCk7XG4gICAgICAgICAgc2xvdC5tZXNoID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBzbG90LmN1cnJlbnRUaWVyID0gdGFyZ2V0VGllcjtcbiAgICAgICAgaWYgKHRhcmdldFRpZXIgPiAwKSB7XG4gICAgICAgICAgY29uc3QgdHBsID0gdGhpcy5idWlsZGluZ1RlbXBsYXRlcy5nZXQodGFyZ2V0VGllciBhcyAxIHwgMiB8IDMpO1xuICAgICAgICAgIGlmICh0cGwpIHtcbiAgICAgICAgICAgIGNvbnN0IGJNZXNoID0gdHBsLmNsb25lKHRydWUpO1xuICAgICAgICAgICAgY29uc3Qgc2NhbGUgPSB0YXJnZXRUaWVyID09PSAxID8gMC45MiA6IHRhcmdldFRpZXIgPT09IDIgPyAwLjk0IDogMC45MjtcbiAgICAgICAgICAgIGJNZXNoLnNjYWxlLnNldFNjYWxhcihzY2FsZSk7XG5cbiAgICAgICAgICAgIC8vIFRpbnQgRGlzdHJpY3RBY2NlbnQgdG8gbWF0Y2ggdGhlIGRpc3RyaWN0J3Mgc2lnbmF0dXJlIGNvbG9yXG4gICAgICAgICAgICBjb25zdCBkaXN0Q29sb3IgPSB0aWxlRGVmLmRpc3RyaWN0ID8gRElTVFJJQ1RTW3RpbGVEZWYuZGlzdHJpY3RdLmNvbG9yIDogdGlsZURlZi5jb2xvcjtcbiAgICAgICAgICAgIGNvbnN0IGRDb2wgPSBuZXcgVEhSRUUuQ29sb3IoZGlzdENvbG9yKTtcbiAgICAgICAgICAgIGJNZXNoLnRyYXZlcnNlKChjaGlsZCkgPT4ge1xuICAgICAgICAgICAgICBpZiAoY2hpbGQgaW5zdGFuY2VvZiBUSFJFRS5NZXNoICYmIGNoaWxkLm1hdGVyaWFsIGluc3RhbmNlb2YgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwpIHtcbiAgICAgICAgICAgICAgICBpZiAoY2hpbGQubWF0ZXJpYWwubmFtZSA9PT0gJ0Rpc3RyaWN0QWNjZW50Jykge1xuICAgICAgICAgICAgICAgICAgY29uc3QgbWF0ID0gY2hpbGQubWF0ZXJpYWwuY2xvbmUoKTtcbiAgICAgICAgICAgICAgICAgIG1hdC5jb2xvci5jb3B5KGRDb2wpO1xuICAgICAgICAgICAgICAgICAgaWYgKHRhcmdldFRpZXIgPT09IDMpIHtcbiAgICAgICAgICAgICAgICAgICAgbWF0LmVtaXNzaXZlLmNvcHkoZENvbCk7XG4gICAgICAgICAgICAgICAgICAgIG1hdC5lbWlzc2l2ZUludGVuc2l0eSA9IDAuNjtcbiAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgIGNoaWxkLm1hdGVyaWFsID0gbWF0O1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHNsb3QuYW5jaG9yLmFkZChiTWVzaCk7XG4gICAgICAgICAgICBzbG90Lm1lc2ggPSBiTWVzaDtcbiAgICAgICAgICAgIHNsb3QucG9wVGltZXIgPSAwLjAwMTsgLy8gdHJpZ2dlcnMganVpY3kgcG9wLWluIGFuaW1hdGlvblxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRIaWdobGlnaHRUaWxlKHRpbGVJbmRleDogbnVtYmVyIHwgbnVsbCwgY29sb3IgPSAnI0MxRkMzMicpOiB2b2lkIHtcbiAgICBpZiAodGlsZUluZGV4ID09PSBudWxsKSB7XG4gICAgICB0aGlzLnRpbGVIaWdobGlnaHRNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgcG9zID0gZ2V0VGlsZVdvcmxkUG9zKHRpbGVJbmRleCk7XG4gICAgY29uc3QgaXNDb3JuZXIgPSB0aWxlSW5kZXggJSA2ID09PSAwO1xuICAgIHRoaXMudGlsZUhpZ2hsaWdodE1lc2gucG9zaXRpb24uc2V0KHBvcy54LCBpc0Nvcm5lciA/IDAuMjggOiAwLjI0LCBwb3Mueik7XG4gICAgKHRoaXMudGlsZUhpZ2hsaWdodE1lc2gubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLmNvbG9yLnNldChjb2xvcik7XG4gICAgdGhpcy50aWxlSGlnaGxpZ2h0TWVzaC52aXNpYmxlID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRDYW1lcmFNb2RlKG1vZGU6ICd0aXRsZScgfCAnb3ZlcnZpZXcnIHwgJ2ZvbGxvdycsIHBsYXllcklkPzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5jYW1Nb2RlID0gbW9kZTtcbiAgICB0aGlzLmZvY3VzVGlsZUluZGV4ID0gbnVsbDtcbiAgICBpZiAocGxheWVySWQpIHRoaXMuZm9sbG93UGxheWVySWQgPSBwbGF5ZXJJZDtcbiAgICBpZiAobW9kZSAhPT0gJ292ZXJ2aWV3Jykge1xuICAgICAgdGhpcy5kcmFnWWF3T2Zmc2V0ICo9IDAuMjtcbiAgICAgIHRoaXMuZHJhZ1BpdGNoT2Zmc2V0ICo9IDAuMjtcbiAgICB9XG4gICAgdGhpcy50aWxlSGlnaGxpZ2h0TWVzaC52aXNpYmxlID0gZmFsc2U7XG4gIH1cblxuICBwdWJsaWMgZm9jdXNUaWxlKHRpbGVJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRpbGVJbmRleCA8IDAgfHwgdGlsZUluZGV4ID49IEJPQVJEX1RJTEVTLmxlbmd0aCkgcmV0dXJuO1xuICAgIHRoaXMuY2FtTW9kZSA9ICdmb2N1c190aWxlJztcbiAgICB0aGlzLmZvY3VzVGlsZUluZGV4ID0gdGlsZUluZGV4O1xuICAgIHRoaXMuc2V0SGlnaGxpZ2h0VGlsZSh0aWxlSW5kZXgsICcjQzFGQzMyJyk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dChjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50KTogdm9pZCB7XG4gICAgbGV0IGRvd25YID0gMDtcbiAgICBsZXQgZG93blkgPSAwO1xuXG4gICAgY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIHRoaXMuaXNEcmFnZ2luZyA9IHRydWU7XG4gICAgICB0aGlzLmxhc3RQb2ludGVyWCA9IGUuY2xpZW50WDtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJZID0gZS5jbGllbnRZO1xuICAgICAgZG93blggPSBlLmNsaWVudFg7XG4gICAgICBkb3duWSA9IGUuY2xpZW50WTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIChlKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNEcmFnZ2luZykgcmV0dXJuO1xuICAgICAgaWYgKHRoaXMuY2FtTW9kZSA9PT0gJ2ZvY3VzX3RpbGUnKSB7XG4gICAgICAgIGNvbnN0IG1vdmVEaXN0ID0gTWF0aC5oeXBvdChlLmNsaWVudFggLSBkb3duWCwgZS5jbGllbnRZIC0gZG93blkpO1xuICAgICAgICBpZiAobW92ZURpc3QgPiAxMCkge1xuICAgICAgICAgIHRoaXMuc2V0Q2FtZXJhTW9kZSgnb3ZlcnZpZXcnKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5jYW1Nb2RlICE9PSAnb3ZlcnZpZXcnKSByZXR1cm47XG4gICAgICBjb25zdCBkeCA9IGUuY2xpZW50WCAtIHRoaXMubGFzdFBvaW50ZXJYO1xuICAgICAgY29uc3QgZHkgPSBlLmNsaWVudFkgLSB0aGlzLmxhc3RQb2ludGVyWTtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJYID0gZS5jbGllbnRYO1xuICAgICAgdGhpcy5sYXN0UG9pbnRlclkgPSBlLmNsaWVudFk7XG4gICAgICB0aGlzLmRyYWdZYXdPZmZzZXQgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAodGhpcy5kcmFnWWF3T2Zmc2V0IC0gZHggKiAwLjAwNCwgLTAuNTUsIDAuNTUpO1xuICAgICAgdGhpcy5kcmFnUGl0Y2hPZmZzZXQgPSBUSFJFRS5NYXRoVXRpbHMuY2xhbXAodGhpcy5kcmFnUGl0Y2hPZmZzZXQgKyBkeSAqIDAuMDAzLCAtMC4xOCwgMC4yNCk7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgKGUpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nKSByZXR1cm47XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGUuY2xpZW50WCAtIGRvd25YLCBlLmNsaWVudFkgLSBkb3duWSk7XG4gICAgICBpZiAoZGlzdCA8IDggJiYgdGhpcy5vblRpbGVDbGljayAmJiB0aGlzLmNhbU1vZGUgIT09ICd0aXRsZScpIHtcbiAgICAgICAgY29uc3QgcmVjdCA9IGNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgICAgdGhpcy5wb2ludGVyTmRjLnggPSAoKGUuY2xpZW50WCAtIHJlY3QubGVmdCkgLyByZWN0LndpZHRoKSAqIDIgLSAxO1xuICAgICAgICB0aGlzLnBvaW50ZXJOZGMueSA9IC0oKGUuY2xpZW50WSAtIHJlY3QudG9wKSAvIHJlY3QuaGVpZ2h0KSAqIDIgKyAxO1xuICAgICAgICB0aGlzLnJheWNhc3Rlci5zZXRGcm9tQ2FtZXJhKHRoaXMucG9pbnRlck5kYywgdGhpcy5jYW1lcmEpO1xuICAgICAgICBjb25zdCBoaXRzID0gdGhpcy5yYXljYXN0ZXIuaW50ZXJzZWN0T2JqZWN0cyh0aGlzLnRpbGVQaWNrTWVzaGVzLCBmYWxzZSk7XG4gICAgICAgIGlmIChoaXRzLmxlbmd0aCA+IDAgJiYgdHlwZW9mIGhpdHNbMF0ub2JqZWN0LnVzZXJEYXRhLnRpbGVJbmRleCA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICB0aGlzLm9uVGlsZUNsaWNrKGhpdHNbMF0ub2JqZWN0LnVzZXJEYXRhLnRpbGVJbmRleCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBoYW5kbGVSZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KHdpbmRvdy5pbm5lcldpZHRoLCAxKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgod2luZG93LmlubmVySGVpZ2h0LCAxKTtcbiAgICB0aGlzLmNhbWVyYS5hc3BlY3QgPSB3IC8gaDtcbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTbG93TW92ZW1lbnRzKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNsb3dNb3ZlbWVudHMgPSBlbmFibGVkO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIGNlbnRlcnBpZWNlIHJvdGF0aW9uXG4gICAgaWYgKHRoaXMuY2VudGVycGllY2VNZXNoKSB7XG4gICAgICBjb25zdCBjcnlzdGFsID0gdGhpcy5jZW50ZXJwaWVjZU1lc2guZ2V0T2JqZWN0QnlOYW1lKCdDZW50ZXJDcnlzdGFsJyk7XG4gICAgICBpZiAoY3J5c3RhbCkge1xuICAgICAgICBjcnlzdGFsLnJvdGF0aW9uLnkgKz0gZHQgKiAwLjY1O1xuICAgICAgICBjcnlzdGFsLnBvc2l0aW9uLnkgPSAwLjg1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi4xKSAqIDAuMDg7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5jZW50ZXJPcmJpdFJpbmcpIHtcbiAgICAgICAgdGhpcy5jZW50ZXJPcmJpdFJpbmcucm90YXRpb24ueSAtPSBkdCAqIDAuOTtcbiAgICAgICAgdGhpcy5jZW50ZXJPcmJpdFJpbmcucm90YXRpb24ueCA9IDAuNDUgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjQpICogMC4xMjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHZW50bGUgZmxvYXRpbmcgaG92ZXIgb24gbGVmdCAmIHJpZ2h0IDNEIFdpbGRjYXJkIGRpc3BsYXlzXG4gICAgZm9yIChjb25zdCBzbG90IG9mIHRoaXMud2lsZGNhcmREaXNwbGF5cykge1xuICAgICAgc2xvdC5mbG9hdGluZ0NhcmQucG9zaXRpb24ueSA9IHNsb3QuYmFzZVkgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjIgKyBzbG90LnBoYXNlKSAqIDAuMDc7XG4gICAgICBzbG90LmZsb2F0aW5nQ2FyZC5yb3RhdGlvbi56ID0gc2xvdC5iYXNlUm90WiArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuNiArIHNsb3QucGhhc2UpICogMC4wNDtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgdG9rZW4gaG9wcyBhbmQgc3VidGxlIGlkbGUgYm9iXG4gICAgY29uc3QgaG9wRHVyYXRpb24gPSB0aGlzLnNsb3dNb3ZlbWVudHMgPyAwLjUyIDogMC4yNDtcbiAgICBmb3IgKGNvbnN0IHR2IG9mIHRoaXMudG9rZW5zLnZhbHVlcygpKSB7XG4gICAgICBpZiAodHYuaG9wQWN0aXZlKSB7XG4gICAgICAgIHR2LmhvcFQgPSBNYXRoLm1pbigxLCB0di5ob3BUICsgZHQgLyBob3BEdXJhdGlvbik7XG4gICAgICAgIGNvbnN0IHQgPSB0di5ob3BUO1xuICAgICAgICBjb25zdCBzbW9vdGggPSB0ICogdCAqICgzIC0gMiAqIHQpO1xuICAgICAgICB0di5yb290LnBvc2l0aW9uLmxlcnBWZWN0b3JzKHR2LmhvcFN0YXJ0LCB0di5ob3BFbmQsIHNtb290aCk7XG4gICAgICAgIGNvbnN0IGFyY1kgPSBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiAxLjE1O1xuICAgICAgICB0di5tb2RlbC5wb3NpdGlvbi55ID0gYXJjWTtcbiAgICAgICAgLy8gU3F1YXNoICYgc3RyZXRjaCBqdWljZVxuICAgICAgICBjb25zdCBzdHJldGNoID0gMSArIE1hdGguc2luKHQgKiBNYXRoLlBJKSAqIDAuMTg7XG4gICAgICAgIGNvbnN0IHNxdWFzaCA9IDEgLyBNYXRoLnNxcnQoc3RyZXRjaCk7XG4gICAgICAgIHR2Lm1vZGVsLnNjYWxlLnNldCgxLjA4ICogc3F1YXNoLCAxLjA4ICogc3RyZXRjaCwgMS4wOCAqIHNxdWFzaCk7XG4gICAgICAgIC8vIENvbnRhY3Qgc2hhZG93IHNocmlua3MgYXMgdG9rZW4gcmlzZXNcbiAgICAgICAgY29uc3Qgc2hTY2FsZSA9IE1hdGgubWF4KDAuNDUsIDEgLSBhcmNZICogMC4zNSk7XG4gICAgICAgIHR2LnNoYWRvdy5zY2FsZS5zZXRTY2FsYXIoc2hTY2FsZSk7XG5cbiAgICAgICAgaWYgKHR2LmhvcFQgPj0gMSkge1xuICAgICAgICAgIHR2LmhvcEFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgIHR2Lm1vZGVsLnBvc2l0aW9uLnkgPSAwO1xuICAgICAgICAgIHR2Lm1vZGVsLnNjYWxlLnNldFNjYWxhcigxLjA4KTtcbiAgICAgICAgICB0di5zaGFkb3cuc2NhbGUuc2V0U2NhbGFyKDEpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBTdWJ0bGUgYWxpdmUgYnJlYXRoaW5nIGJvYlxuICAgICAgICB0di5tb2RlbC5wb3NpdGlvbi55ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi40ICsgdHYuaWRsZVBoYXNlKSAqIDAuMDM1O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBidWlsZGluZyBwb3AtaW4gYW5pbWF0aW9ucyAmIGJsb2NrYWRlIHB1bHNlXG4gICAgZm9yIChjb25zdCBzbG90IG9mIHRoaXMuYnVpbGRpbmdTbG90cy52YWx1ZXMoKSkge1xuICAgICAgaWYgKHNsb3QucG9wVGltZXIgPiAwICYmIHNsb3QubWVzaCkge1xuICAgICAgICBzbG90LnBvcFRpbWVyICs9IGR0ICogMy40O1xuICAgICAgICBpZiAoc2xvdC5wb3BUaW1lciA+PSAxKSB7XG4gICAgICAgICAgc2xvdC5wb3BUaW1lciA9IDA7XG4gICAgICAgICAgc2xvdC5tZXNoLnNjYWxlLnNldFNjYWxhcigwLjkyKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAvLyBPdmVyc2hvb3QgZWxhc3RpYyBwb3BcbiAgICAgICAgICBjb25zdCBwID0gc2xvdC5wb3BUaW1lcjtcbiAgICAgICAgICBjb25zdCBlbGFzdGljID0gcCA8IDAuNyA/IChwIC8gMC43KSAqIDEuMTIgOiAxLjEyIC0gKChwIC0gMC43KSAvIDAuMykgKiAwLjI7XG4gICAgICAgICAgc2xvdC5tZXNoLnNjYWxlLnNldCgwLjkyICogZWxhc3RpYywgMC45MiAqIGVsYXN0aWMsIDAuOTIgKiBlbGFzdGljKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKHNsb3QuYmxvY2thZGVSaW5nLnZpc2libGUpIHtcbiAgICAgICAgY29uc3QgcHVsc2UgPSAwLjU1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNikgKiAwLjM1O1xuICAgICAgICAoc2xvdC5ibG9ja2FkZVJpbmcubWF0ZXJpYWwgYXMgVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWwpLm9wYWNpdHkgPSBwdWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgcmVhbGlzdGljIDNEIGRpY2Ugcm9sbCBwaHlzaWNzICh6ZXJvIGJvYXJkIGNsaXBwaW5nIGF0IGFueSBvcmllbnRhdGlvbilcbiAgICBsZXQgYW55RGljZUFjdGl2ZSA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgYW5pbSBvZiB0aGlzLmRpY2VBbmltcykge1xuICAgICAgaWYgKCFhbmltLmFjdGl2ZSkgY29udGludWU7XG4gICAgICBhbnlEaWNlQWN0aXZlID0gdHJ1ZTtcbiAgICAgIGFuaW0udCA9IE1hdGgubWluKDEsIGFuaW0udCArIGR0IC8gYW5pbS5kdXJhdGlvbik7XG4gICAgICBjb25zdCB0ID0gYW5pbS50O1xuXG4gICAgICAvLyBBcHBseSBncmF2aXR5IGFuZCBpbnRlZ3JhdGUgdmVsb2NpdHlcbiAgICAgIGFuaW0udmVsLnkgLT0gMjguMCAqIGR0O1xuICAgICAgYW5pbS5tZXNoLnBvc2l0aW9uLmFkZFNjYWxlZFZlY3RvcihhbmltLnZlbCwgZHQpO1xuXG4gICAgICAvLyBLZWVwIGRpY2UgY2xlYW5seSBpbnNpZGUgdGhlIGZyb250IGNvdXJ0eWFyZCB6b25lIChjbGVhciBvZiBjcnlzdGFsICYgdGlsZXMpXG4gICAgICBpZiAoYW5pbS5tZXNoLnBvc2l0aW9uLnggPCAtMy40KSB7XG4gICAgICAgIGFuaW0ubWVzaC5wb3NpdGlvbi54ID0gLTMuNDtcbiAgICAgICAgYW5pbS52ZWwueCA9IE1hdGguYWJzKGFuaW0udmVsLngpICogMC41NTtcbiAgICAgIH0gZWxzZSBpZiAoYW5pbS5tZXNoLnBvc2l0aW9uLnggPiAzLjQpIHtcbiAgICAgICAgYW5pbS5tZXNoLnBvc2l0aW9uLnggPSAzLjQ7XG4gICAgICAgIGFuaW0udmVsLnggPSAtTWF0aC5hYnMoYW5pbS52ZWwueCkgKiAwLjU1O1xuICAgICAgfVxuICAgICAgaWYgKGFuaW0ubWVzaC5wb3NpdGlvbi56IDwgMS41NSkge1xuICAgICAgICBhbmltLm1lc2gucG9zaXRpb24ueiA9IDEuNTU7XG4gICAgICAgIGFuaW0udmVsLnogPSBNYXRoLmFicyhhbmltLnZlbC56KSAqIDAuNTU7XG4gICAgICB9IGVsc2UgaWYgKGFuaW0ubWVzaC5wb3NpdGlvbi56ID4gMy40NSkge1xuICAgICAgICBhbmltLm1lc2gucG9zaXRpb24ueiA9IDMuNDU7XG4gICAgICAgIGFuaW0udmVsLnogPSAtTWF0aC5hYnMoYW5pbS52ZWwueikgKiAwLjU1O1xuICAgICAgfVxuXG4gICAgICAvLyBTcGluIGZyZWVseSB3aGlsZSBhaXJib3JuZSwgdGhlbiBzbW9vdGhseSBzbGVycCBpbnRvIGV4YWN0IHRhcmdldCBmYWNlXG4gICAgICBpZiAodCA8IDAuNjgpIHtcbiAgICAgICAgY29uc3Qgc3BlZWQgPSBhbmltLmFuZ1ZlbC5sZW5ndGgoKTtcbiAgICAgICAgaWYgKHNwZWVkID4gMC4wMDEpIHtcbiAgICAgICAgICB0aGlzLnRtcEF4aXMuY29weShhbmltLmFuZ1ZlbCkuZGl2aWRlU2NhbGFyKHNwZWVkKTtcbiAgICAgICAgICB0aGlzLnRtcFF1YXQuc2V0RnJvbUF4aXNBbmdsZSh0aGlzLnRtcEF4aXMsIHNwZWVkICogZHQpO1xuICAgICAgICAgIGFuaW0ubWVzaC5xdWF0ZXJuaW9uLnByZW11bHRpcGx5KHRoaXMudG1wUXVhdCkubm9ybWFsaXplKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGlmICghYW5pbS5zZXR0bGluZykge1xuICAgICAgICAgIGFuaW0uc2V0dGxpbmcgPSB0cnVlO1xuICAgICAgICAgIGFuaW0uc2V0dGxlU3RhcnRRdWF0LmNvcHkoYW5pbS5tZXNoLnF1YXRlcm5pb24pO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHNldHRsZVUgPSBNYXRoLm1pbigxLCAodCAtIDAuNjgpIC8gMC4zMik7XG4gICAgICAgIGNvbnN0IGVhc2VkID0gMSAtIE1hdGgucG93KDEgLSBzZXR0bGVVLCAzKTtcbiAgICAgICAgYW5pbS5tZXNoLnF1YXRlcm5pb24uc2xlcnBRdWF0ZXJuaW9ucyhhbmltLnNldHRsZVN0YXJ0UXVhdCwgYW5pbS50YXJnZXRRdWF0LCBlYXNlZCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEV4YWN0IHJvdGF0aW9uLWF3YXJlIGxvd2VzdCB2ZXJ0ZXggb2Zmc2V0IHNvIGNvcm5lcnMgbmV2ZXIgZGlwIGJlbG93IHRoZSBjb3VydHlhcmQgc3VyZmFjZVxuICAgICAgdGhpcy50bXBNYXQ0Lm1ha2VSb3RhdGlvbkZyb21RdWF0ZXJuaW9uKGFuaW0ubWVzaC5xdWF0ZXJuaW9uKTtcbiAgICAgIGNvbnN0IGUgPSB0aGlzLnRtcE1hdDQuZWxlbWVudHM7XG4gICAgICBjb25zdCBtaW5FeHRlbnRZID0gKE1hdGguYWJzKGVbMV0pICsgTWF0aC5hYnMoZVs1XSkgKyBNYXRoLmFicyhlWzldKSkgKiBhbmltLmhhbGZIZWlnaHQ7XG4gICAgICBjb25zdCBmbG9vclkgPSBCT0FSRF9DT1VSVFlBUkRfWSArIG1pbkV4dGVudFk7XG5cbiAgICAgIGlmIChhbmltLm1lc2gucG9zaXRpb24ueSA8PSBmbG9vclkpIHtcbiAgICAgICAgYW5pbS5tZXNoLnBvc2l0aW9uLnkgPSBmbG9vclk7XG4gICAgICAgIGlmIChhbmltLnZlbC55IDwgLTAuNTUgJiYgdCA8IDAuODUpIHtcbiAgICAgICAgICBhbmltLnZlbC55ID0gLWFuaW0udmVsLnkgKiAwLjQ0O1xuICAgICAgICAgIGFuaW0udmVsLnggKj0gMC42MjtcbiAgICAgICAgICBhbmltLnZlbC56ICo9IDAuNjI7XG4gICAgICAgICAgYW5pbS5hbmdWZWwubXVsdGlwbHlTY2FsYXIoMC41OCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYW5pbS52ZWwueSA9IDA7XG4gICAgICAgICAgYW5pbS52ZWwueCAqPSBNYXRoLmV4cCgtZHQgKiA5KTtcbiAgICAgICAgICBhbmltLnZlbC56ICo9IE1hdGguZXhwKC1kdCAqIDkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFVwZGF0ZSBncm91bmRlZCBjb250YWN0IHNoYWRvd1xuICAgICAgY29uc3QgaGVpZ2h0QWJvdmVGbG9vciA9IE1hdGgubWF4KDAsIGFuaW0ubWVzaC5wb3NpdGlvbi55IC0gZmxvb3JZKTtcbiAgICAgIGNvbnN0IHNoU2NhbGUgPSBNYXRoLm1heCgwLjQ1LCAxLjAgLSBoZWlnaHRBYm92ZUZsb29yICogMC4yMik7XG4gICAgICBhbmltLnNoYWRvdy5wb3NpdGlvbi5zZXQoYW5pbS5tZXNoLnBvc2l0aW9uLngsIEJPQVJEX0NPVVJUWUFSRF9ZICsgMC4wMDgsIGFuaW0ubWVzaC5wb3NpdGlvbi56KTtcbiAgICAgIGFuaW0uc2hhZG93LnNjYWxlLnNldFNjYWxhcihzaFNjYWxlKTtcblxuICAgICAgaWYgKHQgPj0gMSkge1xuICAgICAgICBhbmltLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICBhbmltLm1lc2gucXVhdGVybmlvbi5jb3B5KGFuaW0udGFyZ2V0UXVhdCk7XG4gICAgICAgIGFuaW0ubWVzaC5wb3NpdGlvbi55ID0gQk9BUkRfQ09VUlRZQVJEX1kgKyBhbmltLmhhbGZIZWlnaHQ7XG4gICAgICAgIGFuaW0uc2hhZG93LnBvc2l0aW9uLnNldChhbmltLm1lc2gucG9zaXRpb24ueCwgQk9BUkRfQ09VUlRZQVJEX1kgKyAwLjAwOCwgYW5pbS5tZXNoLnBvc2l0aW9uLnopO1xuICAgICAgICBhbmltLnNoYWRvdy5zY2FsZS5zZXRTY2FsYXIoMSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gS2VlcCB0aGUgdHdvIGRpY2UgZnJvbSBvdmVybGFwcGluZyBlYWNoIG90aGVyIGR1cmluZyBib3VuY2VzXG4gICAgaWYgKGFueURpY2VBY3RpdmUgJiYgdGhpcy5kaWNlQW5pbXMubGVuZ3RoID09PSAyKSB7XG4gICAgICBjb25zdCBhID0gdGhpcy5kaWNlQW5pbXNbMF07XG4gICAgICBjb25zdCBiID0gdGhpcy5kaWNlQW5pbXNbMV07XG4gICAgICBjb25zdCBkeCA9IGIubWVzaC5wb3NpdGlvbi54IC0gYS5tZXNoLnBvc2l0aW9uLng7XG4gICAgICBjb25zdCBkeiA9IGIubWVzaC5wb3NpdGlvbi56IC0gYS5tZXNoLnBvc2l0aW9uLno7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHopO1xuICAgICAgY29uc3QgbWluU2VwID0gKGEuaGFsZkhlaWdodCArIGIuaGFsZkhlaWdodCkgKiAxLjQ1O1xuICAgICAgaWYgKGRpc3QgPiAwLjAwMDEgJiYgZGlzdCA8IG1pblNlcCkge1xuICAgICAgICBjb25zdCBwdXNoID0gKG1pblNlcCAtIGRpc3QpICogMC41O1xuICAgICAgICBjb25zdCBueCA9IGR4IC8gZGlzdDtcbiAgICAgICAgY29uc3QgbnogPSBkeiAvIGRpc3Q7XG4gICAgICAgIGEubWVzaC5wb3NpdGlvbi54IC09IG54ICogcHVzaDtcbiAgICAgICAgYS5tZXNoLnBvc2l0aW9uLnogLT0gbnogKiBwdXNoO1xuICAgICAgICBiLm1lc2gucG9zaXRpb24ueCArPSBueCAqIHB1c2g7XG4gICAgICAgIGIubWVzaC5wb3NpdGlvbi56ICs9IG56ICogcHVzaDtcbiAgICAgICAgYS5zaGFkb3cucG9zaXRpb24ueCA9IGEubWVzaC5wb3NpdGlvbi54O1xuICAgICAgICBhLnNoYWRvdy5wb3NpdGlvbi56ID0gYS5tZXNoLnBvc2l0aW9uLno7XG4gICAgICAgIGIuc2hhZG93LnBvc2l0aW9uLnggPSBiLm1lc2gucG9zaXRpb24ueDtcbiAgICAgICAgYi5zaGFkb3cucG9zaXRpb24ueiA9IGIubWVzaC5wb3NpdGlvbi56O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBkeW5hbWljIGNhbWVyYSBmcmFtaW5nXG4gICAgdGhpcy51cGRhdGVDYW1lcmEoZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmEoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFzcGVjdCA9IHRoaXMuY2FtZXJhLmFzcGVjdDtcbiAgICAvLyBQdWxsIGJhY2sgZ3JhY2VmdWxseSBvbiBwb3J0cmFpdCBwaG9uZXMgc28gZnVsbCA3eDcgYm9hcmQgc3RheXMgaW5zaWRlIHZpZXdcbiAgICBjb25zdCBwb3J0cmFpdFB1bGwgPSBhc3BlY3QgPCAxLjAgPyBNYXRoLm1pbigxLjU1LCAxLjAgLyBNYXRoLm1heChhc3BlY3QsIDAuNDUpICogMC43MikgOiAxLjA7XG5cbiAgICBpZiAodGhpcy5jYW1Nb2RlID09PSAndGl0bGUnKSB7XG4gICAgICBjb25zdCBhbmcgPSB0aGlzLmVsYXBzZWQgKiAwLjE4O1xuICAgICAgY29uc3QgcmFkaXVzID0gMTYuNSAqIHBvcnRyYWl0UHVsbDtcbiAgICAgIHRoaXMuY2FtVGFyZ2V0UG9zLnNldChNYXRoLnNpbihhbmcpICogcmFkaXVzLCAxNC41ICogcG9ydHJhaXRQdWxsLCBNYXRoLmNvcyhhbmcpICogcmFkaXVzKTtcbiAgICAgIHRoaXMuY2FtVGFyZ2V0TG9vay5zZXQoMCwgMC4zLCAwKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY2FtTW9kZSA9PT0gJ2ZvY3VzX3RpbGUnICYmIHRoaXMuZm9jdXNUaWxlSW5kZXggIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IHAgPSBnZXRUaWxlV29ybGRQb3ModGhpcy5mb2N1c1RpbGVJbmRleCk7XG4gICAgICBjb25zdCBkaXN0U2NhbGUgPSBhc3BlY3QgPCAxLjAgPyAxLjIgOiAxLjA7XG4gICAgICB0aGlzLmNhbVRhcmdldFBvcy5zZXQocC54ICogMC44OCwgNi4yICogZGlzdFNjYWxlLCBwLnogKiAwLjg4ICsgNS4yICogZGlzdFNjYWxlKTtcbiAgICAgIHRoaXMuY2FtVGFyZ2V0TG9vay5zZXQocC54LCAwLjM1LCBwLnopO1xuICAgIH0gZWxzZSBpZiAodGhpcy5jYW1Nb2RlID09PSAnZm9sbG93JyAmJiB0aGlzLmZvbGxvd1BsYXllcklkKSB7XG4gICAgICBjb25zdCB0diA9IHRoaXMudG9rZW5zLmdldCh0aGlzLmZvbGxvd1BsYXllcklkKTtcbiAgICAgIGlmICh0dikge1xuICAgICAgICBjb25zdCBwID0gdHYucm9vdC5wb3NpdGlvbjtcbiAgICAgICAgLy8gWm9vbSBjbGVhbmx5IG9udG8gdGhlIG1vdmluZyBjaGFyYWN0ZXIgdG9rZW4gZnJvbSBhIHRvcC1kb3duIGFuZ2xlZCBwZXJzcGVjdGl2ZSFcbiAgICAgICAgY29uc3QgZGlzdFNjYWxlID0gYXNwZWN0IDwgMS4wID8gMS4yNSA6IDEuMDtcbiAgICAgICAgdGhpcy5jYW1UYXJnZXRQb3Muc2V0KHAueCAqIDAuODUsIDcuNiAqIGRpc3RTY2FsZSwgcC56ICogMC44NSArIDYuNCAqIGRpc3RTY2FsZSk7XG4gICAgICAgIHRoaXMuY2FtVGFyZ2V0TG9vay5zZXQocC54LCAwLjU1LCBwLnopO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBPdmVydmlldyB0b3AtZG93biBhbmdsZWQgdmlldyB3aXRoIG9wdGlvbmFsIHN1YnRsZSBkcmFnIG9yYml0XG4gICAgICBjb25zdCBiYXNlUiA9IDEzLjggKiBwb3J0cmFpdFB1bGw7XG4gICAgICBjb25zdCBiYXNlWSA9IDE3LjYgKiBwb3J0cmFpdFB1bGwgKyB0aGlzLmRyYWdQaXRjaE9mZnNldCAqIDEwO1xuICAgICAgdGhpcy5jYW1UYXJnZXRQb3Muc2V0KFxuICAgICAgICBNYXRoLnNpbih0aGlzLmRyYWdZYXdPZmZzZXQpICogYmFzZVIsXG4gICAgICAgIFRIUkVFLk1hdGhVdGlscy5jbGFtcChiYXNlWSwgMTIsIDI4KSxcbiAgICAgICAgTWF0aC5jb3ModGhpcy5kcmFnWWF3T2Zmc2V0KSAqIGJhc2VSLFxuICAgICAgKTtcbiAgICAgIHRoaXMuY2FtVGFyZ2V0TG9vay5zZXQoMCwgMC4xLCAwLjM1KTtcbiAgICB9XG5cbiAgICBjb25zdCBzcGVlZCA9IHRoaXMuY2FtTW9kZSA9PT0gJ2ZvY3VzX3RpbGUnID8gNi44IDogdGhpcy5jYW1Nb2RlID09PSAnZm9sbG93JyA/IDYuMiA6IDQuMjtcbiAgICBjb25zdCBsZXJwUmF0ZSA9IDEgLSBNYXRoLmV4cCgtZHQgKiBzcGVlZCk7XG4gICAgdGhpcy5jYW1lcmEucG9zaXRpb24ubGVycCh0aGlzLmNhbVRhcmdldFBvcywgbGVycFJhdGUpO1xuICAgIHRoaXMuY2FtQ3VycmVudExvb2subGVycCh0aGlzLmNhbVRhcmdldExvb2ssIGxlcnBSYXRlKTtcbiAgICB0aGlzLmNhbWVyYS5sb29rQXQodGhpcy5jYW1DdXJyZW50TG9vayk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHRoaXMuc2NlbmUsIHRoaXMuY2FtZXJhKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQXZhdGFySWQsIERpc3RyaWN0RGVmLCBEaXN0cmljdElkLCBQZXJrRGVmLCBUaWxlRGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBBVkFUQVJfT1BUSU9OUzogQXJyYXk8eyBpZDogQXZhdGFySWQ7IG5hbWU6IHN0cmluZzsgdGFnOiBzdHJpbmc7IG1vZGVsUGF0aDogc3RyaW5nIH0+ID0gW1xuICB7IGlkOiAnY3Jvd24nLCBuYW1lOiAnTmVvbiBDcm93bicsIHRhZzogJ1JPWUFMJywgbW9kZWxQYXRoOiAnYXNzZXRzL21vZGVscy9hdmF0YXJfY3Jvd24uZ2xiJyB9LFxuICB7IGlkOiAnc25lYWtlcicsIG5hbWU6ICdDeWJlciBTbmVha2VyJywgdGFnOiAnU1RSRUVUJywgbW9kZWxQYXRoOiAnYXNzZXRzL21vZGVscy9hdmF0YXJfc25lYWtlci5nbGInIH0sXG4gIHsgaWQ6ICdjYXQnLCBuYW1lOiAnUGl4ZWwgQ2F0JywgdGFnOiAnTFVDS1knLCBtb2RlbFBhdGg6ICdhc3NldHMvbW9kZWxzL2F2YXRhcl9jYXQuZ2xiJyB9LFxuICB7IGlkOiAnYm9vbWJveCcsIG5hbWU6ICdSZXRybyBCb29tYm94JywgdGFnOiAnTE9VRCcsIG1vZGVsUGF0aDogJ2Fzc2V0cy9tb2RlbHMvYXZhdGFyX2Jvb21ib3guZ2xiJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEFDQ0VOVF9DT0xPUlM6IEFycmF5PHsgaGV4OiBzdHJpbmc7IG5hbWU6IHN0cmluZyB9PiA9IFtcbiAgeyBoZXg6ICcjQzFGQzMyJywgbmFtZTogJ0FjaWQgTGltZScgfSxcbiAgeyBoZXg6ICcjN0U1MEI1JywgbmFtZTogJ0VsZWN0cmljIFB1cnBsZScgfSxcbiAgeyBoZXg6ICcjNEFFOEZGJywgbmFtZTogJ0N5YmVyIEN5YW4nIH0sXG4gIHsgaGV4OiAnI0ZGNUU5QycsIG5hbWU6ICdIeXBlciBQaW5rJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEJPVF9ST1NURVI6IEFycmF5PHsgbmFtZTogc3RyaW5nOyBwZXJzb25hbGl0eTogJ2FnZ3Jlc3NpdmUnIHwgJ2NhdXRpb3VzJyB8ICdidWlsZGVyJzsgdGFnbGluZTogc3RyaW5nIH0+ID0gW1xuICB7IG5hbWU6ICdOT1ZBJywgcGVyc29uYWxpdHk6ICdhZ2dyZXNzaXZlJywgdGFnbGluZTogJ0JvbGQgYmlkZGVyICYgYnV5b3V0IHNoYXJrJyB9LFxuICB7IG5hbWU6ICdaRUQnLCBwZXJzb25hbGl0eTogJ2NhdXRpb3VzJywgdGFnbGluZTogJ0Nhc2ggaG9hcmRlciAmIGNvLWludmVzdG9yJyB9LFxuICB7IG5hbWU6ICdLSVJBJywgcGVyc29uYWxpdHk6ICdidWlsZGVyJywgdGFnbGluZTogJ1Rvd2VyIHJ1c2hlciAmIHBlcmsgaHVudGVyJyB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IERJU1RSSUNUUzogUmVjb3JkPERpc3RyaWN0SWQsIERpc3RyaWN0RGVmPiA9IHtcbiAgbmVvbjogeyBpZDogJ25lb24nLCBuYW1lOiAnTmVvbiBBbGxleScsIGNvbG9yOiAnI0MxRkMzMicsIHByb3BlcnR5SW5kaWNlczogWzEsIDJdIH0sXG4gIGNocm9tZTogeyBpZDogJ2Nocm9tZScsIG5hbWU6ICdDaHJvbWUgQXJjYWRlJywgY29sb3I6ICcjNEFFOEZGJywgcHJvcGVydHlJbmRpY2VzOiBbNCwgNV0gfSxcbiAgdmlvbGV0OiB7IGlkOiAndmlvbGV0JywgbmFtZTogJ1Zpb2xldCBIZWlnaHRzJywgY29sb3I6ICcjN0U1MEI1JywgcHJvcGVydHlJbmRpY2VzOiBbNywgOF0gfSxcbiAgc29sYXI6IHsgaWQ6ICdzb2xhcicsIG5hbWU6ICdTb2xhciBTdHJpcCcsIGNvbG9yOiAnI0ZGOUY0MycsIHByb3BlcnR5SW5kaWNlczogWzEwLCAxMV0gfSxcbiAgY3liZXI6IHsgaWQ6ICdjeWJlcicsIG5hbWU6ICdDeWJlciBQbGF6YScsIGNvbG9yOiAnI0ZGNUU5QycsIHByb3BlcnR5SW5kaWNlczogWzEzLCAxNCwgMTZdIH0sXG4gIGFwZXg6IHsgaWQ6ICdhcGV4JywgbmFtZTogJ0FwZXggU2t5bGluZScsIGNvbG9yOiAnI0ZGRTY0QScsIHByb3BlcnR5SW5kaWNlczogWzE5LCAyMCwgMjJdIH0sXG59O1xuXG5leHBvcnQgY29uc3QgQk9BUkRfVElMRVM6IFRpbGVEZWZbXSA9IFtcbiAgeyBpbmRleDogMCwga2luZDogJ3N0YXJ0JywgbmFtZTogJ1BheWRheSBQbGF6YScsIHNob3J0TmFtZTogJ1BBWURBWScsIGNvbG9yOiAnI0MxRkMzMicsIGljb246ICdcdTI2MDUnIH0sXG4gIHsgaW5kZXg6IDEsIGtpbmQ6ICdwcm9wZXJ0eScsIG5hbWU6ICdTdGlja2VyIExhbmUnLCBzaG9ydE5hbWU6ICdTVElDS0VSJywgZGlzdHJpY3Q6ICduZW9uJywgcHJpY2U6IDE2MCwgYmFzZVJlbnQ6IDQ1LCB1cGdyYWRlQ29zdDogMTEwLCBjb2xvcjogJyNDMUZDMzInLCBpY29uOiAnXHUyNUM2JyB9LFxuICB7IGluZGV4OiAyLCBraW5kOiAncHJvcGVydHknLCBuYW1lOiAnVmlueWwgUm93Jywgc2hvcnROYW1lOiAnVklOWUwnLCBkaXN0cmljdDogJ25lb24nLCBwcmljZTogMTgwLCBiYXNlUmVudDogNTIsIHVwZ3JhZGVDb3N0OiAxMjAsIGNvbG9yOiAnI0MxRkMzMicsIGljb246ICdcdTI1QzYnIH0sXG4gIHsgaW5kZXg6IDMsIGtpbmQ6ICdldmVudCcsIG5hbWU6ICdXaWxkY2FyZCBEcm9wJywgc2hvcnROYW1lOiAnV0lMRENBUkQnLCBjb2xvcjogJyM3RTUwQjUnLCBpY29uOiAnXHUyNkExJyB9LFxuICB7IGluZGV4OiA0LCBraW5kOiAncHJvcGVydHknLCBuYW1lOiAnUGl4ZWwgQXJjYWRlJywgc2hvcnROYW1lOiAnQVJDQURFJywgZGlzdHJpY3Q6ICdjaHJvbWUnLCBwcmljZTogMjIwLCBiYXNlUmVudDogNjUsIHVwZ3JhZGVDb3N0OiAxNDAsIGNvbG9yOiAnIzRBRThGRicsIGljb246ICdcdTI1QzYnIH0sXG4gIHsgaW5kZXg6IDUsIGtpbmQ6ICdwcm9wZXJ0eScsIG5hbWU6ICdTeW50aCBEcml2ZScsIHNob3J0TmFtZTogJ1NZTlRIJywgZGlzdHJpY3Q6ICdjaHJvbWUnLCBwcmljZTogMjQwLCBiYXNlUmVudDogNzIsIHVwZ3JhZGVDb3N0OiAxNTAsIGNvbG9yOiAnIzRBRThGRicsIGljb246ICdcdTI1QzYnIH0sXG5cbiAgeyBpbmRleDogNiwga2luZDogJ3BlcmsnLCBuYW1lOiAnUGVyayBMYWInLCBzaG9ydE5hbWU6ICdQRVJLIExBQicsIGNvbG9yOiAnIzdFNTBCNScsIGljb246ICdcdTI3MjYnIH0sXG4gIHsgaW5kZXg6IDcsIGtpbmQ6ICdwcm9wZXJ0eScsIG5hbWU6ICdWZWx2ZXQgU3RyaXAnLCBzaG9ydE5hbWU6ICdWRUxWRVQnLCBkaXN0cmljdDogJ3Zpb2xldCcsIHByaWNlOiAyODAsIGJhc2VSZW50OiA4NSwgdXBncmFkZUNvc3Q6IDE3NSwgY29sb3I6ICcjN0U1MEI1JywgaWNvbjogJ1x1MjVDNicgfSxcbiAgeyBpbmRleDogOCwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ0xhc2VyIExvZnQnLCBzaG9ydE5hbWU6ICdMQVNFUicsIGRpc3RyaWN0OiAndmlvbGV0JywgcHJpY2U6IDMwMCwgYmFzZVJlbnQ6IDkyLCB1cGdyYWRlQ29zdDogMTg1LCBjb2xvcjogJyM3RTUwQjUnLCBpY29uOiAnXHUyNUM2JyB9LFxuICB7IGluZGV4OiA5LCBraW5kOiAndGF4JywgbmFtZTogJ1RheCBBdWRpdCcsIHNob3J0TmFtZTogJ0FVRElUJywgY29sb3I6ICcjRkY1RTlDJywgaWNvbjogJyUnIH0sXG4gIHsgaW5kZXg6IDEwLCBraW5kOiAncHJvcGVydHknLCBuYW1lOiAnQ2Fzc2V0dGUgQ291cnQnLCBzaG9ydE5hbWU6ICdDQVNTRVRURScsIGRpc3RyaWN0OiAnc29sYXInLCBwcmljZTogMzQwLCBiYXNlUmVudDogMTA1LCB1cGdyYWRlQ29zdDogMjEwLCBjb2xvcjogJyNGRjlGNDMnLCBpY29uOiAnXHUyNUM2JyB9LFxuICB7IGluZGV4OiAxMSwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ0Jvb21ib3ggQmx2ZCcsIHNob3J0TmFtZTogJ0JPT01CT1gnLCBkaXN0cmljdDogJ3NvbGFyJywgcHJpY2U6IDM2MCwgYmFzZVJlbnQ6IDExNSwgdXBncmFkZUNvc3Q6IDIyMCwgY29sb3I6ICcjRkY5RjQzJywgaWNvbjogJ1x1MjVDNicgfSxcblxuICB7IGluZGV4OiAxMiwga2luZDogJ2xvdW5nZScsIG5hbWU6ICdTa2V0Y2ggTG91bmdlJywgc2hvcnROYW1lOiAnTE9VTkdFJywgY29sb3I6ICcjRkZGRkZGJywgaWNvbjogJ1x1MjYzQScgfSxcbiAgeyBpbmRleDogMTMsIGtpbmQ6ICdwcm9wZXJ0eScsIG5hbWU6ICdIb2xvZ3JhbSBXYXknLCBzaG9ydE5hbWU6ICdIT0xPR1JBTScsIGRpc3RyaWN0OiAnY3liZXInLCBwcmljZTogNDAwLCBiYXNlUmVudDogMTI1LCB1cGdyYWRlQ29zdDogMjUwLCBjb2xvcjogJyNGRjVFOUMnLCBpY29uOiAnXHUyNUM2JyB9LFxuICB7IGluZGV4OiAxNCwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ1NrZXRjaCBTcXVhcmUnLCBzaG9ydE5hbWU6ICdTS0VUQ0ggU1EnLCBkaXN0cmljdDogJ2N5YmVyJywgcHJpY2U6IDQyMCwgYmFzZVJlbnQ6IDEzNSwgdXBncmFkZUNvc3Q6IDI2MCwgY29sb3I6ICcjRkY1RTlDJywgaWNvbjogJ1x1MjVDNicgfSxcbiAgeyBpbmRleDogMTUsIGtpbmQ6ICdldmVudCcsIG5hbWU6ICdXaWxkY2FyZCBEcm9wJywgc2hvcnROYW1lOiAnV0lMRENBUkQnLCBjb2xvcjogJyM3RTUwQjUnLCBpY29uOiAnXHUyNkExJyB9LFxuICB7IGluZGV4OiAxNiwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ1ByaXNtIFBvaW50Jywgc2hvcnROYW1lOiAnUFJJU00nLCBkaXN0cmljdDogJ2N5YmVyJywgcHJpY2U6IDQ1MCwgYmFzZVJlbnQ6IDE0OCwgdXBncmFkZUNvc3Q6IDI4MCwgY29sb3I6ICcjRkY1RTlDJywgaWNvbjogJ1x1MjVDNicgfSxcbiAgeyBpbmRleDogMTcsIGtpbmQ6ICdwZXJrJywgbmFtZTogJ1BlcmsgTGFiJywgc2hvcnROYW1lOiAnUEVSSyBMQUInLCBjb2xvcjogJyM3RTUwQjUnLCBpY29uOiAnXHUyNzI2JyB9LFxuXG4gIHsgaW5kZXg6IDE4LCBraW5kOiAnbWFya2V0JywgbmFtZTogJ01hcmtldCBIdWInLCBzaG9ydE5hbWU6ICdESVZJREVORCcsIGNvbG9yOiAnI0MxRkMzMicsIGljb246ICckJyB9LFxuICB7IGluZGV4OiAxOSwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ0Nocm9tZSBBdmVudWUnLCBzaG9ydE5hbWU6ICdDSFJPTUUgQVYnLCBkaXN0cmljdDogJ2FwZXgnLCBwcmljZTogNTAwLCBiYXNlUmVudDogMTY1LCB1cGdyYWRlQ29zdDogMzIwLCBjb2xvcjogJyNGRkU2NEEnLCBpY29uOiAnXHUyNUM2JyB9LFxuICB7IGluZGV4OiAyMCwga2luZDogJ3Byb3BlcnR5JywgbmFtZTogJ1NreWxhYiBUZXJyYWNlJywgc2hvcnROYW1lOiAnU0tZTEFCJywgZGlzdHJpY3Q6ICdhcGV4JywgcHJpY2U6IDU0MCwgYmFzZVJlbnQ6IDE4MCwgdXBncmFkZUNvc3Q6IDM0MCwgY29sb3I6ICcjRkZFNjRBJywgaWNvbjogJ1x1MjVDNicgfSxcbiAgeyBpbmRleDogMjEsIGtpbmQ6ICd0YXgnLCBuYW1lOiAnVGF4IEF1ZGl0Jywgc2hvcnROYW1lOiAnQVVESVQnLCBjb2xvcjogJyNGRjVFOUMnLCBpY29uOiAnJScgfSxcbiAgeyBpbmRleDogMjIsIGtpbmQ6ICdwcm9wZXJ0eScsIG5hbWU6ICdBcGV4IFNwaXJlJywgc2hvcnROYW1lOiAnQVBFWCcsIGRpc3RyaWN0OiAnYXBleCcsIHByaWNlOiA2MDAsIGJhc2VSZW50OiAyMTAsIHVwZ3JhZGVDb3N0OiAzODAsIGNvbG9yOiAnI0ZGRTY0QScsIGljb246ICdcdTI1QzYnIH0sXG4gIHsgaW5kZXg6IDIzLCBraW5kOiAnZXZlbnQnLCBuYW1lOiAnV2lsZGNhcmQgRHJvcCcsIHNob3J0TmFtZTogJ1dJTERDQVJEJywgY29sb3I6ICcjN0U1MEI1JywgaWNvbjogJ1x1MjZBMScgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQRVJLUzogUGVya0RlZltdID0gW1xuICB7XG4gICAgaWQ6ICdsYW5kaW5nX3RpdGhlJyxcbiAgICBuYW1lOiAnTGFuZGluZyBUaXRoZScsXG4gICAgYmFkZ2U6ICcrMC41JSBUSVRIRScsXG4gICAgZGVzY3JpcHRpb246ICdDb2xsZWN0IDAuNSUgb2YgeW91ciBuZXQgd29ydGggd2hlbmV2ZXIgYW4gb3Bwb25lbnQgbGFuZHMgb24gb3IgbmV4dCB0byB5b3VyIGRpc3RyaWN0LicsXG4gICAgY29sb3I6ICcjQzFGQzMyJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncGFzc19ieV90b2xsJyxcbiAgICBuYW1lOiAnUGFzcy1CeSBUb2xsJyxcbiAgICBiYWRnZTogJzAuMyUgVE9MTCcsXG4gICAgZGVzY3JpcHRpb246ICdTaXBob24gYSAwLjMlIG1pY3JvLXRvbGwgd2hlbmV2ZXIgcml2YWxzIGhvcCBwYXN0IHlvdXIgdXBncmFkZWQgcHJvcGVydGllcy4nLFxuICAgIGNvbG9yOiAnIzdFNTBCNScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvX2ludmVzdF9ib29zdCcsXG4gICAgbmFtZTogJ1Rvd2VyIFN5bmRpY2F0ZScsXG4gICAgYmFkZ2U6ICcrMC40JSBZSUVMRCcsXG4gICAgZGVzY3JpcHRpb246ICdNYXgtdGllciBTa3lzY3JhcGVyIGNvLWludmVzdG1lbnRzIHBheSBhbiBleHRyYSAwLjQlIGRpdmlkZW5kIGV2ZXJ5IHR1cm4uJyxcbiAgICBjb2xvcjogJyM0QUU4RkYnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaXN0cmljdF9tYWduYXRlJyxcbiAgICBuYW1lOiAnRGlzdHJpY3QgTWFnbmF0ZScsXG4gICAgYmFkZ2U6ICcrMi41JSBQQVlEQVknLFxuICAgIGRlc2NyaXB0aW9uOiAnRnVsbC1kaXN0cmljdCBvd25lcnNoaXAgYm9udXMgaW5jcmVhc2VzIGZyb20gKzUlIHRvICs3LjUlIHBlciBkaXN0cmljdC4nLFxuICAgIGNvbG9yOiAnI0ZGRTY0QScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Jlbm92YXRpb25fY291cG9uJyxcbiAgICBuYW1lOiAnU2tldGNoIFBlcm1pdCcsXG4gICAgYmFkZ2U6ICctMjUlIEJVSUxEJyxcbiAgICBkZXNjcmlwdGlvbjogJ0FsbCBidWlsZGluZyByZW5vdmF0aW9ucyAoS2lvc2ssIExvZnQsIFNreXNjcmFwZXIpIGNvc3QgMjUlIGxlc3MgY2FzaC4nLFxuICAgIGNvbG9yOiAnI0ZGOUY0MycsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2F1ZGl0X3NoaWVsZCcsXG4gICAgbmFtZTogJ0F1ZGl0IFNoaWVsZCcsXG4gICAgYmFkZ2U6ICctNTAlIFRBWCcsXG4gICAgZGVzY3JpcHRpb246ICdDdXRzIFRheCBBdWRpdCBmZWVzIGluIGhhbGYgYW5kIHByb3RlY3RzIGFnYWluc3QgTWFya2V0IENyYXNoIHBlbmFsdGllcy4nLFxuICAgIGNvbG9yOiAnI0ZGRkZGRicsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgVElFUl9OQU1FUyA9IFsnRW1wdHkgTG90JywgJ1N0cmVldCBLaW9zaycsICdOZW9uIExvZnQnLCAnU2t5c2NyYXBlciBUb3dlciddIGFzIGNvbnN0O1xuZXhwb3J0IGNvbnN0IFRJRVJfUkVOVF9NVUxUID0gWzEuMCwgMS43NSwgMi44LCA0LjRdIGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgVElMRV9TUEFDSU5HID0gMi4xNTtcbmV4cG9ydCBjb25zdCBCT0FSRF9IQUxGID0gMyAqIFRJTEVfU1BBQ0lORzsgLy8gNyB0aWxlcyBwZXIgc2lkZSAtPiBpbmRpY2VzIC0zLi4rM1xuXG4vKipcbiAqIFJldHVybnMgdGhlIDNEIHdvcmxkIGNlbnRlciAoeCwgeikgYW5kIG91dHdhcmQgZmFjaW5nIHlhdyBmb3IgdGlsZSAwLi4yMy5cbiAqIFRpbGUgMCBpcyBCb3R0b20tUmlnaHQgKCtYLCArWiksIGdvaW5nIGNsb2Nrd2lzZSBhcm91bmQgdGhlIGJvYXJkOlxuICogMC4uNjogQm90dG9tIGVkZ2UgKCtYIC0+IC1YIGF0ICtaKVxuICogNi4uMTI6IExlZnQgZWRnZSAoK1ogLT4gLVogYXQgLVgpXG4gKiAxMi4uMTg6IFRvcCBlZGdlICgtWCAtPiArWCBhdCAtWilcbiAqIDE4Li4yMzogUmlnaHQgZWRnZSAoLVogLT4gK1ogYXQgK1gpXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRUaWxlV29ybGRQb3MoaW5kZXg6IG51bWJlcik6IHsgeDogbnVtYmVyOyB6OiBudW1iZXI7IHlhdzogbnVtYmVyOyBzaWRlOiAnYm90dG9tJyB8ICdsZWZ0JyB8ICd0b3AnIHwgJ3JpZ2h0JyB9IHtcbiAgY29uc3QgaSA9ICgoaW5kZXggJSAyNCkgKyAyNCkgJSAyNDtcbiAgaWYgKGkgPD0gNikge1xuICAgIGNvbnN0IHN0ZXAgPSBpO1xuICAgIHJldHVybiB7IHg6IEJPQVJEX0hBTEYgLSBzdGVwICogVElMRV9TUEFDSU5HLCB6OiBCT0FSRF9IQUxGLCB5YXc6IDAsIHNpZGU6ICdib3R0b20nIH07XG4gIH1cbiAgaWYgKGkgPD0gMTIpIHtcbiAgICBjb25zdCBzdGVwID0gaSAtIDY7XG4gICAgcmV0dXJuIHsgeDogLUJPQVJEX0hBTEYsIHo6IEJPQVJEX0hBTEYgLSBzdGVwICogVElMRV9TUEFDSU5HLCB5YXc6IC1NYXRoLlBJIC8gMiwgc2lkZTogJ2xlZnQnIH07XG4gIH1cbiAgaWYgKGkgPD0gMTgpIHtcbiAgICBjb25zdCBzdGVwID0gaSAtIDEyO1xuICAgIHJldHVybiB7IHg6IC1CT0FSRF9IQUxGICsgc3RlcCAqIFRJTEVfU1BBQ0lORywgejogLUJPQVJEX0hBTEYsIHlhdzogTWF0aC5QSSwgc2lkZTogJ3RvcCcgfTtcbiAgfVxuICBjb25zdCBzdGVwID0gaSAtIDE4O1xuICByZXR1cm4geyB4OiBCT0FSRF9IQUxGLCB6OiAtQk9BUkRfSEFMRiArIHN0ZXAgKiBUSUxFX1NQQUNJTkcsIHlhdzogTWF0aC5QSSAvIDIsIHNpZGU6ICdyaWdodCcgfTtcbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2FybXVwT3B0aW9ucyB7XG4gIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBzY2VuZTogVEhSRUUuU2NlbmU7XG4gIGNhbWVyYTogVEhSRUUuQ2FtZXJhO1xuICBkZWZlcnJlZE9iamVjdHM/OiBUSFJFRS5PYmplY3QzRFtdO1xuICB0ZXh0dXJlcz86IFRIUkVFLlRleHR1cmVbXTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHdhcm11cFNoYWRlcnMoe1xuICByZW5kZXJlcixcbiAgc2NlbmUsXG4gIGNhbWVyYSxcbiAgZGVmZXJyZWRPYmplY3RzID0gW10sXG4gIHRleHR1cmVzID0gW10sXG59OiBXYXJtdXBPcHRpb25zKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHNhdmVkU3RhdGU6IEFycmF5PHsgb2JqOiBUSFJFRS5PYmplY3QzRDsgdmlzaWJsZTogYm9vbGVhbjsgZnJ1c3R1bUN1bGxlZDogYm9vbGVhbiB9PiA9IFtdO1xuICBjb25zdCBsaXZlVmlzaWJsZUxpZ2h0cyA9IG5ldyBTZXQ8VEhSRUUuTGlnaHQ+KCk7XG4gIHNjZW5lLnRyYXZlcnNlVmlzaWJsZSgob2JqKSA9PiB7XG4gICAgaWYgKG9iaiBpbnN0YW5jZW9mIFRIUkVFLkxpZ2h0KSBsaXZlVmlzaWJsZUxpZ2h0cy5hZGQob2JqKTtcbiAgfSk7XG5cbiAgY29uc3Qgc3RhZ2luZ0dyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gIHN0YWdpbmdHcm91cC5uYW1lID0gJ19TaGFkZXJXYXJtdXBTdGFnaW5nJztcbiAgZm9yIChjb25zdCBvYmogb2YgZGVmZXJyZWRPYmplY3RzKSB7XG4gICAgaWYgKCFvYmoucGFyZW50KSBzdGFnaW5nR3JvdXAuYWRkKG9iaik7XG4gIH1cbiAgaWYgKHN0YWdpbmdHcm91cC5jaGlsZHJlbi5sZW5ndGggPiAwKSBzY2VuZS5hZGQoc3RhZ2luZ0dyb3VwKTtcblxuICB0cnkge1xuICAgIHNjZW5lLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5MaWdodCkge1xuICAgICAgICBpZiAob2JqLnZpc2libGUgJiYgIWxpdmVWaXNpYmxlTGlnaHRzLmhhcyhvYmopKSB7XG4gICAgICAgICAgc2F2ZWRTdGF0ZS5wdXNoKHsgb2JqLCB2aXNpYmxlOiBvYmoudmlzaWJsZSwgZnJ1c3R1bUN1bGxlZDogb2JqLmZydXN0dW1DdWxsZWQgfSk7XG4gICAgICAgICAgb2JqLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuQ2FtZXJhKSByZXR1cm47XG4gICAgICBpZiAoIW9iai52aXNpYmxlIHx8IG9iai5mcnVzdHVtQ3VsbGVkKSB7XG4gICAgICAgIHNhdmVkU3RhdGUucHVzaCh7IG9iaiwgdmlzaWJsZTogb2JqLnZpc2libGUsIGZydXN0dW1DdWxsZWQ6IG9iai5mcnVzdHVtQ3VsbGVkIH0pO1xuICAgICAgICBvYmoudmlzaWJsZSA9IHRydWU7XG4gICAgICAgIG9iai5mcnVzdHVtQ3VsbGVkID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IHRleCBvZiB0ZXh0dXJlcykgcmVuZGVyZXIuaW5pdFRleHR1cmUodGV4KTtcbiAgICBhd2FpdCByZW5kZXJlci5jb21waWxlQXN5bmMoc2NlbmUsIGNhbWVyYSk7XG4gICAgcmVuZGVyZXIucmVuZGVyKHNjZW5lLCBjYW1lcmEpO1xuICAgIGF3YWl0IG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlKSA9PiByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gcmVzb2x2ZSgpKSk7XG4gIH0gZmluYWxseSB7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiBzYXZlZFN0YXRlKSB7XG4gICAgICBlbnRyeS5vYmoudmlzaWJsZSA9IGVudHJ5LnZpc2libGU7XG4gICAgICBlbnRyeS5vYmouZnJ1c3R1bUN1bGxlZCA9IGVudHJ5LmZydXN0dW1DdWxsZWQ7XG4gICAgfVxuICAgIGlmIChzdGFnaW5nR3JvdXAucGFyZW50KSB7XG4gICAgICBmb3IgKGNvbnN0IGNoaWxkIG9mIFsuLi5zdGFnaW5nR3JvdXAuY2hpbGRyZW5dKSBzdGFnaW5nR3JvdXAucmVtb3ZlKGNoaWxkKTtcbiAgICAgIHNjZW5lLnJlbW92ZShzdGFnaW5nR3JvdXApO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IEV2ZW50RW1pdHRlciB9IGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQUNDRU5UX0NPTE9SUyxcbiAgQVZBVEFSX09QVElPTlMsXG4gIEJPQVJEX1RJTEVTLFxuICBCT1RfUk9TVEVSLFxuICBESVNUUklDVFMsXG4gIFBFUktTLFxuICBUSUVSX05BTUVTLFxuICBUSUVSX1JFTlRfTVVMVCxcbn0gZnJvbSAnLi9ib2FyZERhdGEnO1xuaW1wb3J0IHR5cGUge1xuICBBY3RpdmVXb3JsZEV2ZW50LFxuICBBdmF0YXJJZCxcbiAgQm90RGlmZmljdWx0eSxcbiAgRGlzdHJpY3RJZCxcbiAgR2FtZUNvbmZpZyxcbiAgTG9nRW50cnksXG4gIE1vZGFsUHJvbXB0LFxuICBQZXJrRGVmLFxuICBQZXJrSWQsXG4gIFBsYXllclN0YXRlLFxuICBQcm9wZXJ0eVN0YXRlLFxuICBSb3VuZFByZXNldElkLFxuICBTYXZlZE1hdGNoU3RhdGUsXG4gIFNjcmVlblN0YXRlLFxuICBUdXJuUGhhc2UsXG4gIFdpbGRjYXJkRXZlbnRJZCxcbiAgV2lsZGNhcmRSZXZlYWxQYXlsb2FkLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBFbmdpbmVFdmVudHMge1xuICBzdGF0ZUNoYW5nZWQ6ICgpID0+IHZvaWQ7XG4gIGRpY2VSb2xsZWQ6IChkMTogbnVtYmVyLCBkMjogbnVtYmVyKSA9PiB2b2lkO1xuICB0b2tlbkhvcDogKHBsYXllcklkOiBzdHJpbmcsIHRpbGVJbmRleDogbnVtYmVyLCBwbGF5ZXJJZHg6IG51bWJlciwgdG90YWxQbGF5ZXJzOiBudW1iZXIpID0+IHZvaWQ7XG4gIHNmeDogKGtleTogJ2NsaWNrJyB8ICdob3AnIHwgJ2RpY2UnIHwgJ2Nhc2gnIHwgJ2J1eScgfCAndXBncmFkZScgfCAnZXZlbnQnIHwgJ3dpbicgfCAnYmFua3J1cHQnKSA9PiB2b2lkO1xuICBjYW1lcmFNb2RlOiAobW9kZTogJ3RpdGxlJyB8ICdvdmVydmlldycgfCAnZm9sbG93JywgcGxheWVySWQ/OiBzdHJpbmcpID0+IHZvaWQ7XG4gIGhpZ2hsaWdodFRpbGU6ICh0aWxlSW5kZXg6IG51bWJlciB8IG51bGwsIGNvbG9yPzogc3RyaW5nKSA9PiB2b2lkO1xuICBwcm9wZXJ0aWVzQ2hhbmdlZDogKCkgPT4gdm9pZDtcbiAgdG9hc3Q6ICh0ZXh0OiBzdHJpbmcsIGFjY2VudDogc3RyaW5nKSA9PiB2b2lkO1xuICBtYXRjaEZpbmlzaGVkOiAoKSA9PiB2b2lkO1xufVxuXG5jb25zdCBTVEFSVElOR19DQVNIID0gMTUwMDtcbmNvbnN0IFBBWURBWV9CQVNFID0gNDAwO1xuZXhwb3J0IGNvbnN0IE1BWF9ST1VORFMgPSAyMDtcblxuZXhwb3J0IGNsYXNzIEdhbWVFbmdpbmUgZXh0ZW5kcyBFdmVudEVtaXR0ZXI8RW5naW5lRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHBsYXllcnM6IFBsYXllclN0YXRlW10gPSBbXTtcbiAgcHVibGljIHByb3BlcnRpZXMgPSBuZXcgTWFwPG51bWJlciwgUHJvcGVydHlTdGF0ZT4oKTtcbiAgcHVibGljIGFjdGl2ZVBsYXllckluZGV4ID0gMDtcbiAgcHVibGljIHJvdW5kID0gMTtcbiAgcHVibGljIG1heFJvdW5kczogMjAgfCA0MCB8IDYwID0gMjA7XG4gIHB1YmxpYyByb3VuZFByZXNldDogUm91bmRQcmVzZXRJZCA9ICdiYXNpYyc7XG4gIHB1YmxpYyBib3REaWZmaWN1bHR5OiBCb3REaWZmaWN1bHR5ID0gJ25vcm1hbCc7XG4gIHB1YmxpYyBjdXJyZW50Q29uZmlnOiBHYW1lQ29uZmlnID0ge1xuICAgIG1vZGU6ICdib3RzJyxcbiAgICBib3RDb3VudDogMSxcbiAgICBsb2NhbFBsYXllckNvdW50OiAyLFxuICAgIHBsYXllckF2YXRhcjogJ2Nyb3duJyxcbiAgICBwbGF5ZXJDb2xvcjogJyNDMUZDMzInLFxuICAgIG1heFJvdW5kczogMjAsXG4gICAgcm91bmRQcmVzZXQ6ICdiYXNpYycsXG4gICAgYm90RGlmZmljdWx0eTogJ25vcm1hbCcsXG4gIH07XG4gIHB1YmxpYyBzbG93TW92ZW1lbnRzID0gZmFsc2U7XG4gIHB1YmxpYyBwaGFzZTogVHVyblBoYXNlID0gJ2F3YWl0X3JvbGwnO1xuICBwdWJsaWMgbGFzdERpY2U6IFtudW1iZXIsIG51bWJlcl0gPSBbMSwgMV07XG4gIHB1YmxpYyBhY3RpdmVFdmVudDogQWN0aXZlV29ybGRFdmVudCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgd2lsZGNhcmRSZXZlYWw6IFdpbGRjYXJkUmV2ZWFsUGF5bG9hZCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgbW9kYWw6IE1vZGFsUHJvbXB0IHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBsb2dzOiBMb2dFbnRyeVtdID0gW107XG4gIHB1YmxpYyBib3RTdGF0dXNCYW5uZXI6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgd2lubmVyOiBQbGF5ZXJTdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBsb2dTZXEgPSAxO1xuICBwcml2YXRlIHBoYXNlVGltZXIgPSAwO1xuICBwcml2YXRlIHBlbmRpbmdTdGVwcyA9IDA7XG4gIHByaXZhdGUgc3RlcENvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBib3RTZWNyZXRUaW1lciA9IDA7XG4gIHByaXZhdGUgcGVuZGluZ0JvdEFjdGlvbjogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLmluaXRFbXB0eUJvYXJkKCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRFbXB0eUJvYXJkKCk6IHZvaWQge1xuICAgIHRoaXMucHJvcGVydGllcy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgdCBvZiBCT0FSRF9USUxFUykge1xuICAgICAgaWYgKHQua2luZCA9PT0gJ3Byb3BlcnR5Jykge1xuICAgICAgICB0aGlzLnByb3BlcnRpZXMuc2V0KHQuaW5kZXgsIHtcbiAgICAgICAgICB0aWxlSW5kZXg6IHQuaW5kZXgsXG4gICAgICAgICAgb3duZXJJZDogbnVsbCxcbiAgICAgICAgICB0aWVyOiAwLFxuICAgICAgICAgIGNvSW52ZXN0b3JzOiBbXSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZShjb25maWc6IEdhbWVDb25maWcpOiB2b2lkIHtcbiAgICB0aGlzLmluaXRFbXB0eUJvYXJkKCk7XG4gICAgY29uc3QgbW9kZSA9IGNvbmZpZy5tb2RlID09PSAnbG9jYWwnID8gJ2xvY2FsJyA6ICdib3RzJztcbiAgICBjb25zdCBsb2NhbFBsYXllckNvdW50ID0gKGNvbmZpZy5sb2NhbFBsYXllckNvdW50ID09PSAzIHx8IGNvbmZpZy5sb2NhbFBsYXllckNvdW50ID09PSA0ID8gY29uZmlnLmxvY2FsUGxheWVyQ291bnQgOiAyKSBhcyAyIHwgMyB8IDQ7XG4gICAgdGhpcy5jdXJyZW50Q29uZmlnID0geyAuLi5jb25maWcsIG1vZGUsIGxvY2FsUGxheWVyQ291bnQgfTtcbiAgICB0aGlzLnJvdW5kID0gMTtcbiAgICB0aGlzLm1heFJvdW5kcyA9IGNvbmZpZy5tYXhSb3VuZHMgPz8gMjA7XG4gICAgdGhpcy5yb3VuZFByZXNldCA9IGNvbmZpZy5yb3VuZFByZXNldCA/PyAnYmFzaWMnO1xuICAgIHRoaXMuYm90RGlmZmljdWx0eSA9IGNvbmZpZy5ib3REaWZmaWN1bHR5ID8/ICh0aGlzLm1heFJvdW5kcyA9PT0gNjAgPyAnbWVkaXVtJyA6ICdub3JtYWwnKTtcbiAgICB0aGlzLmFjdGl2ZVBsYXllckluZGV4ID0gMDtcbiAgICB0aGlzLnBoYXNlID0gJ2F3YWl0X3JvbGwnO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHRoaXMud2lsZGNhcmRSZXZlYWwgPSBudWxsO1xuICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgIHRoaXMuYm90U3RhdHVzQmFubmVyID0gbnVsbDtcbiAgICB0aGlzLndpbm5lciA9IG51bGw7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmxvZ3MgPSBbXTtcbiAgICB0aGlzLnBlbmRpbmdTdGVwcyA9IDA7XG4gICAgdGhpcy5wZW5kaW5nQm90QWN0aW9uID0gbnVsbDtcblxuICAgIGNvbnN0IHJlbWFpbmluZ0F2YXRhcnMgPSBBVkFUQVJfT1BUSU9OUy5tYXAoKGEpID0+IGEuaWQpLmZpbHRlcigoaWQpID0+IGlkICE9PSBjb25maWcucGxheWVyQXZhdGFyKTtcbiAgICBjb25zdCByZW1haW5pbmdDb2xvcnMgPSBBQ0NFTlRfQ09MT1JTLm1hcCgoYykgPT4gYy5oZXgpLmZpbHRlcigoaGV4KSA9PiBoZXggIT09IGNvbmZpZy5wbGF5ZXJDb2xvcik7XG5cbiAgICBpZiAobW9kZSA9PT0gJ2xvY2FsJykge1xuICAgICAgY29uc3QgbG9jYWxzOiBQbGF5ZXJTdGF0ZVtdID0gW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdwbGF5ZXJfMScsXG4gICAgICAgICAgbmFtZTogJ1AxJyxcbiAgICAgICAgICBpc0h1bWFuOiB0cnVlLFxuICAgICAgICAgIGF2YXRhcjogY29uZmlnLnBsYXllckF2YXRhcixcbiAgICAgICAgICBjb2xvcjogY29uZmlnLnBsYXllckNvbG9yLFxuICAgICAgICAgIGNhc2g6IFNUQVJUSU5HX0NBU0gsXG4gICAgICAgICAgdGlsZUluZGV4OiAwLFxuICAgICAgICAgIGJhbmtydXB0OiBmYWxzZSxcbiAgICAgICAgICBwZXJrczogW10sXG4gICAgICAgICAgbGFwc0NvbXBsZXRlZDogMCxcbiAgICAgICAgfSxcbiAgICAgIF07XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IGxvY2FsUGxheWVyQ291bnQ7IGkrKykge1xuICAgICAgICBsb2NhbHMucHVzaCh7XG4gICAgICAgICAgaWQ6IGBwbGF5ZXJfJHtpICsgMX1gLFxuICAgICAgICAgIG5hbWU6IGBQJHtpICsgMX1gLFxuICAgICAgICAgIGlzSHVtYW46IHRydWUsXG4gICAgICAgICAgYXZhdGFyOiByZW1haW5pbmdBdmF0YXJzWyhpIC0gMSkgJSByZW1haW5pbmdBdmF0YXJzLmxlbmd0aF0gYXMgQXZhdGFySWQsXG4gICAgICAgICAgY29sb3I6IHJlbWFpbmluZ0NvbG9yc1soaSAtIDEpICUgcmVtYWluaW5nQ29sb3JzLmxlbmd0aF0sXG4gICAgICAgICAgY2FzaDogU1RBUlRJTkdfQ0FTSCxcbiAgICAgICAgICB0aWxlSW5kZXg6IDAsXG4gICAgICAgICAgYmFua3J1cHQ6IGZhbHNlLFxuICAgICAgICAgIHBlcmtzOiBbXSxcbiAgICAgICAgICBsYXBzQ29tcGxldGVkOiAwLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMucGxheWVycyA9IGxvY2FscztcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU29sbyB2cyBBSSBCb3RzXG4gICAgICBjb25zdCBodW1hbjogUGxheWVyU3RhdGUgPSB7XG4gICAgICAgIGlkOiAnaHVtYW4nLFxuICAgICAgICBuYW1lOiAnWU9VJyxcbiAgICAgICAgaXNIdW1hbjogdHJ1ZSxcbiAgICAgICAgYXZhdGFyOiBjb25maWcucGxheWVyQXZhdGFyLFxuICAgICAgICBjb2xvcjogY29uZmlnLnBsYXllckNvbG9yLFxuICAgICAgICBjYXNoOiBTVEFSVElOR19DQVNILFxuICAgICAgICB0aWxlSW5kZXg6IDAsXG4gICAgICAgIGJhbmtydXB0OiBmYWxzZSxcbiAgICAgICAgcGVya3M6IFtdLFxuICAgICAgICBsYXBzQ29tcGxldGVkOiAwLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgYm90czogUGxheWVyU3RhdGVbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb25maWcuYm90Q291bnQ7IGkrKykge1xuICAgICAgICBjb25zdCByb3N0ZXIgPSBCT1RfUk9TVEVSW2ldO1xuICAgICAgICBib3RzLnB1c2goe1xuICAgICAgICAgIGlkOiBgYm90XyR7aSArIDF9YCxcbiAgICAgICAgICBuYW1lOiByb3N0ZXIubmFtZSxcbiAgICAgICAgICBpc0h1bWFuOiBmYWxzZSxcbiAgICAgICAgICBhdmF0YXI6IHJlbWFpbmluZ0F2YXRhcnNbaSAlIHJlbWFpbmluZ0F2YXRhcnMubGVuZ3RoXSBhcyBBdmF0YXJJZCxcbiAgICAgICAgICBjb2xvcjogcmVtYWluaW5nQ29sb3JzW2kgJSByZW1haW5pbmdDb2xvcnMubGVuZ3RoXSxcbiAgICAgICAgICBwZXJzb25hbGl0eTogcm9zdGVyLnBlcnNvbmFsaXR5LFxuICAgICAgICAgIGNhc2g6IFNUQVJUSU5HX0NBU0gsXG4gICAgICAgICAgdGlsZUluZGV4OiAwLFxuICAgICAgICAgIGJhbmtydXB0OiBmYWxzZSxcbiAgICAgICAgICBwZXJrczogW10sXG4gICAgICAgICAgbGFwc0NvbXBsZXRlZDogMCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLnBsYXllcnMgPSBbaHVtYW4sIC4uLmJvdHNdO1xuICAgIH1cblxuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuXG4gICAgaWYgKG1vZGUgPT09ICdsb2NhbCcpIHtcbiAgICAgIHRoaXMuYWRkTG9nKGBMb2NhbCBNYXRjaCBzdGFydGVkISAke3RoaXMucGxheWVycy5sZW5ndGh9LVBsYXllciBQYXNzICYgUGxheSAoJHt0aGlzLm1heFJvdW5kc30gUm91bmRzKS5gLCAnI0MxRkMzMicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBtb2RlVGFnID0gdGhpcy5ib3REaWZmaWN1bHR5ID09PSAnbWVkaXVtJyA/IGAke3RoaXMubWF4Um91bmRzfSBSb3VuZHMgXHUwMEI3IE1lZGl1bSBCb3RzYCA6IGAke3RoaXMubWF4Um91bmRzfSBSb3VuZHNgO1xuICAgICAgdGhpcy5hZGRMb2coYE1hdGNoIHN0YXJ0ZWQhICR7Y29uZmlnLmJvdENvdW50ID09PSAxID8gJzF2MSBEdWVsJyA6IGAke3RoaXMucGxheWVycy5sZW5ndGh9LVBsYXllciBUeWNvb24gQ3VwYH0gKCR7bW9kZVRhZ30pLmAsICcjQzFGQzMyJyk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgncHJvcGVydGllc0NoYW5nZWQnKTtcbiAgICB0aGlzLmVtaXQoJ2NhbWVyYU1vZGUnLCAnb3ZlcnZpZXcnKTtcbiAgICB0aGlzLmVtaXQoJ2hpZ2hsaWdodFRpbGUnLCBudWxsKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGV4cG9ydFNhdmVTdGF0ZSgpOiBTYXZlZE1hdGNoU3RhdGUgfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBsYXllcnMubGVuZ3RoID09PSAwKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBpc0h1bWFuRGVjaXNpb24gPSB0aGlzLnBoYXNlID09PSAnZGVjaXNpb24nICYmIEJvb2xlYW4odGhpcy5hY3RpdmVQbGF5ZXI/LmlzSHVtYW4pO1xuICAgIHJldHVybiB7XG4gICAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgICAgc2F2ZWRBdDogRGF0ZS5ub3coKSxcbiAgICAgIGNvbmZpZzogeyAuLi50aGlzLmN1cnJlbnRDb25maWcgfSxcbiAgICAgIHBsYXllcnM6IHRoaXMucGxheWVycy5tYXAoKHApID0+ICh7IC4uLnAsIHBlcmtzOiBbLi4ucC5wZXJrc10gfSkpLFxuICAgICAgcHJvcGVydGllczogQXJyYXkuZnJvbSh0aGlzLnByb3BlcnRpZXMudmFsdWVzKCkpLm1hcCgocHIpID0+ICh7XG4gICAgICAgIC4uLnByLFxuICAgICAgICBjb0ludmVzdG9yczogWy4uLnByLmNvSW52ZXN0b3JzXSxcbiAgICAgIH0pKSxcbiAgICAgIGFjdGl2ZVBsYXllckluZGV4OiB0aGlzLmFjdGl2ZVBsYXllckluZGV4LFxuICAgICAgcm91bmQ6IHRoaXMucm91bmQsXG4gICAgICBtYXhSb3VuZHM6IHRoaXMubWF4Um91bmRzLFxuICAgICAgcm91bmRQcmVzZXQ6IHRoaXMucm91bmRQcmVzZXQsXG4gICAgICBib3REaWZmaWN1bHR5OiB0aGlzLmJvdERpZmZpY3VsdHksXG4gICAgICBsYXN0RGljZTogW3RoaXMubGFzdERpY2VbMF0sIHRoaXMubGFzdERpY2VbMV1dLFxuICAgICAgYWN0aXZlRXZlbnQ6IHRoaXMuYWN0aXZlRXZlbnQgPyB7IC4uLnRoaXMuYWN0aXZlRXZlbnQgfSA6IG51bGwsXG4gICAgICBwaGFzZTogaXNIdW1hbkRlY2lzaW9uID8gJ2RlY2lzaW9uJyA6ICdhd2FpdF9yb2xsJyxcbiAgICAgIG1vZGFsOiBpc0h1bWFuRGVjaXNpb24gJiYgdGhpcy5tb2RhbCA/IHN0cnVjdHVyZWRDbG9uZSh0aGlzLm1vZGFsKSA6IG51bGwsXG4gICAgICB3aWxkY2FyZFJldmVhbDogaXNIdW1hbkRlY2lzaW9uICYmIHRoaXMud2lsZGNhcmRSZXZlYWwgPyB7IC4uLnRoaXMud2lsZGNhcmRSZXZlYWwgfSA6IG51bGwsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0b3JlU2F2ZWRHYW1lKHNhdmVkOiBTYXZlZE1hdGNoU3RhdGUpOiBib29sZWFuIHtcbiAgICBpZiAoIXNhdmVkIHx8IHNhdmVkLnNjaGVtYVZlcnNpb24gIT09IDEgfHwgIUFycmF5LmlzQXJyYXkoc2F2ZWQucGxheWVycykgfHwgc2F2ZWQucGxheWVycy5sZW5ndGggPCAyKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5pbml0RW1wdHlCb2FyZCgpO1xuICAgIGNvbnN0IHZhbGlkTWF4Um91bmRzOiAyMCB8IDQwIHwgNjAgPVxuICAgICAgc2F2ZWQubWF4Um91bmRzID09PSA2MCA/IDYwIDogc2F2ZWQubWF4Um91bmRzID09PSA0MCA/IDQwIDogMjA7XG4gICAgY29uc3QgdmFsaWRQcmVzZXQ6IFJvdW5kUHJlc2V0SWQgPVxuICAgICAgc2F2ZWQucm91bmRQcmVzZXQgPT09ICdwcm8nIHx8IHNhdmVkLnJvdW5kUHJlc2V0ID09PSAnYnVzaW5lc3NtYW4nID8gc2F2ZWQucm91bmRQcmVzZXQgOiAnYmFzaWMnO1xuICAgIGNvbnN0IHZhbGlkRGlmZjogQm90RGlmZmljdWx0eSA9XG4gICAgICBzYXZlZC5ib3REaWZmaWN1bHR5ID09PSAnbWVkaXVtJyA/ICdtZWRpdW0nIDogdmFsaWRNYXhSb3VuZHMgPT09IDYwID8gJ21lZGl1bScgOiAnbm9ybWFsJztcblxuICAgIHRoaXMubWF4Um91bmRzID0gdmFsaWRNYXhSb3VuZHM7XG4gICAgdGhpcy5yb3VuZFByZXNldCA9IHZhbGlkUHJlc2V0O1xuICAgIHRoaXMuYm90RGlmZmljdWx0eSA9IHZhbGlkRGlmZjtcbiAgICB0aGlzLnJvdW5kID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkLnJvdW5kKSA/IE1hdGgubWF4KDEsIE1hdGgubWluKHZhbGlkTWF4Um91bmRzLCBNYXRoLmZsb29yKHNhdmVkLnJvdW5kKSkpIDogMTtcblxuICAgIGNvbnN0IHZhbGlkUGVya0lkcyA9IG5ldyBTZXQ8UGVya0lkPihQRVJLUy5tYXAoKHBrKSA9PiBway5pZCkpO1xuICAgIHRoaXMucGxheWVycyA9IHNhdmVkLnBsYXllcnMubWFwKChwKSA9PiAoe1xuICAgICAgaWQ6IFN0cmluZyhwLmlkKSxcbiAgICAgIG5hbWU6IFN0cmluZyhwLm5hbWUpLFxuICAgICAgaXNIdW1hbjogQm9vbGVhbihwLmlzSHVtYW4pLFxuICAgICAgYXZhdGFyOiBBVkFUQVJfT1BUSU9OUy5zb21lKChhKSA9PiBhLmlkID09PSBwLmF2YXRhcikgPyBwLmF2YXRhciA6ICdjcm93bicsXG4gICAgICBjb2xvcjogdHlwZW9mIHAuY29sb3IgPT09ICdzdHJpbmcnID8gcC5jb2xvciA6ICcjQzFGQzMyJyxcbiAgICAgIHBlcnNvbmFsaXR5OiBwLnBlcnNvbmFsaXR5LFxuICAgICAgY2FzaDogTnVtYmVyLmlzRmluaXRlKHAuY2FzaCkgPyBNYXRoLnJvdW5kKHAuY2FzaCkgOiBTVEFSVElOR19DQVNILFxuICAgICAgdGlsZUluZGV4OiBOdW1iZXIuaXNGaW5pdGUocC50aWxlSW5kZXgpXG4gICAgICAgID8gKChNYXRoLmZsb29yKHAudGlsZUluZGV4KSAlIEJPQVJEX1RJTEVTLmxlbmd0aCkgKyBCT0FSRF9USUxFUy5sZW5ndGgpICUgQk9BUkRfVElMRVMubGVuZ3RoXG4gICAgICAgIDogMCxcbiAgICAgIGJhbmtydXB0OiBCb29sZWFuKHAuYmFua3J1cHQpLFxuICAgICAgcGVya3M6IEFycmF5LmlzQXJyYXkocC5wZXJrcykgPyBwLnBlcmtzLmZpbHRlcigocGspOiBwayBpcyBQZXJrSWQgPT4gdmFsaWRQZXJrSWRzLmhhcyhwaykpIDogW10sXG4gICAgICBsYXBzQ29tcGxldGVkOiBOdW1iZXIuaXNGaW5pdGUocC5sYXBzQ29tcGxldGVkKSA/IE1hdGgubWF4KDAsIE1hdGguZmxvb3IocC5sYXBzQ29tcGxldGVkKSkgOiAwLFxuICAgIH0pKTtcblxuICAgIGNvbnN0IHZhbGlkUGxheWVySWRzID0gbmV3IFNldCh0aGlzLnBsYXllcnMubWFwKChwKSA9PiBwLmlkKSk7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoc2F2ZWQucHJvcGVydGllcykpIHtcbiAgICAgIGZvciAoY29uc3QgcHIgb2Ygc2F2ZWQucHJvcGVydGllcykge1xuICAgICAgICBjb25zdCBzbG90ID0gdGhpcy5wcm9wZXJ0aWVzLmdldChwci50aWxlSW5kZXgpO1xuICAgICAgICBpZiAoIXNsb3QpIGNvbnRpbnVlO1xuICAgICAgICBzbG90Lm93bmVySWQgPSB0eXBlb2YgcHIub3duZXJJZCA9PT0gJ3N0cmluZycgJiYgdmFsaWRQbGF5ZXJJZHMuaGFzKHByLm93bmVySWQpID8gcHIub3duZXJJZCA6IG51bGw7XG4gICAgICAgIHNsb3QudGllciA9IHByLnRpZXIgPT09IDEgfHwgcHIudGllciA9PT0gMiB8fCBwci50aWVyID09PSAzID8gcHIudGllciA6IDA7XG4gICAgICAgIHNsb3QuY29JbnZlc3RvcnMgPSBBcnJheS5pc0FycmF5KHByLmNvSW52ZXN0b3JzKVxuICAgICAgICAgID8gcHIuY29JbnZlc3RvcnMuZmlsdGVyKChpZCk6IGlkIGlzIHN0cmluZyA9PiB0eXBlb2YgaWQgPT09ICdzdHJpbmcnICYmIHZhbGlkUGxheWVySWRzLmhhcyhpZCkpXG4gICAgICAgICAgOiBbXTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBhY3RpdmVJZHggPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWQuYWN0aXZlUGxheWVySW5kZXgpXG4gICAgICA/IE1hdGgubWF4KDAsIE1hdGgubWluKHRoaXMucGxheWVycy5sZW5ndGggLSAxLCBNYXRoLmZsb29yKHNhdmVkLmFjdGl2ZVBsYXllckluZGV4KSkpXG4gICAgICA6IDA7XG4gICAgdGhpcy5hY3RpdmVQbGF5ZXJJbmRleCA9IGFjdGl2ZUlkeDtcbiAgICBjb25zdCBpbmZlcnJlZE1vZGUgPSBzYXZlZC5jb25maWc/Lm1vZGUgPT09ICdsb2NhbCcgfHwgdGhpcy5wbGF5ZXJzLmV2ZXJ5KChwKSA9PiBwLmlzSHVtYW4pID8gJ2xvY2FsJyA6ICdib3RzJztcbiAgICBjb25zdCBpbmZlcnJlZExvY2FsQ291bnQgPSBNYXRoLm1heCgyLCBNYXRoLm1pbig0LCB0aGlzLnBsYXllcnMubGVuZ3RoKSkgYXMgMiB8IDMgfCA0O1xuICAgIHRoaXMuY3VycmVudENvbmZpZyA9IHtcbiAgICAgIG1vZGU6IGluZmVycmVkTW9kZSxcbiAgICAgIGJvdENvdW50OiBNYXRoLm1heCgxLCBNYXRoLm1pbigzLCB0aGlzLnBsYXllcnMubGVuZ3RoIC0gMSkpIGFzIDEgfCAyIHwgMyxcbiAgICAgIGxvY2FsUGxheWVyQ291bnQ6IHNhdmVkLmNvbmZpZz8ubG9jYWxQbGF5ZXJDb3VudCA/PyBpbmZlcnJlZExvY2FsQ291bnQsXG4gICAgICBwbGF5ZXJBdmF0YXI6IHRoaXMucGxheWVyc1swXT8uYXZhdGFyID8/ICdjcm93bicsXG4gICAgICBwbGF5ZXJDb2xvcjogdGhpcy5wbGF5ZXJzWzBdPy5jb2xvciA/PyAnI0MxRkMzMicsXG4gICAgICBtYXhSb3VuZHM6IHZhbGlkTWF4Um91bmRzLFxuICAgICAgcm91bmRQcmVzZXQ6IHZhbGlkUHJlc2V0LFxuICAgICAgYm90RGlmZmljdWx0eTogdmFsaWREaWZmLFxuICAgIH07XG5cbiAgICB0aGlzLmxhc3REaWNlID1cbiAgICAgIEFycmF5LmlzQXJyYXkoc2F2ZWQubGFzdERpY2UpICYmIHNhdmVkLmxhc3REaWNlLmxlbmd0aCA9PT0gMlxuICAgICAgICA/IFtcbiAgICAgICAgICAgIE1hdGgubWF4KDEsIE1hdGgubWluKDYsIE51bWJlcihzYXZlZC5sYXN0RGljZVswXSkgfHwgMSkpLFxuICAgICAgICAgICAgTWF0aC5tYXgoMSwgTWF0aC5taW4oNiwgTnVtYmVyKHNhdmVkLmxhc3REaWNlWzFdKSB8fCAxKSksXG4gICAgICAgICAgXVxuICAgICAgICA6IFsxLCAxXTtcbiAgICBjb25zdCB2YWxpZEV2ZW50czogV2lsZGNhcmRFdmVudElkW10gPSBbJ21hcmtldF9jcmFzaCcsICd0YXhfYXVkaXQnLCAnYmxvY2thZGVfcmlvdCcsICduZW9uX2Jvb20nXTtcbiAgICB0aGlzLmFjdGl2ZUV2ZW50ID1cbiAgICAgIHNhdmVkLmFjdGl2ZUV2ZW50ICYmXG4gICAgICB2YWxpZEV2ZW50cy5pbmNsdWRlcyhzYXZlZC5hY3RpdmVFdmVudC5pZCkgJiZcbiAgICAgIHR5cGVvZiBzYXZlZC5hY3RpdmVFdmVudC5uYW1lID09PSAnc3RyaW5nJyAmJlxuICAgICAgTnVtYmVyLmlzRmluaXRlKHNhdmVkLmFjdGl2ZUV2ZW50LnR1cm5zTGVmdCkgJiZcbiAgICAgIHNhdmVkLmFjdGl2ZUV2ZW50LnR1cm5zTGVmdCA+IDBcbiAgICAgICAgPyB7XG4gICAgICAgICAgICAuLi5zYXZlZC5hY3RpdmVFdmVudCxcbiAgICAgICAgICAgIHR1cm5zTGVmdDogTWF0aC5tYXgoMSwgTWF0aC5taW4oNSwgTWF0aC5mbG9vcihzYXZlZC5hY3RpdmVFdmVudC50dXJuc0xlZnQpKSksXG4gICAgICAgICAgfVxuICAgICAgICA6IG51bGw7XG4gICAgdGhpcy53aW5uZXIgPSBudWxsO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5ib3RTdGF0dXNCYW5uZXIgPSBudWxsO1xuICAgIHRoaXMucGVuZGluZ1N0ZXBzID0gMDtcbiAgICB0aGlzLnBlbmRpbmdCb3RBY3Rpb24gPSBudWxsO1xuICAgIHRoaXMubG9ncyA9IFtdO1xuXG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5hY3RpdmVQbGF5ZXI7XG4gICAgaWYgKHNhdmVkLnBoYXNlID09PSAnZGVjaXNpb24nICYmIGFjdGl2ZT8uaXNIdW1hbiAmJiAoc2F2ZWQubW9kYWwgfHwgc2F2ZWQud2lsZGNhcmRSZXZlYWwpKSB7XG4gICAgICB0aGlzLnBoYXNlID0gJ2RlY2lzaW9uJztcbiAgICAgIHRoaXMubW9kYWwgPSBzYXZlZC5tb2RhbCA/IHN0cnVjdHVyZWRDbG9uZShzYXZlZC5tb2RhbCkgOiBudWxsO1xuICAgICAgdGhpcy53aWxkY2FyZFJldmVhbCA9IHNhdmVkLndpbGRjYXJkUmV2ZWFsID8geyAuLi5zYXZlZC53aWxkY2FyZFJldmVhbCB9IDogbnVsbDtcbiAgICAgIHRoaXMucGhhc2VUaW1lciA9IDA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnYXdhaXRfcm9sbCc7XG4gICAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICAgIHRoaXMud2lsZGNhcmRSZXZlYWwgPSBudWxsO1xuICAgICAgdGhpcy5waGFzZVRpbWVyID0gYWN0aXZlPy5pc0h1bWFuID8gMCA6IDAuNztcbiAgICB9XG5cbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmFkZExvZyhgUmVzdW1lZCBtYXRjaCBhdCBSb3VuZCAke3RoaXMucm91bmR9LyR7dGhpcy5tYXhSb3VuZHN9IWAsICcjQzFGQzMyJyk7XG4gICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgIHRoaXMuZW1pdCgnY2FtZXJhTW9kZScsICdvdmVydmlldycpO1xuICAgIHRoaXMuZW1pdCgnaGlnaGxpZ2h0VGlsZScsIG51bGwpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmV0dXJuVG9UaXRsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICd0aXRsZSc7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICB0aGlzLndpbGRjYXJkUmV2ZWFsID0gbnVsbDtcbiAgICB0aGlzLmJvdFN0YXR1c0Jhbm5lciA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdjYW1lcmFNb2RlJywgJ3RpdGxlJyk7XG4gICAgdGhpcy5lbWl0KCdoaWdobGlnaHRUaWxlJywgbnVsbCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgYWN0aXZlUGxheWVyKCk6IFBsYXllclN0YXRlIHtcbiAgICByZXR1cm4gdGhpcy5wbGF5ZXJzW3RoaXMuYWN0aXZlUGxheWVySW5kZXhdID8/IHRoaXMucGxheWVyc1swXTtcbiAgfVxuXG4gIHB1YmxpYyBnZXQgaXNMb2NhbE11bHRpcGxheWVyKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmN1cnJlbnRDb25maWcubW9kZSA9PT0gJ2xvY2FsJyB8fCAodGhpcy5wbGF5ZXJzLmxlbmd0aCA+PSAyICYmIHRoaXMucGxheWVycy5ldmVyeSgocCkgPT4gcC5pc0h1bWFuKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0IGh1bWFuUGxheWVyKCk6IFBsYXllclN0YXRlIHwgdW5kZWZpbmVkIHtcbiAgICBjb25zdCBhY3RpdmUgPSB0aGlzLmFjdGl2ZVBsYXllcjtcbiAgICBpZiAoYWN0aXZlPy5pc0h1bWFuKSByZXR1cm4gYWN0aXZlO1xuICAgIHJldHVybiB0aGlzLnBsYXllcnMuZmluZCgocCkgPT4gcC5pc0h1bWFuKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRPd25lZFByb3BlcnRpZXMocGxheWVySWQ6IHN0cmluZyk6IFByb3BlcnR5U3RhdGVbXSB7XG4gICAgY29uc3Qgb3V0OiBQcm9wZXJ0eVN0YXRlW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wcm9wZXJ0aWVzLnZhbHVlcygpKSB7XG4gICAgICBpZiAocC5vd25lcklkID09PSBwbGF5ZXJJZCkgb3V0LnB1c2gocCk7XG4gICAgfVxuICAgIHJldHVybiBvdXQ7XG4gIH1cblxuICBwdWJsaWMgZ2V0T3duZWREaXN0cmljdHMocGxheWVySWQ6IHN0cmluZyk6IERpc3RyaWN0SWRbXSB7XG4gICAgY29uc3Qgb3duZWQ6IERpc3RyaWN0SWRbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgZCBvZiBPYmplY3QudmFsdWVzKERJU1RSSUNUUykpIHtcbiAgICAgIGNvbnN0IGFsbE93bmVkID0gZC5wcm9wZXJ0eUluZGljZXMuZXZlcnkoKGlkeCkgPT4gdGhpcy5wcm9wZXJ0aWVzLmdldChpZHgpPy5vd25lcklkID09PSBwbGF5ZXJJZCk7XG4gICAgICBpZiAoYWxsT3duZWQpIG93bmVkLnB1c2goZC5pZCk7XG4gICAgfVxuICAgIHJldHVybiBvd25lZDtcbiAgfVxuXG4gIHB1YmxpYyBnZXROZXRXb3J0aChwbGF5ZXI6IFBsYXllclN0YXRlKTogbnVtYmVyIHtcbiAgICBsZXQgdG90YWwgPSBwbGF5ZXIuY2FzaDtcbiAgICBmb3IgKGNvbnN0IHByb3Agb2YgdGhpcy5wcm9wZXJ0aWVzLnZhbHVlcygpKSB7XG4gICAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1twcm9wLnRpbGVJbmRleF07XG4gICAgICBpZiAocHJvcC5vd25lcklkID09PSBwbGF5ZXIuaWQpIHtcbiAgICAgICAgY29uc3QgYmFzZSA9IGRlZi5wcmljZSA/PyAwO1xuICAgICAgICBjb25zdCB1cGcgPSAoZGVmLnVwZ3JhZGVDb3N0ID8/IDApICogcHJvcC50aWVyO1xuICAgICAgICB0b3RhbCArPSBiYXNlICsgdXBnO1xuICAgICAgfVxuICAgICAgaWYgKHByb3AuY29JbnZlc3RvcnMuaW5jbHVkZXMocGxheWVyLmlkKSkge1xuICAgICAgICB0b3RhbCArPSBNYXRoLnJvdW5kKCgoZGVmLnByaWNlID8/IDApICsgKGRlZi51cGdyYWRlQ29zdCA/PyAwKSAqIDMpICogMC40KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIE1hdGgucm91bmQodG90YWwpO1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZVByaWNlKHRpbGVJbmRleDogbnVtYmVyKTogbnVtYmVyIHtcbiAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1t0aWxlSW5kZXhdO1xuICAgIGxldCBwcmljZSA9IGRlZi5wcmljZSA/PyAyMDA7XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQ/LmlkID09PSAnbWFya2V0X2NyYXNoJykge1xuICAgICAgcHJpY2UgPSBNYXRoLnJvdW5kKHByaWNlICogMC43KTtcbiAgICB9XG4gICAgcmV0dXJuIHByaWNlO1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZVVwZ3JhZGVDb3N0KHRpbGVJbmRleDogbnVtYmVyLCBwbGF5ZXI6IFBsYXllclN0YXRlKTogbnVtYmVyIHtcbiAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1t0aWxlSW5kZXhdO1xuICAgIGxldCBjb3N0ID0gZGVmLnVwZ3JhZGVDb3N0ID8/IDE1MDtcbiAgICBpZiAocGxheWVyLnBlcmtzLmluY2x1ZGVzKCdyZW5vdmF0aW9uX2NvdXBvbicpKSB7XG4gICAgICBjb3N0ID0gTWF0aC5yb3VuZChjb3N0ICogMC43NSk7XG4gICAgfVxuICAgIHJldHVybiBjb3N0O1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZVJlbnQodGlsZUluZGV4OiBudW1iZXIpOiBudW1iZXIge1xuICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3RpbGVJbmRleF07XG4gICAgY29uc3QgcHJvcCA9IHRoaXMucHJvcGVydGllcy5nZXQodGlsZUluZGV4KTtcbiAgICBpZiAoIWRlZi5iYXNlUmVudCB8fCAhcHJvcCB8fCAhcHJvcC5vd25lcklkKSByZXR1cm4gMDtcblxuICAgIC8vIEJsb2NrYWRlIFJpb3QgZnJlZXplcyB0b2xscyBvbiB0aGUgdGFyZ2V0IGRpc3RyaWN0XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQ/LmlkID09PSAnYmxvY2thZGVfcmlvdCcgJiYgdGhpcy5hY3RpdmVFdmVudC50YXJnZXREaXN0cmljdCA9PT0gZGVmLmRpc3RyaWN0KSB7XG4gICAgICByZXR1cm4gMDtcbiAgICB9XG5cbiAgICBsZXQgcmVudCA9IGRlZi5iYXNlUmVudCAqIFRJRVJfUkVOVF9NVUxUW3Byb3AudGllcl07XG4gICAgLy8gRnVsbCBkaXN0cmljdCBib251cyBhZGRzICsyNSUgcmVudCBwb3dlclxuICAgIGlmIChkZWYuZGlzdHJpY3QgJiYgdGhpcy5nZXRPd25lZERpc3RyaWN0cyhwcm9wLm93bmVySWQpLmluY2x1ZGVzKGRlZi5kaXN0cmljdCkpIHtcbiAgICAgIHJlbnQgKj0gMS4yNTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQ/LmlkID09PSAnbWFya2V0X2NyYXNoJykge1xuICAgICAgcmVudCAqPSAwLjc7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFjdGl2ZUV2ZW50Py5pZCA9PT0gJ25lb25fYm9vbScgJiYgdGhpcy5hY3RpdmVFdmVudC50YXJnZXREaXN0cmljdCA9PT0gZGVmLmRpc3RyaWN0KSB7XG4gICAgICByZW50ICo9IDEuNDtcbiAgICB9XG4gICAgcmV0dXJuIE1hdGgucm91bmQocmVudCk7XG4gIH1cblxuICBwdWJsaWMgYWRkTG9nKHRleHQ6IHN0cmluZywgYWNjZW50ID0gJyNGRkZGRkYnKTogdm9pZCB7XG4gICAgdGhpcy5sb2dzLnVuc2hpZnQoeyBpZDogdGhpcy5sb2dTZXErKywgdGV4dCwgYWNjZW50IH0pO1xuICAgIHdoaWxlICh0aGlzLmxvZ3MubGVuZ3RoID4gMykgdGhpcy5sb2dzLnBvcCgpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCB0ZXh0LCBhY2NlbnQpO1xuICB9XG5cbiAgcHVibGljIHJvbGxEaWNlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdhd2FpdF9yb2xsJykgcmV0dXJuO1xuICAgIGNvbnN0IHAgPSB0aGlzLmFjdGl2ZVBsYXllcjtcbiAgICBpZiAoIXAgfHwgcC5iYW5rcnVwdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgY29uc3QgZDEgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNik7XG4gICAgY29uc3QgZDIgPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNik7XG4gICAgdGhpcy5sYXN0RGljZSA9IFtkMSwgZDJdO1xuICAgIHRoaXMucGVuZGluZ1N0ZXBzID0gZDEgKyBkMjtcbiAgICB0aGlzLnBoYXNlID0gJ3JvbGxpbmcnO1xuICAgIHRoaXMucGhhc2VUaW1lciA9IDAuOTA7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdkaWNlJyk7XG4gICAgdGhpcy5lbWl0KCdkaWNlUm9sbGVkJywgZDEsIGQyKTtcbiAgICB0aGlzLmVtaXQoJ2NhbWVyYU1vZGUnLCAnb3ZlcnZpZXcnKTtcbiAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IHJvbGxlZCAke2QxfSArICR7ZDJ9ID0gJHtkMSArIGQyfSFgLCBwLmNvbG9yKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmICh0aGlzLnBoYXNlID09PSAncm9sbGluZycpIHtcbiAgICAgIHRoaXMucGhhc2VUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnBoYXNlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnBoYXNlID0gJ21vdmluZyc7XG4gICAgICAgIHRoaXMuc3RlcENvb2xkb3duID0gMC4wNjtcbiAgICAgICAgLy8gWm9vbSBjYW1lcmEgc21vb3RobHkgb250byBhY3RpdmUgbW92aW5nIHRva2VuIVxuICAgICAgICB0aGlzLmVtaXQoJ2NhbWVyYU1vZGUnLCAnZm9sbG93JywgdGhpcy5hY3RpdmVQbGF5ZXIuaWQpO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBoYXNlID09PSAnbW92aW5nJykge1xuICAgICAgdGhpcy5zdGVwQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGhpcy5zdGVwQ29vbGRvd24gPD0gMCkge1xuICAgICAgICBpZiAodGhpcy5wZW5kaW5nU3RlcHMgPiAwKSB7XG4gICAgICAgICAgdGhpcy5zdGVwT25lVGlsZSgpO1xuICAgICAgICAgIHRoaXMucGVuZGluZ1N0ZXBzLS07XG4gICAgICAgICAgdGhpcy5zdGVwQ29vbGRvd24gPSB0aGlzLnNsb3dNb3ZlbWVudHMgPyAwLjU4IDogMC4yODtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLm9uTGFuZGVkT25UaWxlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2JvdF90aGlua2luZycpIHtcbiAgICAgIHRoaXMuYm90U2VjcmV0VGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5ib3RTZWNyZXRUaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IGZuID0gdGhpcy5wZW5kaW5nQm90QWN0aW9uO1xuICAgICAgICB0aGlzLnBlbmRpbmdCb3RBY3Rpb24gPSBudWxsO1xuICAgICAgICB0aGlzLmJvdFN0YXR1c0Jhbm5lciA9IG51bGw7XG4gICAgICAgIGlmIChmbikgZm4oKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2V2ZW50X2Jhbm5lcicpIHtcbiAgICAgIHRoaXMucGhhc2VUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnBoYXNlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICAgICAgdGhpcy53aWxkY2FyZFJldmVhbCA9IG51bGw7XG4gICAgICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBBdXRvLXJvbGwgZm9yIGJvdHMgd2hlbiBpdCdzIHRoZWlyIHR1cm5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2F3YWl0X3JvbGwnICYmICF0aGlzLmFjdGl2ZVBsYXllci5pc0h1bWFuKSB7XG4gICAgICB0aGlzLnBoYXNlVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5waGFzZVRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5yb2xsRGljZSgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcE9uZVRpbGUoKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMuYWN0aXZlUGxheWVyO1xuICAgIGNvbnN0IHByZXZUaWxlID0gcC50aWxlSW5kZXg7XG4gICAgcC50aWxlSW5kZXggPSAocC50aWxlSW5kZXggKyAxKSAlIEJPQVJEX1RJTEVTLmxlbmd0aDtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2hvcCcpO1xuICAgIHRoaXMuZW1pdCgndG9rZW5Ib3AnLCBwLmlkLCBwLnRpbGVJbmRleCwgdGhpcy5hY3RpdmVQbGF5ZXJJbmRleCwgdGhpcy5wbGF5ZXJzLmxlbmd0aCk7XG5cbiAgICAvLyBQYXNzZWQgU3RhcnQgLyBQYXlkYXkgUGxhemEhXG4gICAgaWYgKHAudGlsZUluZGV4ID09PSAwICYmIHByZXZUaWxlICE9PSAwKSB7XG4gICAgICBwLmxhcHNDb21wbGV0ZWQrKztcbiAgICAgIGNvbnN0IG93bmVkRGlzdHJpY3RzID0gdGhpcy5nZXRPd25lZERpc3RyaWN0cyhwLmlkKS5sZW5ndGg7XG4gICAgICBjb25zdCByYXRlUGVyRGlzdHJpY3QgPSBwLnBlcmtzLmluY2x1ZGVzKCdkaXN0cmljdF9tYWduYXRlJykgPyAwLjA3NSA6IDAuMDU7XG4gICAgICBjb25zdCBkaXN0cmljdEJvbnVzID0gTWF0aC5yb3VuZCh0aGlzLmdldE5ldFdvcnRoKHApICogb3duZWREaXN0cmljdHMgKiByYXRlUGVyRGlzdHJpY3QpO1xuICAgICAgY29uc3QgdG90YWxQYXkgPSBQQVlEQVlfQkFTRSArIGRpc3RyaWN0Qm9udXM7XG4gICAgICBwLmNhc2ggKz0gdG90YWxQYXk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXNoJyk7XG4gICAgICBpZiAob3duZWREaXN0cmljdHMgPiAwKSB7XG4gICAgICAgIHRoaXMuYWRkTG9nKGAke3AubmFtZX0gcGFzc2VkIFBheWRheSEgKyQke1BBWURBWV9CQVNFfSArICQke2Rpc3RyaWN0Qm9udXN9ICgke293bmVkRGlzdHJpY3RzfXggRGlzdHJpY3QgQm9udXMpIWAsICcjQzFGQzMyJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IHBhc3NlZCBQYXlkYXkgUGxhemEhICskJHtQQVlEQVlfQkFTRX1gLCAnI0MxRkMzMicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFBhc3MtQnkgVG9sbCBwZXJrIGNoZWNrIHdoZW4gaG9wcGluZyBwYXN0IGFuIHVwZ3JhZGVkIHJpdmFsIHByb3BlcnR5IChub3QgZmluYWwgdGlsZSlcbiAgICBpZiAodGhpcy5wZW5kaW5nU3RlcHMgPiAxKSB7XG4gICAgICBjb25zdCBwcm9wID0gdGhpcy5wcm9wZXJ0aWVzLmdldChwLnRpbGVJbmRleCk7XG4gICAgICBpZiAocHJvcCAmJiBwcm9wLm93bmVySWQgJiYgcHJvcC5vd25lcklkICE9PSBwLmlkICYmIHByb3AudGllciA+IDApIHtcbiAgICAgICAgY29uc3Qgb3duZXIgPSB0aGlzLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gcHJvcC5vd25lcklkICYmICFvLmJhbmtydXB0KTtcbiAgICAgICAgaWYgKG93bmVyICYmIG93bmVyLnBlcmtzLmluY2x1ZGVzKCdwYXNzX2J5X3RvbGwnKSkge1xuICAgICAgICAgIGNvbnN0IHRvbGwgPSBNYXRoLm1heCg4LCBNYXRoLnJvdW5kKHRoaXMuZ2V0TmV0V29ydGgocCkgKiAwLjAwMykpO1xuICAgICAgICAgIHAuY2FzaCAtPSB0b2xsO1xuICAgICAgICAgIG93bmVyLmNhc2ggKz0gdG9sbDtcbiAgICAgICAgICB0aGlzLmFkZExvZyhgUGFzcy1CeSBUb2xsICgwLjMlKTogJHtwLm5hbWV9IHBhaWQgJCR7dG9sbH0gdG8gJHtvd25lci5uYW1lfWAsICcjN0U1MEI1Jyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBvbkxhbmRlZE9uVGlsZSgpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5hY3RpdmVQbGF5ZXI7XG4gICAgY29uc3QgdGlsZSA9IEJPQVJEX1RJTEVTW3AudGlsZUluZGV4XTtcblxuICAgIC8vIENoZWNrIExhbmRpbmcgVGl0aGUgcGVyayBmb3IgYW55IHJpdmFsIHdobyBvd25zIGEgcHJvcGVydHkgb24gb3IgYWRqYWNlbnQgdG8gdGhpcyB0aWxlXG4gICAgdGhpcy50cmlnZ2VyTGFuZGluZ1RpdGhlKHAsIHRpbGUuaW5kZXgpO1xuXG4gICAgaWYgKHRpbGUua2luZCA9PT0gJ3N0YXJ0Jykge1xuICAgICAgcC5jYXNoICs9IDE1MDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Nhc2gnKTtcbiAgICAgIHRoaXMuYWRkTG9nKGAke3AubmFtZX0gbGFuZGVkIGRpcmVjdGx5IG9uIFBheWRheSBQbGF6YSEgRXh0cmEgKyQxNTAhYCwgJyNDMUZDMzInKTtcbiAgICAgIHRoaXMuZmluaXNoQWN0aW9uQnJpZWYoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5raW5kID09PSAnbG91bmdlJykge1xuICAgICAgcC5jYXNoICs9IDE1MDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Nhc2gnKTtcbiAgICAgIHRoaXMuYWRkTG9nKGAke3AubmFtZX0gY2hpbGxlZCBhdCBTa2V0Y2ggTG91bmdlISArJDE1MCBTdHJlZXQgR3JhbnQuYCwgJyNGRkZGRkYnKTtcbiAgICAgIHRoaXMuZmluaXNoQWN0aW9uQnJpZWYoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5raW5kID09PSAnbWFya2V0Jykge1xuICAgICAgY29uc3QgYm9udXMgPSAyMDA7XG4gICAgICBwLmNhc2ggKz0gYm9udXM7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjYXNoJyk7XG4gICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IGhpdCBNYXJrZXQgSHViISArJCR7Ym9udXN9IERpdmlkZW5kLmAsICcjQzFGQzMyJyk7XG4gICAgICB0aGlzLmZpbmlzaEFjdGlvbkJyaWVmKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRpbGUua2luZCA9PT0gJ3RheCcpIHtcbiAgICAgIGNvbnN0IHJhdGUgPSBwLnBlcmtzLmluY2x1ZGVzKCdhdWRpdF9zaGllbGQnKSA/IDAuMDQgOiAwLjA4O1xuICAgICAgY29uc3QgZmVlID0gTWF0aC5tYXgoNDAsIE1hdGgucm91bmQoTWF0aC5tYXgoMCwgcC5jYXNoKSAqIHJhdGUpKTtcbiAgICAgIHAuY2FzaCAtPSBmZWU7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdldmVudCcpO1xuICAgICAgdGhpcy5hZGRMb2coYFRheCBBdWRpdCEgJHtwLm5hbWV9IHBhaWQgJCR7ZmVlfSAoJHtNYXRoLnJvdW5kKHJhdGUgKiAxMDApfSUpLmAsICcjRkY1RTlDJyk7XG4gICAgICB0aGlzLmNoZWNrQmFua3J1cHRjeShwKTtcbiAgICAgIHRoaXMuZmluaXNoQWN0aW9uQnJpZWYoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGlsZS5raW5kID09PSAnZXZlbnQnKSB7XG4gICAgICB0aGlzLnRyaWdnZXJXaWxkY2FyZEV2ZW50KHApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aWxlLmtpbmQgPT09ICdwZXJrJykge1xuICAgICAgdGhpcy50cmlnZ2VyUGVya0xhYihwKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQcm9wZXJ0eSB0aWxlXG4gICAgY29uc3QgcHJvcCA9IHRoaXMucHJvcGVydGllcy5nZXQodGlsZS5pbmRleCkhO1xuICAgIGlmICghcHJvcC5vd25lcklkKSB7XG4gICAgICBpZiAocC5pc0h1bWFuKSB7XG4gICAgICAgIHRoaXMucGhhc2UgPSAnZGVjaXNpb24nO1xuICAgICAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAnYnV5X3Byb3BlcnR5JywgdGlsZUluZGV4OiB0aWxlLmluZGV4IH07XG4gICAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNjaGVkdWxlQm90U2VjcmV0RGVjaXNpb24oYCR7cC5uYW1lfSBpcyBldmFsdWF0aW5nICR7dGlsZS5uYW1lfS4uLmAsICgpID0+IHtcbiAgICAgICAgICB0aGlzLmJvdERlY2lkZVVub3duZWQocCwgdGlsZS5pbmRleCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChwcm9wLm93bmVySWQgPT09IHAuaWQpIHtcbiAgICAgIGlmIChwcm9wLnRpZXIgPCAzKSB7XG4gICAgICAgIGlmIChwLmlzSHVtYW4pIHtcbiAgICAgICAgICB0aGlzLnBoYXNlID0gJ2RlY2lzaW9uJztcbiAgICAgICAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAnbGFuZF9vd25lZCcsIHRpbGVJbmRleDogdGlsZS5pbmRleCB9O1xuICAgICAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zY2hlZHVsZUJvdFNlY3JldERlY2lzaW9uKGAke3AubmFtZX0gaXMgaW5zcGVjdGluZyBibHVlcHJpbnRzLi4uYCwgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5ib3REZWNpZGVVcGdyYWRlKHAsIHRpbGUuaW5kZXgpO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IHZpc2l0ZWQgdGhlaXIgbWF4ZWQgU2t5c2NyYXBlciBhdCAke3RpbGUubmFtZX0uYCwgcC5jb2xvcik7XG4gICAgICAgIHRoaXMuZmluaXNoQWN0aW9uQnJpZWYoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBPcHBvbmVudCdzIHByb3BlcnR5IVxuICAgIGNvbnN0IHJlbnQgPSB0aGlzLmdldEVmZmVjdGl2ZVJlbnQodGlsZS5pbmRleCk7XG4gICAgY29uc3QgYnV5b3V0Q29zdCA9IE1hdGgucm91bmQoKHRoaXMuZ2V0RWZmZWN0aXZlUHJpY2UodGlsZS5pbmRleCkgKyAodGlsZS51cGdyYWRlQ29zdCA/PyAwKSAqIHByb3AudGllcikgKiAxLjU1KTtcbiAgICBjb25zdCBjYW5Db0ludmVzdCA9IHByb3AudGllciA9PT0gMyAmJiAhcHJvcC5jb0ludmVzdG9ycy5pbmNsdWRlcyhwLmlkKTtcbiAgICBjb25zdCBjb0ludmVzdENvc3QgPSBNYXRoLnJvdW5kKCgodGlsZS5wcmljZSA/PyAyMDApICsgKHRpbGUudXBncmFkZUNvc3QgPz8gMTUwKSAqIDMpICogMC40KTtcblxuICAgIGlmIChwLmlzSHVtYW4pIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnZGVjaXNpb24nO1xuICAgICAgdGhpcy5tb2RhbCA9IHtcbiAgICAgICAgdHlwZTogJ29wcG9uZW50X3Byb3BlcnR5JyxcbiAgICAgICAgdGlsZUluZGV4OiB0aWxlLmluZGV4LFxuICAgICAgICByZW50RHVlOiByZW50LFxuICAgICAgICBidXlvdXRDb3N0LFxuICAgICAgICBjb0ludmVzdENvc3QsXG4gICAgICAgIGNhbkNvSW52ZXN0LFxuICAgICAgfTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NoZWR1bGVCb3RTZWNyZXREZWNpc2lvbihgJHtwLm5hbWV9IGxhbmRlZCBvbiByaXZhbCB0dXJmIFx1MjAxNCBtYWtpbmcgc2VjcmV0IG1vdmUuLi5gLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYm90RGVjaWRlT3Bwb25lbnRUaWxlKHAsIHRpbGUuaW5kZXgsIHJlbnQsIGJ1eW91dENvc3QsIGNhbkNvSW52ZXN0LCBjb0ludmVzdENvc3QpO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyTGFuZGluZ1RpdGhlKG1vdmVyOiBQbGF5ZXJTdGF0ZSwgbGFuZGVkSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFkamFjZW50ID0gW1xuICAgICAgbGFuZGVkSW5kZXgsXG4gICAgICAobGFuZGVkSW5kZXggKyAxKSAlIEJPQVJEX1RJTEVTLmxlbmd0aCxcbiAgICAgIChsYW5kZWRJbmRleCArIEJPQVJEX1RJTEVTLmxlbmd0aCAtIDEpICUgQk9BUkRfVElMRVMubGVuZ3RoLFxuICAgIF07XG4gICAgY29uc3QgcGFpZE93bmVycyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGZvciAoY29uc3QgaWR4IG9mIGFkamFjZW50KSB7XG4gICAgICBjb25zdCBwcm9wID0gdGhpcy5wcm9wZXJ0aWVzLmdldChpZHgpO1xuICAgICAgaWYgKCFwcm9wIHx8ICFwcm9wLm93bmVySWQgfHwgcHJvcC5vd25lcklkID09PSBtb3Zlci5pZCB8fCBwYWlkT3duZXJzLmhhcyhwcm9wLm93bmVySWQpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IG93bmVyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IHByb3Aub3duZXJJZCAmJiAhby5iYW5rcnVwdCk7XG4gICAgICBpZiAob3duZXIgJiYgb3duZXIucGVya3MuaW5jbHVkZXMoJ2xhbmRpbmdfdGl0aGUnKSkge1xuICAgICAgICBwYWlkT3duZXJzLmFkZChvd25lci5pZCk7XG4gICAgICAgIGNvbnN0IHRpdGhlID0gTWF0aC5tYXgoMTIsIE1hdGgucm91bmQodGhpcy5nZXROZXRXb3J0aChvd25lcikgKiAwLjAwNSkpO1xuICAgICAgICBvd25lci5jYXNoICs9IHRpdGhlO1xuICAgICAgICB0aGlzLmFkZExvZyhgTGFuZGluZyBUaXRoZSAoKzAuNSUpOiAke293bmVyLm5hbWV9IGVhcm5lZCArJCR7dGl0aGV9IWAsICcjQzFGQzMyJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyUGVya0xhYihwOiBQbGF5ZXJTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHVub3duZWRQZXJrcyA9IFBFUktTLmZpbHRlcigocGspID0+ICFwLnBlcmtzLmluY2x1ZGVzKHBrLmlkKSk7XG4gICAgY29uc3QgcG9vbCA9IHVub3duZWRQZXJrcy5sZW5ndGggPiAwID8gdW5vd25lZFBlcmtzIDogUEVSS1M7XG4gICAgY29uc3Qgc2h1ZmZsZWQgPSBbLi4ucG9vbF0uc29ydCgoKSA9PiBNYXRoLnJhbmRvbSgpIC0gMC41KS5zbGljZSgwLCAzKTtcblxuICAgIGlmIChwLmlzSHVtYW4pIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnZGVjaXNpb24nO1xuICAgICAgdGhpcy5tb2RhbCA9IHsgdHlwZTogJ3BlcmtfcGljaycsIHBlcmtDaG9pY2VzOiBzaHVmZmxlZCB9O1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zY2hlZHVsZUJvdFNlY3JldERlY2lzaW9uKGAke3AubmFtZX0gaXMgcGlja2luZyBhIHNlY3JldCBQZXJrLi4uYCwgKCkgPT4ge1xuICAgICAgICBjb25zdCBwcmlvcml0eTogUGVya0lkW10gPSBbXG4gICAgICAgICAgJ2Rpc3RyaWN0X21hZ25hdGUnLFxuICAgICAgICAgICdyZW5vdmF0aW9uX2NvdXBvbicsXG4gICAgICAgICAgJ2xhbmRpbmdfdGl0aGUnLFxuICAgICAgICAgICdwYXNzX2J5X3RvbGwnLFxuICAgICAgICAgICdjb19pbnZlc3RfYm9vc3QnLFxuICAgICAgICAgICdhdWRpdF9zaGllbGQnLFxuICAgICAgICBdO1xuICAgICAgICBjb25zdCBjaG9zZW4gPVxuICAgICAgICAgIHRoaXMuYm90RGlmZmljdWx0eSA9PT0gJ21lZGl1bSdcbiAgICAgICAgICAgID8gWy4uLnNodWZmbGVkXS5zb3J0KChhLCBiKSA9PiBwcmlvcml0eS5pbmRleE9mKGEuaWQpIC0gcHJpb3JpdHkuaW5kZXhPZihiLmlkKSlbMF1cbiAgICAgICAgICAgIDogc2h1ZmZsZWRbMF07XG4gICAgICAgIGlmIChjaG9zZW4gJiYgIXAucGVya3MuaW5jbHVkZXMoY2hvc2VuLmlkKSkge1xuICAgICAgICAgIHAucGVya3MucHVzaChjaG9zZW4uaWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHAuY2FzaCArPSAxODA7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IGVxdWlwcGVkIFBlcms6ICR7Y2hvc2VuLm5hbWV9IWAsICcjN0U1MEI1Jyk7XG4gICAgICAgIHRoaXMuZmluaXNoQWN0aW9uQnJpZWYoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlcldpbGRjYXJkRXZlbnQodHJpZ2dlclBsYXllcjogUGxheWVyU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBldmVudHM6IFdpbGRjYXJkRXZlbnRJZFtdID0gWydtYXJrZXRfY3Jhc2gnLCAndGF4X2F1ZGl0JywgJ2Jsb2NrYWRlX3Jpb3QnLCAnbmVvbl9ib29tJ107XG4gICAgY29uc3QgcGljayA9IGV2ZW50c1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBldmVudHMubGVuZ3RoKV07XG4gICAgY29uc3QgZGlzdHJpY3RJZHMgPSBPYmplY3Qua2V5cyhESVNUUklDVFMpIGFzIERpc3RyaWN0SWRbXTtcbiAgICBjb25zdCByYW5kRGlzdCA9IGRpc3RyaWN0SWRzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGRpc3RyaWN0SWRzLmxlbmd0aCldO1xuICAgIGNvbnN0IGRpc3ROYW1lID0gRElTVFJJQ1RTW3JhbmREaXN0XS5uYW1lO1xuXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnZXZlbnQnKTtcblxuICAgIGxldCBhY2NlbnQgPSAnIzdFNTBCNSc7XG4gICAgbGV0IHRhcmdldERpc3RyaWN0TmFtZTogc3RyaW5nIHwgdW5kZWZpbmVkO1xuXG4gICAgaWYgKHBpY2sgPT09ICdtYXJrZXRfY3Jhc2gnKSB7XG4gICAgICBhY2NlbnQgPSAnI0ZGNUU5Qyc7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgICBpZDogJ21hcmtldF9jcmFzaCcsXG4gICAgICAgIG5hbWU6ICdNQVJLRVQgQ1JBU0gnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1Byb3BlcnR5IHByaWNlcyAmIHJlbnRzIGRyb3AgLTMwJSBmb3IgMyByb3VuZHMhIEdyZWF0IHRpbWUgdG8gc2Nvb3AgdXAgc3RyZWV0cy4nLFxuICAgICAgICB0dXJuc0xlZnQ6IDMsXG4gICAgICB9O1xuICAgICAgdGhpcy5hZGRMb2coYFdJTERDQVJEOiBNYXJrZXQgQ3Jhc2ghIFByaWNlcyAmIHJlbnRzIC0zMCUgZm9yIDMgcm91bmRzLmAsICcjRkY1RTlDJyk7XG4gICAgfSBlbHNlIGlmIChwaWNrID09PSAndGF4X2F1ZGl0Jykge1xuICAgICAgYWNjZW50ID0gJyNGRjVFOUMnO1xuICAgICAgZm9yIChjb25zdCBwbCBvZiB0aGlzLnBsYXllcnMpIHtcbiAgICAgICAgaWYgKHBsLmJhbmtydXB0KSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgcmF0ZSA9IHBsLnBlcmtzLmluY2x1ZGVzKCdhdWRpdF9zaGllbGQnKSA/IDAuMDMgOiAwLjA2O1xuICAgICAgICBjb25zdCB0YXggPSBNYXRoLm1heCgzMCwgTWF0aC5yb3VuZChNYXRoLm1heCgwLCBwbC5jYXNoKSAqIHJhdGUpKTtcbiAgICAgICAgcGwuY2FzaCAtPSB0YXg7XG4gICAgICAgIHRoaXMuY2hlY2tCYW5rcnVwdGN5KHBsKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICAgIGlkOiAndGF4X2F1ZGl0JyxcbiAgICAgICAgbmFtZTogJ0NJVFlXSURFIFRBWCBBVURJVCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQWxsIHR5Y29vbnMgcGFpZCBhIDYlIGNhc2ggYXVkaXQgZmVlICgzJSB3aXRoIEF1ZGl0IFNoaWVsZCkhJyxcbiAgICAgICAgdHVybnNMZWZ0OiAxLFxuICAgICAgfTtcbiAgICAgIHRoaXMuYWRkTG9nKGBXSUxEQ0FSRDogQ2l0eXdpZGUgVGF4IEF1ZGl0IGhpdCBhbGwgcGxheWVycyFgLCAnI0ZGNUU5QycpO1xuICAgIH0gZWxzZSBpZiAocGljayA9PT0gJ2Jsb2NrYWRlX3Jpb3QnKSB7XG4gICAgICBhY2NlbnQgPSAnIzdFNTBCNSc7XG4gICAgICB0YXJnZXREaXN0cmljdE5hbWUgPSBkaXN0TmFtZTtcbiAgICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7XG4gICAgICAgIGlkOiAnYmxvY2thZGVfcmlvdCcsXG4gICAgICAgIG5hbWU6ICdCTE9DS0FERSBSSU9UJyxcbiAgICAgICAgZGVzY3JpcHRpb246IGAke2Rpc3ROYW1lfSBpcyBibG9ja2FkZWQgZm9yIDMgcm91bmRzISBBbGwgdG9sbHMgaW4gJHtkaXN0TmFtZX0gYXJlIHdhaXZlZC5gLFxuICAgICAgICB0dXJuc0xlZnQ6IDMsXG4gICAgICAgIHRhcmdldERpc3RyaWN0OiByYW5kRGlzdCxcbiAgICAgIH07XG4gICAgICB0aGlzLmFkZExvZyhgV0lMRENBUkQ6IEJsb2NrYWRlIFJpb3QgZnJvemUgdG9sbHMgaW4gJHtkaXN0TmFtZX0hYCwgJyM3RTUwQjUnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYWNjZW50ID0gJyNDMUZDMzInO1xuICAgICAgdGFyZ2V0RGlzdHJpY3ROYW1lID0gZGlzdE5hbWU7XG4gICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0ge1xuICAgICAgICBpZDogJ25lb25fYm9vbScsXG4gICAgICAgIG5hbWU6ICdORU9OIERJU1RSSUNUIEJPT00nLFxuICAgICAgICBkZXNjcmlwdGlvbjogYCR7ZGlzdE5hbWV9IHN1cmdlcyArNDAlIHJlbnQgZm9yIDMgcm91bmRzIWAsXG4gICAgICAgIHR1cm5zTGVmdDogMyxcbiAgICAgICAgdGFyZ2V0RGlzdHJpY3Q6IHJhbmREaXN0LFxuICAgICAgfTtcbiAgICAgIHRoaXMuYWRkTG9nKGBXSUxEQ0FSRDogTmVvbiBCb29tIGJvb3N0ZWQgJHtkaXN0TmFtZX0gcmVudHMgKzQwJSFgLCAnI0MxRkMzMicpO1xuICAgIH1cblxuICAgIHRoaXMud2lsZGNhcmRSZXZlYWwgPSB7XG4gICAgICBpZDogcGljayxcbiAgICAgIHRpdGxlOiB0aGlzLmFjdGl2ZUV2ZW50Lm5hbWUsXG4gICAgICBkZXNjcmlwdGlvbjogdGhpcy5hY3RpdmVFdmVudC5kZXNjcmlwdGlvbixcbiAgICAgIHRhZzogdHJpZ2dlclBsYXllci5pc0h1bWFuID8gJ1dJTERDQVJEIERST1AnIDogYERSQVdOIEJZICR7dHJpZ2dlclBsYXllci5uYW1lfWAsXG4gICAgICBhY2NlbnQsXG4gICAgICB0cmlnZ2VyZWRCeTogdHJpZ2dlclBsYXllci5uYW1lLFxuICAgICAgaXNIdW1hbjogdHJpZ2dlclBsYXllci5pc0h1bWFuLFxuICAgICAgdHVybnNMZWZ0OiB0aGlzLmFjdGl2ZUV2ZW50LnR1cm5zTGVmdCxcbiAgICAgIHRhcmdldERpc3RyaWN0TmFtZSxcbiAgICB9O1xuXG4gICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgIGlmICh0cmlnZ2VyUGxheWVyLmlzSHVtYW4pIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnZGVjaXNpb24nO1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBoYXNlID0gJ2V2ZW50X2Jhbm5lcic7XG4gICAgICB0aGlzLnBoYXNlVGltZXIgPSAyLjY7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkaXNtaXNzV2lsZGNhcmRSZXZlYWwoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLndpbGRjYXJkUmV2ZWFsKSByZXR1cm47XG4gICAgdGhpcy53aWxkY2FyZFJldmVhbCA9IG51bGw7XG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdkZWNpc2lvbicgfHwgdGhpcy5waGFzZSA9PT0gJ2V2ZW50X2Jhbm5lcicpIHtcbiAgICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICB9XG4gIH1cblxuICAvLyAtLS0gSHVtYW4gRGVjaXNpb24gSGFuZGxlcnMgLS0tXG5cbiAgcHVibGljIGh1bWFuQnV5UHJvcGVydHkodGlsZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5hY3RpdmVQbGF5ZXI7XG4gICAgaWYgKCFwLmlzSHVtYW4gfHwgdGhpcy5waGFzZSAhPT0gJ2RlY2lzaW9uJykgcmV0dXJuO1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBjb25zdCBwcmljZSA9IHRoaXMuZ2V0RWZmZWN0aXZlUHJpY2UodGlsZUluZGV4KTtcbiAgICBpZiAoIXByb3AgfHwgcHJvcC5vd25lcklkIHx8IHAuY2FzaCA8IHByaWNlKSByZXR1cm47XG5cbiAgICBwLmNhc2ggLT0gcHJpY2U7XG4gICAgcHJvcC5vd25lcklkID0gcC5pZDtcbiAgICBwcm9wLnRpZXIgPSAxOyAvLyBBdXRvbWF0aWNhbGx5IGJ1aWxkcyBUaWVyIDEgU3RyZWV0IEtpb3NrIG9uIHB1cmNoYXNlIHNvIDNEIGJvYXJkIHBvcHMgaW1tZWRpYXRlbHkhXG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYnV5Jyk7XG4gICAgdGhpcy5hZGRMb2coYCR7cC5uYW1lfSBib3VnaHQgJHtkZWYubmFtZX0gZm9yICQke3ByaWNlfSAoU3RyZWV0IEtpb3NrIGJ1aWx0KSFgLCBwLmNvbG9yKTtcbiAgICB0aGlzLmNoZWNrRGlzdHJpY3RDb21wbGV0ZVRvYXN0KHAsIGRlZi5kaXN0cmljdCk7XG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgfVxuXG4gIHB1YmxpYyBodW1hblVwZ3JhZGVQcm9wZXJ0eSh0aWxlSW5kZXg6IG51bWJlciwgY2xvc2VNb2RhbCA9IHRydWUpOiBib29sZWFuIHtcbiAgICBjb25zdCBwID0gdGhpcy5odW1hblBsYXllcjtcbiAgICBpZiAoIXAgfHwgcC5iYW5rcnVwdCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBpZiAoIXByb3AgfHwgcHJvcC5vd25lcklkICE9PSBwLmlkIHx8IHByb3AudGllciA+PSAzKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0RWZmZWN0aXZlVXBncmFkZUNvc3QodGlsZUluZGV4LCBwKTtcbiAgICBpZiAocC5jYXNoIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgcC5jYXNoIC09IGNvc3Q7XG4gICAgcHJvcC50aWVyID0gKHByb3AudGllciArIDEpIGFzIDEgfCAyIHwgMztcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICd1cGdyYWRlJyk7XG4gICAgdGhpcy5hZGRMb2coYCR7cC5uYW1lfSByZW5vdmF0ZWQgJHtkZWYubmFtZX0gLT4gJHtUSUVSX05BTUVTW3Byb3AudGllcl19IWAsIHAuY29sb3IpO1xuICAgIGlmIChwcm9wLnRpZXIgPT09IDMpIHtcbiAgICAgIHRoaXMuYWRkTG9nKGAke2RlZi5uYW1lfSByZWFjaGVkIE1BWCBUT1dFUiEgQ28tSW52ZXN0bWVudCB1bmxvY2tlZCFgLCAnIzdFNTBCNScpO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3Byb3BlcnRpZXNDaGFuZ2VkJyk7XG4gICAgaWYgKGNsb3NlTW9kYWwgJiYgdGhpcy5waGFzZSA9PT0gJ2RlY2lzaW9uJykge1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgICB0aGlzLmFkdmFuY2VUdXJuKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGh1bWFuUGF5UmVudCh0aWxlSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHAgPSB0aGlzLmFjdGl2ZVBsYXllcjtcbiAgICBpZiAoIXAuaXNIdW1hbiB8fCB0aGlzLnBoYXNlICE9PSAnZGVjaXNpb24nKSByZXR1cm47XG4gICAgdGhpcy5leGVjdXRlUmVudFBheW1lbnQocCwgdGlsZUluZGV4KTtcbiAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmFkdmFuY2VUdXJuKCk7XG4gIH1cblxuICBwdWJsaWMgaHVtYW5BdHRlbXB0QnV5b3V0KHRpbGVJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHRoaXMuYWN0aXZlUGxheWVyO1xuICAgIGlmICghcC5pc0h1bWFuIHx8IHRoaXMucGhhc2UgIT09ICdkZWNpc2lvbicpIHJldHVybjtcbiAgICBjb25zdCBwcm9wID0gdGhpcy5wcm9wZXJ0aWVzLmdldCh0aWxlSW5kZXgpO1xuICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3RpbGVJbmRleF07XG4gICAgaWYgKCFwcm9wIHx8ICFwcm9wLm93bmVySWQgfHwgcHJvcC5vd25lcklkID09PSBwLmlkKSByZXR1cm47XG4gICAgY29uc3Qgb3duZXIgPSB0aGlzLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gcHJvcC5vd25lcklkKTtcbiAgICBpZiAoIW93bmVyKSByZXR1cm47XG5cbiAgICBjb25zdCBidXlvdXRDb3N0ID0gTWF0aC5yb3VuZCgodGhpcy5nZXRFZmZlY3RpdmVQcmljZSh0aWxlSW5kZXgpICsgKGRlZi51cGdyYWRlQ29zdCA/PyAwKSAqIHByb3AudGllcikgKiAxLjU1KTtcbiAgICBpZiAocC5jYXNoIDwgYnV5b3V0Q29zdCkgcmV0dXJuO1xuXG4gICAgLy8gTG9jYWwgTXVsdGlwbGF5ZXI6IGFzayB0aGUgaHVtYW4gcHJvcGVydHkgb3duZXIgZGlyZWN0bHkgZmFjZS10by1mYWNlXG4gICAgaWYgKG93bmVyLmlzSHVtYW4pIHtcbiAgICAgIHRoaXMubW9kYWwgPSB7XG4gICAgICAgIHR5cGU6ICdidXlvdXRfb2ZmZXInLFxuICAgICAgICB0aWxlSW5kZXgsXG4gICAgICAgIGJ1eW91dENvc3QsXG4gICAgICAgIHJlbnREdWU6IHRoaXMuZ2V0RWZmZWN0aXZlUmVudCh0aWxlSW5kZXgpLFxuICAgICAgICBvZmZlckZyb21QbGF5ZXJJZDogcC5pZCxcbiAgICAgIH07XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICAvLyBTZWNyZXQgYm90IGRlY2lzaW9uOiBkb2VzIHRoZSBib3QgYWNjZXB0IHRoZSBidXlvdXQgb3IgYmxvY2sgaXQ/XG4gICAgdGhpcy5zY2hlZHVsZUJvdFNlY3JldERlY2lzaW9uKGAke293bmVyLm5hbWV9IGlzIHNlY3JldGx5IHJldmlld2luZyAke3AubmFtZX0ncyAkJHtidXlvdXRDb3N0fSBidXlvdXQuLi5gLCAoKSA9PiB7XG4gICAgICBjb25zdCBvd25zRGlzdHJpY3QgPSBCb29sZWFuKGRlZi5kaXN0cmljdCAmJiB0aGlzLmdldE93bmVkRGlzdHJpY3RzKG93bmVyLmlkKS5pbmNsdWRlcyhkZWYuZGlzdHJpY3QpKTtcbiAgICAgIGNvbnN0IGFjY2VwdENoYW5jZSA9IHRoaXMuYm90RGlmZmljdWx0eSA9PT0gJ21lZGl1bSdcbiAgICAgICAgPyAob3duc0Rpc3RyaWN0ID8gMC4xMiA6IG93bmVyLmNhc2ggPCAzMjAgPyAwLjg1IDogMC4zMilcbiAgICAgICAgOiAob3duZXIucGVyc29uYWxpdHkgPT09ICdjYXV0aW91cycgfHwgb3duZXIuY2FzaCA8IDUwMCA/IDEgOiAwLjYyKTtcbiAgICAgIGNvbnN0IGJvdEFjY2VwdHMgPSBNYXRoLnJhbmRvbSgpIDwgYWNjZXB0Q2hhbmNlO1xuICAgICAgaWYgKGJvdEFjY2VwdHMpIHtcbiAgICAgICAgcC5jYXNoIC09IGJ1eW91dENvc3Q7XG4gICAgICAgIG93bmVyLmNhc2ggKz0gYnV5b3V0Q29zdDtcbiAgICAgICAgcHJvcC5vd25lcklkID0gcC5pZDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYnV5Jyk7XG4gICAgICAgIHRoaXMuYWRkTG9nKGBCVVlPVVQgQUNDRVBURUQhICR7b3duZXIubmFtZX0gc29sZCAke2RlZi5uYW1lfSB0byAke3AubmFtZX0gZm9yICQke2J1eW91dENvc3R9IWAsICcjQzFGQzMyJyk7XG4gICAgICAgIHRoaXMuY2hlY2tEaXN0cmljdENvbXBsZXRlVG9hc3QocCwgZGVmLmRpc3RyaWN0KTtcbiAgICAgICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5hZGRMb2coYEJVWU9VVCBSRUpFQ1RFRCEgJHtvd25lci5uYW1lfSBkZWZlbmRlZCAke2RlZi5uYW1lfSBcdTIwMTQgcGF5aW5nIHJlbnQgaW5zdGVhZC5gLCAnI0ZGNUU5QycpO1xuICAgICAgICB0aGlzLmV4ZWN1dGVSZW50UGF5bWVudChwLCB0aWxlSW5kZXgpO1xuICAgICAgfVxuICAgICAgdGhpcy5hZHZhbmNlVHVybigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGh1bWFuUmVzcG9uZEJ1eW91dChhY2NlcHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBtb2RhbCA9IHRoaXMubW9kYWw7XG4gICAgaWYgKCFtb2RhbCB8fCBtb2RhbC50eXBlICE9PSAnYnV5b3V0X29mZmVyJyB8fCBtb2RhbC50aWxlSW5kZXggPT09IHVuZGVmaW5lZCkgcmV0dXJuO1xuICAgIGNvbnN0IHRpbGVJbmRleCA9IG1vZGFsLnRpbGVJbmRleDtcbiAgICBjb25zdCBidXllciA9IHRoaXMuYWN0aXZlUGxheWVyO1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBpZiAoIXByb3AgfHwgIXByb3Aub3duZXJJZCkge1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgICB0aGlzLmFkdmFuY2VUdXJuKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IG93bmVyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IHByb3Aub3duZXJJZCk7XG4gICAgY29uc3QgYnV5b3V0Q29zdCA9IG1vZGFsLmJ1eW91dENvc3QgPz8gMDtcblxuICAgIHRoaXMubW9kYWwgPSBudWxsO1xuICAgIGlmIChhY2NlcHQgJiYgb3duZXIgJiYgYnV5ZXIuY2FzaCA+PSBidXlvdXRDb3N0KSB7XG4gICAgICBidXllci5jYXNoIC09IGJ1eW91dENvc3Q7XG4gICAgICBvd25lci5jYXNoICs9IGJ1eW91dENvc3Q7XG4gICAgICBwcm9wLm93bmVySWQgPSBidXllci5pZDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2J1eScpO1xuICAgICAgdGhpcy5hZGRMb2coYEJVWU9VVCBBQ0NFUFRFRCEgJHtvd25lci5uYW1lfSBzb2xkICR7ZGVmLm5hbWV9IHRvICR7YnV5ZXIubmFtZX0gZm9yICQke2J1eW91dENvc3R9IWAsICcjQzFGQzMyJyk7XG4gICAgICB0aGlzLmNoZWNrRGlzdHJpY3RDb21wbGV0ZVRvYXN0KGJ1eWVyLCBkZWYuZGlzdHJpY3QpO1xuICAgICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFkZExvZyhgQlVZT1VUIFJFSkVDVEVEISAke293bmVyPy5uYW1lID8/ICdPd25lcid9IGRlZmVuZGVkICR7ZGVmLm5hbWV9IFx1MjAxNCBwYXlpbmcgcmVudCBpbnN0ZWFkLmAsICcjRkY1RTlDJyk7XG4gICAgICB0aGlzLmV4ZWN1dGVSZW50UGF5bWVudChidXllciwgdGlsZUluZGV4KTtcbiAgICB9XG4gICAgdGhpcy5hZHZhbmNlVHVybigpO1xuICB9XG5cbiAgcHVibGljIGh1bWFuQ29JbnZlc3QodGlsZUluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5hY3RpdmVQbGF5ZXI7XG4gICAgaWYgKCFwLmlzSHVtYW4gfHwgdGhpcy5waGFzZSAhPT0gJ2RlY2lzaW9uJykgcmV0dXJuO1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBpZiAoIXByb3AgfHwgcHJvcC50aWVyIDwgMyB8fCBwcm9wLmNvSW52ZXN0b3JzLmluY2x1ZGVzKHAuaWQpKSByZXR1cm47XG4gICAgY29uc3QgY29zdCA9IE1hdGgucm91bmQoKChkZWYucHJpY2UgPz8gMjAwKSArIChkZWYudXBncmFkZUNvc3QgPz8gMTUwKSAqIDMpICogMC40KTtcbiAgICBpZiAocC5jYXNoIDwgY29zdCkgcmV0dXJuO1xuXG4gICAgcC5jYXNoIC09IGNvc3Q7XG4gICAgcHJvcC5jb0ludmVzdG9ycy5wdXNoKHAuaWQpO1xuICAgIGNvbnN0IG93bmVyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IHByb3Aub3duZXJJZCk7XG4gICAgaWYgKG93bmVyKSBvd25lci5jYXNoICs9IE1hdGgucm91bmQoY29zdCAqIDAuNSk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAndXBncmFkZScpO1xuICAgIHRoaXMuYWRkTG9nKGAke3AubmFtZX0gQ08tSU5WRVNURUQgaW4gJHtkZWYubmFtZX0gVG93ZXIhIEVhcm5pbmcgKzAuNCUgcmV0dXJucyBldmVyeSB0dXJuIWAsICcjNEFFOEZGJyk7XG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgdGhpcy5hZHZhbmNlVHVybigpO1xuICB9XG5cbiAgcHVibGljIGh1bWFuUGlja1BlcmsocGVya0lkOiBQZXJrSWQpOiB2b2lkIHtcbiAgICBjb25zdCBwID0gdGhpcy5hY3RpdmVQbGF5ZXI7XG4gICAgaWYgKCFwLmlzSHVtYW4gfHwgdGhpcy5waGFzZSAhPT0gJ2RlY2lzaW9uJykgcmV0dXJuO1xuICAgIGNvbnN0IHBlcmsgPSBQRVJLUy5maW5kKChwaykgPT4gcGsuaWQgPT09IHBlcmtJZCk7XG4gICAgaWYgKHBlcmsgJiYgIXAucGVya3MuaW5jbHVkZXMocGVya0lkKSkge1xuICAgICAgcC5wZXJrcy5wdXNoKHBlcmtJZCk7XG4gICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9IGVxdWlwcGVkIFBlcms6ICR7cGVyay5uYW1lfSAoJHtwZXJrLmJhZGdlfSkhYCwgcGVyay5jb2xvcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHAuY2FzaCArPSAyMDA7XG4gICAgICB0aGlzLmFkZExvZyhgJHtwLm5hbWV9J3MgZHVwbGljYXRlIFBlcmsgY29udmVydGVkIHRvICskMjAwIENhc2ghYCwgJyNDMUZDMzInKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYnV5Jyk7XG4gICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgdGhpcy5hZHZhbmNlVHVybigpO1xuICB9XG5cbiAgcHVibGljIGh1bWFuUGFzc09yQ2xvc2VNb2RhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tb2RhbD8udHlwZSA9PT0gJ3VwZ3JhZGVfZHJhd2VyJykge1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2RlY2lzaW9uJykge1xuICAgICAgdGhpcy5tb2RhbCA9IG51bGw7XG4gICAgICB0aGlzLmFkdmFuY2VUdXJuKCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIG9wZW5VcGdyYWRlRHJhd2VyKCk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgIHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHxcbiAgICAgICF0aGlzLmFjdGl2ZVBsYXllci5pc0h1bWFuIHx8XG4gICAgICB0aGlzLnBoYXNlICE9PSAnYXdhaXRfcm9sbCcgfHxcbiAgICAgIHRoaXMuYWN0aXZlUGxheWVyLnRpbGVJbmRleCAhPT0gMFxuICAgICkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLm1vZGFsID0geyB0eXBlOiAndXBncmFkZV9kcmF3ZXInIH07XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgLy8gLS0tIEJvdCBTZWNyZXQgRGVjaXNpb24gQUkgLS0tXG5cbiAgcHJpdmF0ZSBzY2hlZHVsZUJvdFNlY3JldERlY2lzaW9uKGJhbm5lcjogc3RyaW5nLCBhY3Rpb246ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gJ2JvdF90aGlua2luZyc7XG4gICAgdGhpcy5ib3RTdGF0dXNCYW5uZXIgPSBiYW5uZXI7XG4gICAgdGhpcy5ib3RTZWNyZXRUaW1lciA9IDAuNzI7XG4gICAgdGhpcy5wZW5kaW5nQm90QWN0aW9uID0gYWN0aW9uO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIHdvdWxkQ29tcGxldGVEaXN0cmljdChwbGF5ZXJJZDogc3RyaW5nLCB0aWxlSW5kZXg6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3RpbGVJbmRleF07XG4gICAgaWYgKCFkZWYuZGlzdHJpY3QpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBkaXN0ID0gRElTVFJJQ1RTW2RlZi5kaXN0cmljdF07XG4gICAgcmV0dXJuIGRpc3QucHJvcGVydHlJbmRpY2VzLmV2ZXJ5KChpZHgpID0+IGlkeCA9PT0gdGlsZUluZGV4IHx8IHRoaXMucHJvcGVydGllcy5nZXQoaWR4KT8ub3duZXJJZCA9PT0gcGxheWVySWQpO1xuICB9XG5cbiAgcHJpdmF0ZSBibG9ja3NSaXZhbERpc3RyaWN0KGJvdElkOiBzdHJpbmcsIHRpbGVJbmRleDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBpZiAoIWRlZi5kaXN0cmljdCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRpc3QgPSBESVNUUklDVFNbZGVmLmRpc3RyaWN0XTtcbiAgICBjb25zdCByaXZhbENvdW50cyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBpZHggb2YgZGlzdC5wcm9wZXJ0eUluZGljZXMpIHtcbiAgICAgIGlmIChpZHggPT09IHRpbGVJbmRleCkgY29udGludWU7XG4gICAgICBjb25zdCBvaWQgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KGlkeCk/Lm93bmVySWQ7XG4gICAgICBpZiAob2lkICYmIG9pZCAhPT0gYm90SWQpIHtcbiAgICAgICAgcml2YWxDb3VudHMuc2V0KG9pZCwgKHJpdmFsQ291bnRzLmdldChvaWQpID8/IDApICsgMSk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgY291bnQgb2Ygcml2YWxDb3VudHMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChjb3VudCA+PSBkaXN0LnByb3BlcnR5SW5kaWNlcy5sZW5ndGggLSAxKSByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBib3REZWNpZGVVbm93bmVkKGJvdDogUGxheWVyU3RhdGUsIHRpbGVJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcHJvcCA9IHRoaXMucHJvcGVydGllcy5nZXQodGlsZUluZGV4KSE7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBjb25zdCBwcmljZSA9IHRoaXMuZ2V0RWZmZWN0aXZlUHJpY2UodGlsZUluZGV4KTtcbiAgICBjb25zdCBpc01lZGl1bSA9IHRoaXMuYm90RGlmZmljdWx0eSA9PT0gJ21lZGl1bSc7XG4gICAgbGV0IHJlc2VydmUgPSBib3QucGVyc29uYWxpdHkgPT09ICdjYXV0aW91cycgPyA0MjAgOiBib3QucGVyc29uYWxpdHkgPT09ICdidWlsZGVyJyA/IDI1MCA6IDEyMDtcblxuICAgIGlmIChpc01lZGl1bSkge1xuICAgICAgcmVzZXJ2ZSA9IE1hdGgubWF4KDgwLCByZXNlcnZlIC0gMTAwKTtcbiAgICAgIGlmICh0aGlzLndvdWxkQ29tcGxldGVEaXN0cmljdChib3QuaWQsIHRpbGVJbmRleCkgfHwgdGhpcy5ibG9ja3NSaXZhbERpc3RyaWN0KGJvdC5pZCwgdGlsZUluZGV4KSkge1xuICAgICAgICByZXNlcnZlID0gNDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGJvdC5jYXNoIC0gcHJpY2UgPj0gcmVzZXJ2ZSkge1xuICAgICAgYm90LmNhc2ggLT0gcHJpY2U7XG4gICAgICBwcm9wLm93bmVySWQgPSBib3QuaWQ7XG4gICAgICBwcm9wLnRpZXIgPSAxO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYnV5Jyk7XG4gICAgICB0aGlzLmFkZExvZyhgJHtib3QubmFtZX0gYm91Z2h0ICR7ZGVmLm5hbWV9IGZvciAkJHtwcmljZX0hYCwgYm90LmNvbG9yKTtcbiAgICAgIHRoaXMuY2hlY2tEaXN0cmljdENvbXBsZXRlVG9hc3QoYm90LCBkZWYuZGlzdHJpY3QpO1xuICAgICAgdGhpcy5lbWl0KCdwcm9wZXJ0aWVzQ2hhbmdlZCcpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFkZExvZyhgJHtib3QubmFtZX0gcGFzc2VkIG9uICR7ZGVmLm5hbWV9LmAsICcjOTk5OWFhJyk7XG4gICAgfVxuICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgfVxuXG4gIHByaXZhdGUgYm90RGVjaWRlVXBncmFkZShib3Q6IFBsYXllclN0YXRlLCB0aWxlSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCkhO1xuICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3RpbGVJbmRleF07XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0RWZmZWN0aXZlVXBncmFkZUNvc3QodGlsZUluZGV4LCBib3QpO1xuICAgIGNvbnN0IGlzTWVkaXVtID0gdGhpcy5ib3REaWZmaWN1bHR5ID09PSAnbWVkaXVtJztcbiAgICBsZXQgcmVzZXJ2ZSA9IGJvdC5wZXJzb25hbGl0eSA9PT0gJ2J1aWxkZXInID8gMTYwIDogMzUwO1xuXG4gICAgaWYgKGlzTWVkaXVtKSB7XG4gICAgICBjb25zdCBvd25zRGlzdCA9IEJvb2xlYW4oZGVmLmRpc3RyaWN0ICYmIHRoaXMuZ2V0T3duZWREaXN0cmljdHMoYm90LmlkKS5pbmNsdWRlcyhkZWYuZGlzdHJpY3QpKTtcbiAgICAgIHJlc2VydmUgPSBvd25zRGlzdCA/IDYwIDogMTUwO1xuICAgIH1cblxuICAgIGlmIChwcm9wLnRpZXIgPCAzICYmIGJvdC5jYXNoIC0gY29zdCA+PSByZXNlcnZlKSB7XG4gICAgICBib3QuY2FzaCAtPSBjb3N0O1xuICAgICAgcHJvcC50aWVyID0gKHByb3AudGllciArIDEpIGFzIDEgfCAyIHwgMztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3VwZ3JhZGUnKTtcbiAgICAgIHRoaXMuYWRkTG9nKGAke2JvdC5uYW1lfSB1cGdyYWRlZCAke2RlZi5uYW1lfSAtPiAke1RJRVJfTkFNRVNbcHJvcC50aWVyXX0hYCwgYm90LmNvbG9yKTtcbiAgICAgIHRoaXMuZW1pdCgncHJvcGVydGllc0NoYW5nZWQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZGRMb2coYCR7Ym90Lm5hbWV9IGhlbGQgY2FzaCBhdCAke2RlZi5uYW1lfS5gLCAnIzk5OTlhYScpO1xuICAgIH1cbiAgICB0aGlzLmFkdmFuY2VUdXJuKCk7XG4gIH1cblxuICBwcml2YXRlIGJvdERlY2lkZU9wcG9uZW50VGlsZShcbiAgICBib3Q6IFBsYXllclN0YXRlLFxuICAgIHRpbGVJbmRleDogbnVtYmVyLFxuICAgIHJlbnQ6IG51bWJlcixcbiAgICBidXlvdXRDb3N0OiBudW1iZXIsXG4gICAgY2FuQ29JbnZlc3Q6IGJvb2xlYW4sXG4gICAgY29JbnZlc3RDb3N0OiBudW1iZXIsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCkhO1xuICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3RpbGVJbmRleF07XG4gICAgY29uc3QgaXNNZWRpdW0gPSB0aGlzLmJvdERpZmZpY3VsdHkgPT09ICdtZWRpdW0nO1xuXG4gICAgLy8gUHJlZmVyIENvLUludmVzdG1lbnQgb24gTWF4IFRvd2VycyBpZiBhZmZvcmRhYmxlXG4gICAgY29uc3QgY29JbnZlc3RSZXNlcnZlID0gaXNNZWRpdW0gPyAxODAgOiAyODA7XG4gICAgY29uc3QgY29JbnZlc3RQcm9iID0gaXNNZWRpdW0gPyAwLjgyIDogYm90LnBlcnNvbmFsaXR5ID09PSAnY2F1dGlvdXMnID8gMS4wIDogMC41NTtcbiAgICBpZiAoY2FuQ29JbnZlc3QgJiYgYm90LmNhc2ggLSBjb0ludmVzdENvc3QgPj0gY29JbnZlc3RSZXNlcnZlICYmIE1hdGgucmFuZG9tKCkgPCBjb0ludmVzdFByb2IpIHtcbiAgICAgIGJvdC5jYXNoIC09IGNvSW52ZXN0Q29zdDtcbiAgICAgIHByb3AuY29JbnZlc3RvcnMucHVzaChib3QuaWQpO1xuICAgICAgY29uc3Qgb3duZXIgPSB0aGlzLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gcHJvcC5vd25lcklkKTtcbiAgICAgIGlmIChvd25lcikgb3duZXIuY2FzaCArPSBNYXRoLnJvdW5kKGNvSW52ZXN0Q29zdCAqIDAuNSk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd1cGdyYWRlJyk7XG4gICAgICB0aGlzLmFkZExvZyhgJHtib3QubmFtZX0gQ28tSW52ZXN0ZWQgaW4gJHtkZWYubmFtZX0gVG93ZXIhYCwgJyM0QUU4RkYnKTtcbiAgICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTdHJhdGVnaWMgb3IgYWdncmVzc2l2ZSBib3QgYnV5b3V0XG4gICAgY29uc3Qgd2FudHNTdHJhdGVnaWNCdXlvdXQgPVxuICAgICAgaXNNZWRpdW0gJiYgKHRoaXMud291bGRDb21wbGV0ZURpc3RyaWN0KGJvdC5pZCwgdGlsZUluZGV4KSB8fCB0aGlzLmJsb2Nrc1JpdmFsRGlzdHJpY3QoYm90LmlkLCB0aWxlSW5kZXgpKTtcbiAgICBjb25zdCBidXlvdXRSZXNlcnZlID0gd2FudHNTdHJhdGVnaWNCdXlvdXQgPyAxODAgOiBpc01lZGl1bSA/IDI2MCA6IDMyMDtcbiAgICBjb25zdCBidXlvdXRDaGFuY2UgPSB3YW50c1N0cmF0ZWdpY0J1eW91dCA/IDAuNzIgOiBib3QucGVyc29uYWxpdHkgPT09ICdhZ2dyZXNzaXZlJyA/IDAuNDUgOiBpc01lZGl1bSA/IDAuMjUgOiAwO1xuXG4gICAgaWYgKGJ1eW91dENoYW5jZSA+IDAgJiYgYm90LmNhc2ggLSBidXlvdXRDb3N0ID49IGJ1eW91dFJlc2VydmUgJiYgTWF0aC5yYW5kb20oKSA8IGJ1eW91dENoYW5jZSkge1xuICAgICAgY29uc3Qgb3duZXIgPSB0aGlzLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gcHJvcC5vd25lcklkKTtcbiAgICAgIGlmIChvd25lciAmJiAhb3duZXIuaXNIdW1hbikge1xuICAgICAgICBib3QuY2FzaCAtPSBidXlvdXRDb3N0O1xuICAgICAgICBvd25lci5jYXNoICs9IGJ1eW91dENvc3Q7XG4gICAgICAgIHByb3Aub3duZXJJZCA9IGJvdC5pZDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYnV5Jyk7XG4gICAgICAgIHRoaXMuYWRkTG9nKGAke2JvdC5uYW1lfSBib3VnaHQgb3V0ICR7ZGVmLm5hbWV9IGZyb20gJHtvd25lci5uYW1lfSBmb3IgJCR7YnV5b3V0Q29zdH0hYCwgYm90LmNvbG9yKTtcbiAgICAgICAgdGhpcy5jaGVja0Rpc3RyaWN0Q29tcGxldGVUb2FzdChib3QsIGRlZi5kaXN0cmljdCk7XG4gICAgICAgIHRoaXMuZW1pdCgncHJvcGVydGllc0NoYW5nZWQnKTtcbiAgICAgICAgdGhpcy5hZHZhbmNlVHVybigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gT3RoZXJ3aXNlIHBheSByZW50XG4gICAgdGhpcy5leGVjdXRlUmVudFBheW1lbnQoYm90LCB0aWxlSW5kZXgsIHJlbnQpO1xuICAgIHRoaXMuYWR2YW5jZVR1cm4oKTtcbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZVJlbnRQYXltZW50KHBheWVyOiBQbGF5ZXJTdGF0ZSwgdGlsZUluZGV4OiBudW1iZXIsIHByZWNvbXB1dGVkUmVudD86IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByb3AgPSB0aGlzLnByb3BlcnRpZXMuZ2V0KHRpbGVJbmRleCk7XG4gICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbdGlsZUluZGV4XTtcbiAgICBpZiAoIXByb3AgfHwgIXByb3Aub3duZXJJZCkgcmV0dXJuO1xuICAgIGNvbnN0IG93bmVyID0gdGhpcy5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IHByb3Aub3duZXJJZCk7XG4gICAgaWYgKCFvd25lciB8fCBvd25lci5iYW5rcnVwdCkgcmV0dXJuO1xuXG4gICAgY29uc3QgcmVudCA9IHByZWNvbXB1dGVkUmVudCA/PyB0aGlzLmdldEVmZmVjdGl2ZVJlbnQodGlsZUluZGV4KTtcbiAgICBpZiAocmVudCA8PSAwKSB7XG4gICAgICB0aGlzLmFkZExvZyhgQmxvY2thZGUgUmlvdCEgJHtwYXllci5uYW1lfSBwYWlkICQwIHRvbGwgYXQgJHtkZWYubmFtZX0uYCwgJyM3RTUwQjUnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBwYXllci5jYXNoIC09IHJlbnQ7XG4gICAgLy8gU2hhcmUgMjAlIG9mIHJlbnQgd2l0aCBjby1pbnZlc3RvcnMgaWYgYW55XG4gICAgaWYgKHByb3AuY29JbnZlc3RvcnMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3Qgc2hhcmUgPSBNYXRoLnJvdW5kKChyZW50ICogMC4yKSAvIHByb3AuY29JbnZlc3RvcnMubGVuZ3RoKTtcbiAgICAgIG93bmVyLmNhc2ggKz0gcmVudCAtIHNoYXJlICogcHJvcC5jb0ludmVzdG9ycy5sZW5ndGg7XG4gICAgICBmb3IgKGNvbnN0IGNpZCBvZiBwcm9wLmNvSW52ZXN0b3JzKSB7XG4gICAgICAgIGNvbnN0IGNpID0gdGhpcy5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IGNpZCAmJiAhby5iYW5rcnVwdCk7XG4gICAgICAgIGlmIChjaSkgY2kuY2FzaCArPSBzaGFyZTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgb3duZXIuY2FzaCArPSByZW50O1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2Nhc2gnKTtcbiAgICB0aGlzLmFkZExvZyhgJHtwYXllci5uYW1lfSBwYWlkICQke3JlbnR9IHJlbnQgdG8gJHtvd25lci5uYW1lfSBhdCAke2RlZi5uYW1lfS5gLCAnI0ZGNUU5QycpO1xuICAgIHRoaXMuY2hlY2tCYW5rcnVwdGN5KHBheWVyKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tEaXN0cmljdENvbXBsZXRlVG9hc3QocGxheWVyOiBQbGF5ZXJTdGF0ZSwgZGlzdHJpY3Q/OiBEaXN0cmljdElkKTogdm9pZCB7XG4gICAgaWYgKCFkaXN0cmljdCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmdldE93bmVkRGlzdHJpY3RzKHBsYXllci5pZCkuaW5jbHVkZXMoZGlzdHJpY3QpKSB7XG4gICAgICB0aGlzLmFkZExvZyhgRElTVFJJQ1QgQ09NUExFVEUhICR7cGxheWVyLm5hbWV9IG93bnMgYWxsIG9mICR7RElTVFJJQ1RTW2Rpc3RyaWN0XS5uYW1lfSAoKzUlIFBheWRheSBCb251cykhYCwgJyNDMUZDMzInKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrQmFua3J1cHRjeShwbGF5ZXI6IFBsYXllclN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHBsYXllci5jYXNoID49IDAgfHwgcGxheWVyLmJhbmtydXB0KSByZXR1cm47XG4gICAgLy8gQXV0by1saXF1aWRhdGUgY2hlYXBlc3QgcHJvcGVydHkgaWYgcG9zc2libGUsIGVsc2UgYmFua3J1cHRcbiAgICBjb25zdCBvd25lZCA9IHRoaXMuZ2V0T3duZWRQcm9wZXJ0aWVzKHBsYXllci5pZCk7XG4gICAgaWYgKG93bmVkLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHNlbGwgPSBvd25lZFswXTtcbiAgICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3NlbGwudGlsZUluZGV4XTtcbiAgICAgIGNvbnN0IHJlZnVuZCA9IE1hdGgucm91bmQoKChkZWYucHJpY2UgPz8gMTUwKSArIChkZWYudXBncmFkZUNvc3QgPz8gMTAwKSAqIHNlbGwudGllcikgKiAwLjY1KTtcbiAgICAgIHNlbGwub3duZXJJZCA9IG51bGw7XG4gICAgICBzZWxsLnRpZXIgPSAwO1xuICAgICAgc2VsbC5jb0ludmVzdG9ycyA9IFtdO1xuICAgICAgcGxheWVyLmNhc2ggKz0gcmVmdW5kO1xuICAgICAgdGhpcy5hZGRMb2coYCR7cGxheWVyLm5hbWV9IGxpcXVpZGF0ZWQgJHtkZWYubmFtZX0gZm9yICQke3JlZnVuZH0gdG8gc3RheSBzb2x2ZW50IWAsICcjRkY5RjQzJyk7XG4gICAgICB0aGlzLmVtaXQoJ3Byb3BlcnRpZXNDaGFuZ2VkJyk7XG4gICAgICBpZiAocGxheWVyLmNhc2ggPCAwKSB7XG4gICAgICAgIHRoaXMuY2hlY2tCYW5rcnVwdGN5KHBsYXllcik7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgcGxheWVyLmJhbmtydXB0ID0gdHJ1ZTtcbiAgICBwbGF5ZXIuY2FzaCA9IDA7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmFua3J1cHQnKTtcbiAgICB0aGlzLmFkZExvZyhgJHtwbGF5ZXIubmFtZX0gd2VudCBCQU5LUlVQVCBhbmQgaXMgZWxpbWluYXRlZCFgLCAnI0ZGNUU5QycpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hBY3Rpb25CcmllZigpOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gJ2V2ZW50X2Jhbm5lcic7XG4gICAgdGhpcy5waGFzZVRpbWVyID0gMC41NTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHJpdmF0ZSBwYXlDb0ludmVzdG1lbnREaXZpZGVuZHMocGxheWVyOiBQbGF5ZXJTdGF0ZSk6IHZvaWQge1xuICAgIGxldCBkaXZpZGVuZCA9IDA7XG4gICAgY29uc3QgcmF0ZSA9IHBsYXllci5wZXJrcy5pbmNsdWRlcygnY29faW52ZXN0X2Jvb3N0JykgPyAwLjAwOCA6IDAuMDA0O1xuICAgIGZvciAoY29uc3QgcHJvcCBvZiB0aGlzLnByb3BlcnRpZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChwcm9wLnRpZXIgPT09IDMgJiYgcHJvcC5jb0ludmVzdG9ycy5pbmNsdWRlcyhwbGF5ZXIuaWQpKSB7XG4gICAgICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3Byb3AudGlsZUluZGV4XTtcbiAgICAgICAgY29uc3QgdG93ZXJWYWwgPSAoZGVmLnByaWNlID8/IDI1MCkgKyAoZGVmLnVwZ3JhZGVDb3N0ID8/IDE4MCkgKiAzO1xuICAgICAgICBkaXZpZGVuZCArPSBNYXRoLm1heCgxMiwgTWF0aC5yb3VuZCh0b3dlclZhbCAqIHJhdGUpKTtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGRpdmlkZW5kID4gMCkge1xuICAgICAgcGxheWVyLmNhc2ggKz0gZGl2aWRlbmQ7XG4gICAgICB0aGlzLmFkZExvZyhgQ28tSW52ZXN0bWVudCBEaXZpZGVuZDogJHtwbGF5ZXIubmFtZX0gZWFybmVkICskJHtkaXZpZGVuZH0gKCR7KHJhdGUgKiAxMDApLnRvRml4ZWQoMSl9JSkhYCwgJyM0QUU4RkYnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VUdXJuKCk6IHZvaWQge1xuICAgIC8vIEVhc2UgY2FtZXJhIHNtb290aGx5IGJhY2sgb3V0IHRvIG92ZXJ2aWV3IVxuICAgIHRoaXMuZW1pdCgnY2FtZXJhTW9kZScsICdvdmVydmlldycpO1xuXG4gICAgLy8gQ2hlY2sgd2luL2xvc3MgY29uZGl0aW9uc1xuICAgIGNvbnN0IGFsaXZlID0gdGhpcy5wbGF5ZXJzLmZpbHRlcigocCkgPT4gIXAuYmFua3J1cHQpO1xuICAgIGNvbnN0IHNvbG9IdW1hbkJhbmtydXB0ID1cbiAgICAgICF0aGlzLmlzTG9jYWxNdWx0aXBsYXllciAmJiBCb29sZWFuKHRoaXMucGxheWVycy5maW5kKChwKSA9PiBwLmlzSHVtYW4pPy5iYW5rcnVwdCk7XG4gICAgaWYgKGFsaXZlLmxlbmd0aCA8PSAxIHx8IHNvbG9IdW1hbkJhbmtydXB0KSB7XG4gICAgICB0aGlzLmVuZE1hdGNoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSB0byBuZXh0IG5vbi1iYW5rcnVwdCBwbGF5ZXJcbiAgICBsZXQgbmV4dElkeCA9IHRoaXMuYWN0aXZlUGxheWVySW5kZXg7XG4gICAgbGV0IHdyYXBwZWRSb3VuZCA9IGZhbHNlO1xuICAgIGZvciAobGV0IHN0ZXAgPSAwOyBzdGVwIDwgdGhpcy5wbGF5ZXJzLmxlbmd0aDsgc3RlcCsrKSB7XG4gICAgICBuZXh0SWR4ID0gKG5leHRJZHggKyAxKSAlIHRoaXMucGxheWVycy5sZW5ndGg7XG4gICAgICBpZiAobmV4dElkeCA9PT0gMCkgd3JhcHBlZFJvdW5kID0gdHJ1ZTtcbiAgICAgIGlmICghdGhpcy5wbGF5ZXJzW25leHRJZHhdLmJhbmtydXB0KSBicmVhaztcbiAgICB9XG5cbiAgICB0aGlzLmFjdGl2ZVBsYXllckluZGV4ID0gbmV4dElkeDtcblxuICAgIGlmICh3cmFwcGVkUm91bmQpIHtcbiAgICAgIHRoaXMucm91bmQrKztcbiAgICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50KSB7XG4gICAgICAgIHRoaXMuYWN0aXZlRXZlbnQudHVybnNMZWZ0LS07XG4gICAgICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50LnR1cm5zTGVmdCA8PSAwKSB7XG4gICAgICAgICAgdGhpcy5hZGRMb2coYEV2ZW50IGVuZGVkOiAke3RoaXMuYWN0aXZlRXZlbnQubmFtZX0uYCwgJyM5OTk5YWEnKTtcbiAgICAgICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3Byb3BlcnRpZXNDaGFuZ2VkJyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnJvdW5kID4gdGhpcy5tYXhSb3VuZHMpIHtcbiAgICAgICAgdGhpcy5lbmRNYXRjaCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbmV4dFBsYXllciA9IHRoaXMuYWN0aXZlUGxheWVyO1xuICAgIHRoaXMucGF5Q29JbnZlc3RtZW50RGl2aWRlbmRzKG5leHRQbGF5ZXIpO1xuXG4gICAgdGhpcy5waGFzZSA9ICdhd2FpdF9yb2xsJztcbiAgICB0aGlzLnBoYXNlVGltZXIgPSBuZXh0UGxheWVyLmlzSHVtYW4gPyAwIDogMC43O1xuICAgIHRoaXMuZW1pdCgnaGlnaGxpZ2h0VGlsZScsIG51bGwpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIGVuZE1hdGNoKCk6IHZvaWQge1xuICAgIGNvbnN0IHJhbmtlZCA9IFsuLi50aGlzLnBsYXllcnNdLnNvcnQoKGEsIGIpID0+IHtcbiAgICAgIGlmIChhLmJhbmtydXB0ICE9PSBiLmJhbmtydXB0KSByZXR1cm4gYS5iYW5rcnVwdCA/IDEgOiAtMTtcbiAgICAgIHJldHVybiB0aGlzLmdldE5ldFdvcnRoKGIpIC0gdGhpcy5nZXROZXRXb3J0aChhKTtcbiAgICB9KTtcbiAgICB0aGlzLndpbm5lciA9IHJhbmtlZFswXSA/PyBudWxsO1xuICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLnBoYXNlID0gJ2dhbWVvdmVyJztcbiAgICB0aGlzLm1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmJvdFN0YXR1c0Jhbm5lciA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCdjYW1lcmFNb2RlJywgJ292ZXJ2aWV3Jyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCB0aGlzLndpbm5lcj8uaXNIdW1hbiA/ICd3aW4nIDogJ2JhbmtydXB0Jyk7XG4gICAgdGhpcy5lbWl0KCdtYXRjaEZpbmlzaGVkJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxufVxuIiwgImV4cG9ydCB0eXBlIFNjcmVlblN0YXRlID0gJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdnYW1lb3Zlcic7XG5cbmV4cG9ydCB0eXBlIEF2YXRhcklkID0gJ2Nyb3duJyB8ICdzbmVha2VyJyB8ICdjYXQnIHwgJ2Jvb21ib3gnO1xuXG5leHBvcnQgdHlwZSBUaWxlS2luZCA9ICdzdGFydCcgfCAncHJvcGVydHknIHwgJ2V2ZW50JyB8ICdwZXJrJyB8ICd0YXgnIHwgJ2xvdW5nZScgfCAnbWFya2V0JztcblxuZXhwb3J0IHR5cGUgRGlzdHJpY3RJZCA9ICduZW9uJyB8ICdjaHJvbWUnIHwgJ3Zpb2xldCcgfCAnc29sYXInIHwgJ2N5YmVyJyB8ICdhcGV4JztcblxuZXhwb3J0IGludGVyZmFjZSBEaXN0cmljdERlZiB7XG4gIGlkOiBEaXN0cmljdElkO1xuICBuYW1lOiBzdHJpbmc7XG4gIGNvbG9yOiBzdHJpbmc7XG4gIHByb3BlcnR5SW5kaWNlczogbnVtYmVyW107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVGlsZURlZiB7XG4gIGluZGV4OiBudW1iZXI7XG4gIGtpbmQ6IFRpbGVLaW5kO1xuICBuYW1lOiBzdHJpbmc7XG4gIHNob3J0TmFtZTogc3RyaW5nO1xuICBkaXN0cmljdD86IERpc3RyaWN0SWQ7XG4gIHByaWNlPzogbnVtYmVyO1xuICBiYXNlUmVudD86IG51bWJlcjtcbiAgdXBncmFkZUNvc3Q/OiBudW1iZXI7XG4gIGNvbG9yOiBzdHJpbmc7XG4gIGljb246IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBQcm9wZXJ0eVN0YXRlIHtcbiAgdGlsZUluZGV4OiBudW1iZXI7XG4gIG93bmVySWQ6IHN0cmluZyB8IG51bGw7XG4gIHRpZXI6IDAgfCAxIHwgMiB8IDM7IC8vIDAgPSBlbXB0eSBsb3QsIDEgPSBraW9zaywgMiA9IGxvZnQsIDMgPSB0b3dlclxuICBjb0ludmVzdG9yczogc3RyaW5nW107IC8vIHBsYXllciBJRHMgY28taW52ZXN0aW5nIGluIGEgVGllciAzIHRvd2VyXG59XG5cbmV4cG9ydCB0eXBlIFBlcmtJZCA9XG4gIHwgJ2xhbmRpbmdfdGl0aGUnXG4gIHwgJ3Bhc3NfYnlfdG9sbCdcbiAgfCAnY29faW52ZXN0X2Jvb3N0J1xuICB8ICdkaXN0cmljdF9tYWduYXRlJ1xuICB8ICdyZW5vdmF0aW9uX2NvdXBvbidcbiAgfCAnYXVkaXRfc2hpZWxkJztcblxuZXhwb3J0IGludGVyZmFjZSBQZXJrRGVmIHtcbiAgaWQ6IFBlcmtJZDtcbiAgbmFtZTogc3RyaW5nO1xuICBiYWRnZTogc3RyaW5nO1xuICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5leHBvcnQgdHlwZSBXaWxkY2FyZEV2ZW50SWQgPSAnbWFya2V0X2NyYXNoJyB8ICd0YXhfYXVkaXQnIHwgJ2Jsb2NrYWRlX3Jpb3QnIHwgJ25lb25fYm9vbSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWN0aXZlV29ybGRFdmVudCB7XG4gIGlkOiBXaWxkY2FyZEV2ZW50SWQ7XG4gIG5hbWU6IHN0cmluZztcbiAgZGVzY3JpcHRpb246IHN0cmluZztcbiAgdHVybnNMZWZ0OiBudW1iZXI7XG4gIHRhcmdldERpc3RyaWN0PzogRGlzdHJpY3RJZDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXaWxkY2FyZFJldmVhbFBheWxvYWQge1xuICBpZDogV2lsZGNhcmRFdmVudElkO1xuICB0aXRsZTogc3RyaW5nO1xuICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICB0YWc6IHN0cmluZztcbiAgYWNjZW50OiBzdHJpbmc7XG4gIHRyaWdnZXJlZEJ5OiBzdHJpbmc7XG4gIGlzSHVtYW46IGJvb2xlYW47XG4gIHR1cm5zTGVmdDogbnVtYmVyO1xuICB0YXJnZXREaXN0cmljdE5hbWU/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCB0eXBlIEJvdFBlcnNvbmFsaXR5ID0gJ2FnZ3Jlc3NpdmUnIHwgJ2NhdXRpb3VzJyB8ICdidWlsZGVyJztcblxuZXhwb3J0IGludGVyZmFjZSBQbGF5ZXJTdGF0ZSB7XG4gIGlkOiBzdHJpbmc7XG4gIG5hbWU6IHN0cmluZztcbiAgaXNIdW1hbjogYm9vbGVhbjtcbiAgYXZhdGFyOiBBdmF0YXJJZDtcbiAgY29sb3I6IHN0cmluZztcbiAgcGVyc29uYWxpdHk/OiBCb3RQZXJzb25hbGl0eTtcbiAgY2FzaDogbnVtYmVyO1xuICB0aWxlSW5kZXg6IG51bWJlcjtcbiAgYmFua3J1cHQ6IGJvb2xlYW47XG4gIHBlcmtzOiBQZXJrSWRbXTtcbiAgbGFwc0NvbXBsZXRlZDogbnVtYmVyO1xufVxuXG5leHBvcnQgdHlwZSBUdXJuUGhhc2UgPVxuICB8ICdhd2FpdF9yb2xsJ1xuICB8ICdyb2xsaW5nJ1xuICB8ICdtb3ZpbmcnXG4gIHwgJ2RlY2lzaW9uJ1xuICB8ICdib3RfdGhpbmtpbmcnXG4gIHwgJ2V2ZW50X2Jhbm5lcidcbiAgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgaW50ZXJmYWNlIE1vZGFsUHJvbXB0IHtcbiAgdHlwZTpcbiAgICB8ICdidXlfcHJvcGVydHknXG4gICAgfCAnbGFuZF9vd25lZCdcbiAgICB8ICdvcHBvbmVudF9wcm9wZXJ0eSdcbiAgICB8ICdidXlvdXRfb2ZmZXInXG4gICAgfCAncGVya19waWNrJ1xuICAgIHwgJ2V2ZW50X2FsZXJ0J1xuICAgIHwgJ3VwZ3JhZGVfZHJhd2VyJztcbiAgdGlsZUluZGV4PzogbnVtYmVyO1xuICByZW50RHVlPzogbnVtYmVyO1xuICBidXlvdXRDb3N0PzogbnVtYmVyO1xuICBjb0ludmVzdENvc3Q/OiBudW1iZXI7XG4gIGNhbkNvSW52ZXN0PzogYm9vbGVhbjtcbiAgb2ZmZXJGcm9tUGxheWVySWQ/OiBzdHJpbmc7XG4gIHBlcmtDaG9pY2VzPzogUGVya0RlZltdO1xuICBldmVudFRpdGxlPzogc3RyaW5nO1xuICBldmVudEJvZHk/OiBzdHJpbmc7XG4gIGV2ZW50VGFnPzogc3RyaW5nO1xuICBldmVudEFjY2VudD86IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBMb2dFbnRyeSB7XG4gIGlkOiBudW1iZXI7XG4gIHRleHQ6IHN0cmluZztcbiAgYWNjZW50OiBzdHJpbmc7XG59XG5cbmV4cG9ydCB0eXBlIFJvdW5kUHJlc2V0SWQgPSAnYmFzaWMnIHwgJ2J1c2luZXNzbWFuJyB8ICdwcm8nO1xuZXhwb3J0IHR5cGUgQm90RGlmZmljdWx0eSA9ICdub3JtYWwnIHwgJ21lZGl1bSc7XG5leHBvcnQgdHlwZSBHYW1lTW9kZSA9ICdib3RzJyB8ICdsb2NhbCc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUm91bmRQcmVzZXREZWYge1xuICBpZDogUm91bmRQcmVzZXRJZDtcbiAgbGFiZWw6IHN0cmluZztcbiAgcm91bmRzOiAyMCB8IDQwIHwgNjA7XG4gIGJvdERpZmZpY3VsdHk6IEJvdERpZmZpY3VsdHk7XG4gIG5vdGU6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFJPVU5EX1BSRVNFVFM6IFJvdW5kUHJlc2V0RGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2Jhc2ljJyxcbiAgICBsYWJlbDogJ0Jhc2ljJyxcbiAgICByb3VuZHM6IDIwLFxuICAgIGJvdERpZmZpY3VsdHk6ICdub3JtYWwnLFxuICAgIG5vdGU6ICdTdGFuZGFyZCBib3QgZGlmZmljdWx0eScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2J1c2luZXNzbWFuJyxcbiAgICBsYWJlbDogJ0J1c2luZXNzbWFuJyxcbiAgICByb3VuZHM6IDQwLFxuICAgIGJvdERpZmZpY3VsdHk6ICdub3JtYWwnLFxuICAgIG5vdGU6ICdTdGFuZGFyZCBib3QgZGlmZmljdWx0eScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3BybycsXG4gICAgbGFiZWw6ICdQcm8nLFxuICAgIHJvdW5kczogNjAsXG4gICAgYm90RGlmZmljdWx0eTogJ21lZGl1bScsXG4gICAgbm90ZTogJ01lZGl1bSBib3QgZGlmZmljdWx0eScsXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVDb25maWcge1xuICBtb2RlOiBHYW1lTW9kZTtcbiAgYm90Q291bnQ6IDEgfCAyIHwgMztcbiAgbG9jYWxQbGF5ZXJDb3VudDogMiB8IDMgfCA0O1xuICBwbGF5ZXJBdmF0YXI6IEF2YXRhcklkO1xuICBwbGF5ZXJDb2xvcjogc3RyaW5nO1xuICBtYXhSb3VuZHM6IDIwIHwgNDAgfCA2MDtcbiAgcm91bmRQcmVzZXQ6IFJvdW5kUHJlc2V0SWQ7XG4gIGJvdERpZmZpY3VsdHk6IEJvdERpZmZpY3VsdHk7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2F2ZWRNYXRjaFN0YXRlIHtcbiAgc2NoZW1hVmVyc2lvbjogMTtcbiAgc2F2ZWRBdDogbnVtYmVyO1xuICBjb25maWc6IEdhbWVDb25maWc7XG4gIHBsYXllcnM6IFBsYXllclN0YXRlW107XG4gIHByb3BlcnRpZXM6IFByb3BlcnR5U3RhdGVbXTtcbiAgYWN0aXZlUGxheWVySW5kZXg6IG51bWJlcjtcbiAgcm91bmQ6IG51bWJlcjtcbiAgbWF4Um91bmRzOiAyMCB8IDQwIHwgNjA7XG4gIHJvdW5kUHJlc2V0OiBSb3VuZFByZXNldElkO1xuICBib3REaWZmaWN1bHR5OiBCb3REaWZmaWN1bHR5O1xuICBsYXN0RGljZTogW251bWJlciwgbnVtYmVyXTtcbiAgYWN0aXZlRXZlbnQ6IEFjdGl2ZVdvcmxkRXZlbnQgfCBudWxsO1xuICBwaGFzZTogVHVyblBoYXNlO1xuICBtb2RhbDogTW9kYWxQcm9tcHQgfCBudWxsO1xuICB3aWxkY2FyZFJldmVhbDogV2lsZGNhcmRSZXZlYWxQYXlsb2FkIHwgbnVsbDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBHYW1lSGFuZGxlIHtcbiAgc3RhdGU6IHtcbiAgICBzY3JlZW46IFNjcmVlblN0YXRlO1xuICAgIHNjb3JlOiBudW1iZXI7XG4gICAgbGl2ZXM6IG51bWJlcjtcbiAgICByb3VuZDogbnVtYmVyO1xuICAgIG1heFJvdW5kczogbnVtYmVyO1xuICAgIGJvdERpZmZpY3VsdHk6IEJvdERpZmZpY3VsdHk7XG4gICAgbW9kZTogR2FtZU1vZGU7XG4gICAgc2xvd01vdmVtZW50czogYm9vbGVhbjtcbiAgICBwaGFzZTogVHVyblBoYXNlO1xuICAgIGFjdGl2ZVBsYXllcklkOiBzdHJpbmc7XG4gICAgcGxheWVyOiB7XG4gICAgICBjYXNoOiBudW1iZXI7XG4gICAgICBuZXRXb3J0aDogbnVtYmVyO1xuICAgICAgdGlsZUluZGV4OiBudW1iZXI7XG4gICAgICBwcm9wZXJ0aWVzOiBudW1iZXI7XG4gICAgICBkaXN0cmljdHM6IG51bWJlcjtcbiAgICAgIHBlcmtzOiBudW1iZXI7XG4gICAgfTtcbiAgICBwbGF5ZXJzQ291bnQ6IG51bWJlcjtcbiAgICBhY3RpdmVFdmVudDogc3RyaW5nIHwgbnVsbDtcbiAgICB3aW5uZXJOYW1lOiBzdHJpbmcgfCBudWxsO1xuICB9O1xuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZDtcbiAgcGF1c2UoKTogdm9pZDtcbiAgcmVzdW1lKCk6IHZvaWQ7XG4gIHRyaWdnZXJSb2xsKCk6IHZvaWQ7XG4gIHN0YXJ0TWF0Y2goYm90Q291bnQ/OiAxIHwgMiB8IDMsIG1heFJvdW5kcz86IDIwIHwgNDAgfCA2MCwgbW9kZT86IEdhbWVNb2RlLCBsb2NhbFBsYXllckNvdW50PzogMiB8IDMgfCA0KTogdm9pZDtcbn1cblxuZGVjbGFyZSBnbG9iYWwge1xuICBpbnRlcmZhY2UgV2luZG93IHtcbiAgICBnYW1lPzogR2FtZUhhbmRsZTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQXZhdGFySWQgfSBmcm9tICcuL3R5cGVzJztcblxuLyoqXG4gKiBDdXN0b20tZHJhd24gWTJLIHNrZXRjaCAmIHN0cmVldHdlYXIgU1ZHIGljb24gc2V0IGluc3BpcmVkIGJ5IGNocm9tZSBzdGFycyxcbiAqIG9yYml0aW5nIHNwYXJrbGVzLCB3aXJlZnJhbWUgZ2xvYmVzLCBqYWdnZWQgYnVyc3RzLCBhbmQgc3RpY2tlciBzdGFtcHMuXG4gKi9cbmV4cG9ydCBjb25zdCBZMktfSUNPTlMgPSB7XG4gIHNwYXJrbGU0OiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgMS41QzEyLjcgNy44IDE2LjIgMTEuMyAyMi41IDEyQzE2LjIgMTIuNyAxMi43IDE2LjIgMTIgMjIuNUMxMS4zIDE2LjIgNy44IDEyLjcgMS41IDEyQzcuOCAxMS4zIDExLjMgNy44IDEyIDEuNVpcIi8+PC9zdmc+YCxcblxuICBzcGFya2xlQ2x1c3RlcjogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyOCAyNFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEwIDJDMTAuNSA2LjggMTMuMiA5LjUgMTggMTBDMTMuMiAxMC41IDEwLjUgMTMuMiAxMCAxOEM5LjUgMTMuMiA2LjggMTAuNSAyIDEwQzYuOCA5LjUgOS41IDYuOCAxMCAyWlwiLz48cGF0aCBkPVwiTTIxIDExQzIxLjMgMTMuNiAyMi44IDE1LjEgMjUuNSAxNS41QzIyLjggMTUuOSAyMS4zIDE3LjQgMjEgMjBDMjAuNyAxNy40IDE5LjIgMTUuOSAxNi41IDE1LjVDMTkuMiAxNS4xIDIwLjcgMTMuNiAyMSAxMVpcIi8+PC9zdmc+YCxcblxuICBvcmJpdFN0YXI6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjEuOFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48ZWxsaXBzZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHJ4PVwiMTBcIiByeT1cIjQuNVwiIHRyYW5zZm9ybT1cInJvdGF0ZSgtMjQgMTIgMTIpXCIvPjxwYXRoIGQ9XCJNMTIgNS41QzEyLjQgOS4yIDE0LjMgMTEuMSAxOCAxMS41QzE0LjMgMTEuOSAxMi40IDEzLjggMTIgMTcuNUMxMS42IDEzLjggOS43IDExLjkgNiAxMS41QzkuNyAxMS4xIDExLjYgOS4yIDEyIDUuNVpcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiLz48L3N2Zz5gLFxuXG4gIGdsb2JlOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIxLjlcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjkuNVwiLz48ZWxsaXBzZSBjeD1cIjEyXCIgY3k9XCIxMlwiIHJ4PVwiNC41XCIgcnk9XCI5LjVcIi8+PHBhdGggZD1cIk0yLjUgMTJIMjEuNU00LjUgNy41SDE5LjVNNC41IDE2LjVIMTkuNVwiLz48L3N2Zz5gLFxuXG4gIHN0YXJidXJzdDogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTEyIDEuNUwxNC4yIDcuNEwyMC40IDQuOEwxNy40IDEwLjRMMjMgMTIuNUwxNy4yIDE0LjZMMTkuOCAyMC40TDE0IDE3LjRMMTIgMjNMOS44IDE3LjJMNCAyMEw2LjggMTQuNEwxIDEyTDYuOCA5LjhMNC4yIDQuMkwxMCA3LjJMMTIgMS41WlwiLz48L3N2Zz5gLFxuXG4gIGNyb3NzaGFpcjogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjYuNVwiLz48cGF0aCBkPVwiTTEyIDJWNi41TTEyIDE3LjVWMjJNMiAxMkg2LjVNMTcuNSAxMkgyMlwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjEuNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJub25lXCIvPjwvc3ZnPmAsXG5cbiAgZGlhbW9uZDogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBvbHlnb24gcG9pbnRzPVwiNiw0IDE4LDQgMjIsMTAgMTIsMjEgMiwxMFwiLz48cGF0aCBkPVwiTTIgMTBIMjJNNiA0TDkgMTBMMTIgMjFMMTUgMTBMMTggNFwiLz48L3N2Zz5gLFxuXG4gIGJhcmNvZGU6IGA8c3ZnIGNsYXNzPVwieTJrLXN2ZyB5Mmstc3ZnLXdpZGVcIiB2aWV3Qm94PVwiMCAwIDQwIDE2XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxyZWN0IHg9XCIxXCIgeT1cIjFcIiB3aWR0aD1cIjNcIiBoZWlnaHQ9XCIxNFwiLz48cmVjdCB4PVwiNlwiIHk9XCIxXCIgd2lkdGg9XCIxLjVcIiBoZWlnaHQ9XCIxNFwiLz48cmVjdCB4PVwiOS41XCIgeT1cIjFcIiB3aWR0aD1cIjRcIiBoZWlnaHQ9XCIxNFwiLz48cmVjdCB4PVwiMTUuNVwiIHk9XCIxXCIgd2lkdGg9XCIyXCIgaGVpZ2h0PVwiMTRcIi8+PHJlY3QgeD1cIjE5LjVcIiB5PVwiMVwiIHdpZHRoPVwiMS41XCIgaGVpZ2h0PVwiMTRcIi8+PHJlY3QgeD1cIjIzXCIgeT1cIjFcIiB3aWR0aD1cIjQuNVwiIGhlaWdodD1cIjE0XCIvPjxyZWN0IHg9XCIyOS41XCIgeT1cIjFcIiB3aWR0aD1cIjJcIiBoZWlnaHQ9XCIxNFwiLz48cmVjdCB4PVwiMzMuNVwiIHk9XCIxXCIgd2lkdGg9XCIxLjVcIiBoZWlnaHQ9XCIxNFwiLz48cmVjdCB4PVwiMzYuNVwiIHk9XCIxXCIgd2lkdGg9XCIyLjVcIiBoZWlnaHQ9XCIxNFwiLz48L3N2Zz5gLFxuXG4gIGRpY2U6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHJlY3QgeD1cIjNcIiB5PVwiM1wiIHdpZHRoPVwiMThcIiBoZWlnaHQ9XCIxOFwiIHJ4PVwiNFwiLz48Y2lyY2xlIGN4PVwiOC41XCIgY3k9XCI4LjVcIiByPVwiMS41XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIHN0cm9rZT1cIm5vbmVcIi8+PGNpcmNsZSBjeD1cIjE1LjVcIiBjeT1cIjguNVwiIHI9XCIxLjVcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiLz48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjEuNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJub25lXCIvPjxjaXJjbGUgY3g9XCI4LjVcIiBjeT1cIjE1LjVcIiByPVwiMS41XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIHN0cm9rZT1cIm5vbmVcIi8+PGNpcmNsZSBjeD1cIjE1LjVcIiBjeT1cIjE1LjVcIiByPVwiMS41XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIHN0cm9rZT1cIm5vbmVcIi8+PC9zdmc+YCxcblxuICBidWlsZDogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00IDIxSDIwTTYgMjFWOUwxMiA0TDE4IDlWMjFcIi8+PHBhdGggZD1cIk0xMiAxMFYxNk05LjUgMTIuNUwxMiAxMEwxNC41IDEyLjVcIi8+PC9zdmc+YCxcblxuICBib29rOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQgNS41QTIuNSAyLjUgMCAwIDEgNi41IDNIMjBWMTlINi41QTIuNSAyLjUgMCAwIDAgNCAyMVY1LjVaXCIvPjxwYXRoIGQ9XCJNNCAxOC41QTIuNSAyLjUgMCAwIDEgNi41IDE2SDIwXCIvPjxwYXRoIGQ9XCJNOSA3LjVIMTZNOSAxMUgxNFwiLz48L3N2Zz5gLFxuXG4gIG1lbnU6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQgN0gyME00IDEySDE2TTQgMTdIMjBcIi8+PGNpcmNsZSBjeD1cIjE5LjVcIiBjeT1cIjEyXCIgcj1cIjEuNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJub25lXCIvPjwvc3ZnPmAsXG5cbiAgc2V0dGluZ3M6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjMuNVwiLz48cGF0aCBkPVwiTTEyIDIuNVY1TTEyIDE5VjIxLjVNNC41IDYuNUw2LjUgOE0xNy41IDE2TDE5LjUgMTcuNU0yLjUgMTJINU0xOSAxMkgyMS41TTQuNSAxNy41TDYuNSAxNk0xNy41IDhMMTkuNSA2LjVcIi8+PC9zdmc+YCxcblxuICBzb3VuZE9uOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cG9seWdvbiBwb2ludHM9XCI0LDkgOSw5IDE0LDUgMTQsMTkgOSwxNSA0LDE1XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiLz48cGF0aCBkPVwiTTE3LjUgOC41QzE5IDEwLjMgMTkgMTMuNyAxNy41IDE1LjVNMjAgNkMyMi40IDkuMiAyMi40IDE0LjggMjAgMThcIi8+PC9zdmc+YCxcblxuICBzb3VuZE9mZjogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi4xXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBvbHlnb24gcG9pbnRzPVwiNCw5IDksOSAxNCw1IDE0LDE5IDksMTUgNCwxNVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIi8+PHBhdGggZD1cIk0xNyA5TDIyIDE1TTIyIDlMMTcgMTVcIi8+PC9zdmc+YCxcblxuICBwbGF5OiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNi41IDQuNUwyMCAxMkw2LjUgMTkuNVY0LjVaXCIvPjwvc3ZnPmAsXG5cbiAgYXJyb3dSaWdodDogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi40XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk00IDEySDE5TTEzLjUgNi41TDE5LjUgMTJMMTMuNSAxNy41XCIvPjwvc3ZnPmAsXG5cbiAgcGx1czogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi42XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgNVYxOU01IDEySDE5XCIvPjwvc3ZnPmAsXG5cbiAgY2hlY2s6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuNlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNC41IDEyLjVMOS41IDE3LjVMMTkuNSA2LjVcIi8+PC9zdmc+YCxcblxuICBjbG9zZTogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMi41XCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNiA2TDE4IDE4TTE4IDZMNiAxOFwiLz48L3N2Zz5gLFxuXG4gIGJvbHQ6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0xMy41IDJMNC41IDEzLjVIMTEuNUwxMC41IDIyTDE5LjUgMTAuNUgxMi41TDEzLjUgMlpcIi8+PC9zdmc+YCxcblxuICBjb2luOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjlcIi8+PHBhdGggZD1cIk0xMiA2LjVWMTcuNU0xNC44IDkuMkMxNC44IDggMTMuNiA3LjMgMTIgNy4zQzEwLjQgNy4zIDkuMyA4IDkuMyA5LjJDOS4zIDEwLjUgMTAuNSAxMS4xIDEyLjIgMTEuNUMxMy45IDExLjkgMTUgMTIuNiAxNSAxNEMxNSAxNS40IDEzLjcgMTYuMyAxMiAxNi4zQzEwLjMgMTYuMyA5LjEgMTUuNSA5LjEgMTQuMlwiLz48L3N2Zz5gLFxuXG4gIHBlcmNlbnQ6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMlwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTE4LjUgNS41TDUuNSAxOC41XCIvPjxjaXJjbGUgY3g9XCI3LjVcIiBjeT1cIjcuNVwiIHI9XCIyLjVcIi8+PGNpcmNsZSBjeD1cIjE2LjVcIiBjeT1cIjE2LjVcIiByPVwiMi41XCIvPjwvc3ZnPmAsXG5cbiAgYnVpbGRpbmc6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMyAyMUgyMVwiLz48cGF0aCBkPVwiTTUgMjFWNkwxMiAzTDE5IDZWMjFcIi8+PHBhdGggZD1cIk05IDkuNUgxMC41TTEzLjUgOS41SDE1TTkgMTMuNUgxMC41TTEzLjUgMTMuNUgxNVwiLz48cGF0aCBkPVwiTTEwLjUgMjFWMTcuNUgxMy41VjIxXCIvPjwvc3ZnPmAsXG5cbiAgdXNlcnM6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxjaXJjbGUgY3g9XCI5XCIgY3k9XCI4LjVcIiByPVwiMy4yXCIvPjxwYXRoIGQ9XCJNMy41IDE5LjVDMy41IDE2LjIgNS45IDE0IDkgMTRDMTIuMSAxNCAxNC41IDE2LjIgMTQuNSAxOS41XCIvPjxjaXJjbGUgY3g9XCIxNi44XCIgY3k9XCI5LjVcIiByPVwiMi40XCIvPjxwYXRoIGQ9XCJNMTYuOCAxNC41QzE5IDE0LjUgMjAuOCAxNi4yIDIwLjggMTkuNVwiLz48L3N2Zz5gLFxuXG4gIHNsb3dNb3ZlOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjFcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEzXCIgcj1cIjcuNVwiLz48cGF0aCBkPVwiTTEyIDlWMTNMMTUgMTVcIi8+PHBhdGggZD1cIk05LjUgM0gxNC41TTEyIDNWNS41XCIvPjwvc3ZnPmAsXG5cbiAgcmVwbGF5OiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTQuNSAxMkE3LjUgNy41IDAgMSAwIDcgNi40TDQuNSA4LjVcIi8+PHBhdGggZD1cIk00LjUgNFY4LjVIOVwiLz48L3N2Zz5gLFxuXG4gIGhvbWU6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMVwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMy41IDExTDEyIDRMMjAuNSAxMVwiLz48cGF0aCBkPVwiTTYgMTBWMTkuNUgxOFYxMFwiLz48L3N2Zz5gLFxuXG4gIHdhcm5pbmc6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjIuMVwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMTIgMy41TDIxIDE5LjVIM0wxMiAzLjVaXCIvPjxwYXRoIGQ9XCJNMTIgOS41VjE0XCIvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTdcIiByPVwiMVwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBzdHJva2U9XCJub25lXCIvPjwvc3ZnPmAsXG5cbiAgLy8gQ3VzdG9tIFkySyBza2V0Y2ggYXZhdGFyIGljb25zXG4gIGNyb3duOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNMyAxOEw0LjUgOEw5LjUgMTJMMTIgNS41TDE0LjUgMTJMMTkuNSA4TDIxIDE4SDNaTTQgMTkuNUgyMFYyMS41SDRWMTkuNVpcIi8+PC9zdmc+YCxcblxuICBzbmVha2VyOiBgPHN2ZyBjbGFzcz1cInkyay1zdmdcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCJjdXJyZW50Q29sb3JcIiBzdHJva2Utd2lkdGg9XCIyXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHBhdGggZD1cIk0zLjUgMTUuNVYxMUw3LjUgNy41TDEwLjUgMTAuNUwxNC41IDExLjVMMTkuNSAxM0MyMC42IDEzLjMgMjEuNSAxNC4zIDIxLjUgMTUuNVYxNy41SDMuNVYxNS41WlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiBmaWxsLW9wYWNpdHk9XCIwLjJcIi8+PHBhdGggZD1cIk0zLjUgMTcuNUgyMS41TTkuNSA5LjVMMTEuNSA4TTExLjUgMTFMMTMuNSA5LjVcIi8+PC9zdmc+YCxcblxuICBjYXQ6IGA8c3ZnIGNsYXNzPVwieTJrLXN2Z1wiIHZpZXdCb3g9XCIwIDAgMjQgMjRcIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIHN0cm9rZS13aWR0aD1cIjJcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBhcmlhLWhpZGRlbj1cInRydWVcIj48cGF0aCBkPVwiTTUgMTBWNC41TDkuNSA3LjVIMTQuNUwxOSA0LjVWMTBDMjAgMTEuNSAyMC41IDEzIDIwLjUgMTQuNUMyMC41IDE4IDE2LjggMjAuNSAxMiAyMC41QzcuMiAyMC41IDMuNSAxOCAzLjUgMTQuNUMzLjUgMTMgNCAxMS41IDUgMTBaXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIGZpbGwtb3BhY2l0eT1cIjAuMThcIi8+PGNpcmNsZSBjeD1cIjkuMlwiIGN5PVwiMTMuMlwiIHI9XCIxLjJcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiLz48Y2lyY2xlIGN4PVwiMTQuOFwiIGN5PVwiMTMuMlwiIHI9XCIxLjJcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiLz48cGF0aCBkPVwiTTExIDE2TDEyIDE3TDEzIDE2XCIvPjwvc3ZnPmAsXG5cbiAgYm9vbWJveDogYDxzdmcgY2xhc3M9XCJ5Mmstc3ZnXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlLXdpZHRoPVwiMlwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxwYXRoIGQ9XCJNNy41IDhWNS41SDE2LjVWOFwiLz48cmVjdCB4PVwiMi41XCIgeT1cIjhcIiB3aWR0aD1cIjE5XCIgaGVpZ2h0PVwiMTEuNVwiIHJ4PVwiMi41XCIvPjxjaXJjbGUgY3g9XCI3LjVcIiBjeT1cIjE0XCIgcj1cIjIuNlwiLz48Y2lyY2xlIGN4PVwiMTYuNVwiIGN5PVwiMTRcIiByPVwiMi42XCIvPjxyZWN0IHg9XCIxMC44XCIgeT1cIjEwLjhcIiB3aWR0aD1cIjIuNFwiIGhlaWdodD1cIjJcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgc3Ryb2tlPVwibm9uZVwiLz48L3N2Zz5gLFxufSBhcyBjb25zdDtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEF2YXRhckljb25TdmcoaWQ6IEF2YXRhcklkKTogc3RyaW5nIHtcbiAgcmV0dXJuIFkyS19JQ09OU1tpZF07XG59XG4iLCAiaW1wb3J0IHtcbiAgQUNDRU5UX0NPTE9SUyxcbiAgQVZBVEFSX09QVElPTlMsXG4gIEJPQVJEX1RJTEVTLFxuICBESVNUUklDVFMsXG4gIFBFUktTLFxuICBUSUVSX05BTUVTLFxufSBmcm9tICcuL2JvYXJkRGF0YSc7XG5pbXBvcnQgeyBHYW1lRW5naW5lIH0gZnJvbSAnLi9nYW1lRW5naW5lJztcbmltcG9ydCB0eXBlIHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpb01hbmFnZXInO1xuaW1wb3J0IHsgUk9VTkRfUFJFU0VUUyB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBBdmF0YXJJZCwgR2FtZUNvbmZpZywgR2FtZU1vZGUsIFJvdW5kUHJlc2V0SWQsIFNhdmVkTWF0Y2hTdGF0ZSwgV2lsZGNhcmRFdmVudElkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBZMktfSUNPTlMsIGdldEF2YXRhckljb25TdmcgfSBmcm9tICcuL3kya0ljb25zJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uRm9jdXNUaWxlPzogKHRpbGVJbmRleDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblN0YXJ0TmV3TWF0Y2g/OiAoKSA9PiB2b2lkO1xuICBvblJlc3VtZU1hdGNoPzogKCkgPT4gdm9pZDtcbiAgb25SZXNldFNhdmVkTWF0Y2g/OiAoKSA9PiB2b2lkO1xuICBvblF1aXRUb01lbnU/OiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVNsb3dNb3ZlbWVudHM/OiAoZW5hYmxlZDogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlPzogKG11dGVkOiBib29sZWFuKSA9PiB2b2lkO1xuICBvbk1lbnVQcmVmc0NoYW5nZWQ/OiAocHJlZnM6IEdhbWVDb25maWcpID0+IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGlzRGFya0FjY2VudChoZXg6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gaGV4LnRvVXBwZXJDYXNlKCkgPT09ICcjN0U1MEI1Jztcbn1cblxuZnVuY3Rpb24gZ2V0V2lsZGNhcmRFdmVudEljb24oaWQ6IFdpbGRjYXJkRXZlbnRJZCk6IHN0cmluZyB7XG4gIHN3aXRjaCAoaWQpIHtcbiAgICBjYXNlICdtYXJrZXRfY3Jhc2gnOlxuICAgICAgcmV0dXJuIFkyS19JQ09OUy53YXJuaW5nO1xuICAgIGNhc2UgJ3RheF9hdWRpdCc6XG4gICAgICByZXR1cm4gWTJLX0lDT05TLnBlcmNlbnQ7XG4gICAgY2FzZSAnYmxvY2thZGVfcmlvdCc6XG4gICAgICByZXR1cm4gWTJLX0lDT05TLnN0YXJidXJzdDtcbiAgICBjYXNlICduZW9uX2Jvb20nOlxuICAgICAgcmV0dXJuIFkyS19JQ09OUy5zcGFya2xlNDtcbiAgfVxufVxuXG5mdW5jdGlvbiBnZXRXaWxkY2FyZENhcmRNZXRhKGlkOiBXaWxkY2FyZEV2ZW50SWQpOiB7IHNlcmlhbDogc3RyaW5nOyBzdWl0OiBzdHJpbmc7IHN1YnR5cGU6IHN0cmluZyB9IHtcbiAgc3dpdGNoIChpZCkge1xuICAgIGNhc2UgJ21hcmtldF9jcmFzaCc6XG4gICAgICByZXR1cm4geyBzZXJpYWw6ICdXQy0wMScsIHN1aXQ6ICdcdTI1QkMnLCBzdWJ0eXBlOiAnR0xPQkFMIE1BUktFVCBFVkVOVCcgfTtcbiAgICBjYXNlICd0YXhfYXVkaXQnOlxuICAgICAgcmV0dXJuIHsgc2VyaWFsOiAnV0MtMDInLCBzdWl0OiAnJScsIHN1YnR5cGU6ICdDSVRZV0lERSBUQVggRVZFTlQnIH07XG4gICAgY2FzZSAnYmxvY2thZGVfcmlvdCc6XG4gICAgICByZXR1cm4geyBzZXJpYWw6ICdXQy0wMycsIHN1aXQ6ICdcdTI3MjYnLCBzdWJ0eXBlOiAnRElTVFJJQ1QgQkxPQ0tBREUnIH07XG4gICAgY2FzZSAnbmVvbl9ib29tJzpcbiAgICAgIHJldHVybiB7IHNlcmlhbDogJ1dDLTA0Jywgc3VpdDogJ1x1MjYwNScsIHN1YnR5cGU6ICdESVNUUklDVCBTVVJHRSBFVkVOVCcgfTtcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmdpbmU6IEdhbWVFbmdpbmU7XG4gIHByaXZhdGUgcmVhZG9ubHkgc291bmQ6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSByZWFkb25seSBjYWxsYmFja3M6IFVJQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgY29uZmlnOiBHYW1lQ29uZmlnID0ge1xuICAgIG1vZGU6ICdib3RzJyxcbiAgICBib3RDb3VudDogMSxcbiAgICBsb2NhbFBsYXllckNvdW50OiAyLFxuICAgIHBsYXllckF2YXRhcjogJ2Nyb3duJyxcbiAgICBwbGF5ZXJDb2xvcjogJyNDMUZDMzInLFxuICAgIG1heFJvdW5kczogMjAsXG4gICAgcm91bmRQcmVzZXQ6ICdiYXNpYycsXG4gICAgYm90RGlmZmljdWx0eTogJ25vcm1hbCcsXG4gIH07XG5cbiAgcHJpdmF0ZSByZWFkb25seSBtZW51U2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21lbnUtc2NyZWVuJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcGF1c2VPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLW92ZXJsYXknKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBwYXVzZU1haW5WaWV3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLW1haW4tdmlldycpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBhdXNlU2V0dGluZ3NWaWV3ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BhdXNlLXNldHRpbmdzLXZpZXcnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSB3aWxkY2FyZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2lsZGNhcmQtb3ZlcmxheScpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IG1vZGFsQmFja2Ryb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtYmFja2Ryb3AnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBtb2RhbENhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtY2FyZCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGdhbWVvdmVyU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXNjcmVlbicpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBsYXllcnNTdHJpcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGxheWVycycpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHJvdW5kQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvdW5kJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgZXZlbnRCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZXZlbnQtcGlsbCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJvdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3QtdGhpbmtpbmctcGlsbCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHRvYXN0RmVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1mZWVkJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcm9sbEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcm9sbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ1aWxkQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1idWlsZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBhdXNlTXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UtbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHNsb3dNb3ZlbWVudHNCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNsb3ctbW92ZW1lbnRzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2xvd01vdmVtZW50c1N1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbG93LW1vdmVtZW50cy1zdWInKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBtZW51TXV0ZUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbWVudS1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0LW1hdGNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcmVzdW1lUm93ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlc3VtZS1tYXRjaC1yb3cnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByZXN1bWVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3VtZS1tYXRjaCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHJlc2V0TWF0Y2hCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc2V0LW1hdGNoJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgbW9kZUNhcmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGUtY2FyZC1kZXNjJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgdG9rZW5DYXJkRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2tlbi1jYXJkLWRlc2MnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByaXZhbHNUb2dnbGVCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJpdmFscy10b2dnbGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByaXZhbHNCdG5UYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWxzLWJ0bi10YWcnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByaXZhbHNDdXJyZW50TGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncml2YWxzLWN1cnJlbnQtbGFiZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBib3RDb3VudExpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90LWNvdW50LWxpc3QnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBsb2NhbENvdW50TGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb2NhbC1jb3VudC1saXN0JykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcm91bmRzT3BlbkJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcm91bmRzLW9wZW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByb3VuZHNDdXJyZW50TGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm91bmRzLWN1cnJlbnQtbGFiZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByb3VuZHNCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyb3VuZHMtYmFja2Ryb3AnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSByb3VuZHNDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JvdW5kcy1jYXJkJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYm9va3NCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJvb2tzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYm9va3NCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib29rcy1iYWNrZHJvcCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJvb2tzQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib29rcy1jYXJkJykgYXMgSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b2FzdFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBwYXVzZU1lbnVPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgc2V0dGluZ3NTdWJWaWV3ID0gZmFsc2U7XG4gIHByaXZhdGUgcm91bmRzUG9wdXBPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgcml2YWxzRHJvcGRvd25PcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgc2xvd01vdmVtZW50cyA9IGZhbHNlO1xuICBwcml2YXRlIGJvb2tzT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGJvb2tzVGFiOiAnYWxsJyB8ICdwcm9wZXJ0aWVzJyB8ICdib251c2VzJyA9ICdhbGwnO1xuICBwcml2YXRlIGJvb2tzUmVuZGVyS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZW5kZXJlZFdpbGRjYXJkS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzYXZlZE1hdGNoOiBTYXZlZE1hdGNoU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc1JlYWR5ID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoZW5naW5lOiBHYW1lRW5naW5lLCBzb3VuZDogU291bmRDb250cm9sbGVyLCBjYWxsYmFja3M6IFVJQ2FsbGJhY2tzID0ge30pIHtcbiAgICB0aGlzLmVuZ2luZSA9IGVuZ2luZTtcbiAgICB0aGlzLnNvdW5kID0gc291bmQ7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gICAgdGhpcy5iaW5kTWVudUNvbnRyb2xzKCk7XG4gICAgdGhpcy5iaW5kSHVkQ29udHJvbHMoKTtcbiAgICB0aGlzLmVuZ2luZS5vbignc3RhdGVDaGFuZ2VkJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG4gICAgdGhpcy5lbmdpbmUub24oJ3RvYXN0JywgKHRleHQsIGFjY2VudCkgPT4gdGhpcy5wdXNoVG9hc3QodGV4dCwgYWNjZW50KSk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5pc1JlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXJ0QnRuLmRhdGFzZXQuZ2F0ZSA9ICdyZWFkeSc7XG4gICAgdGhpcy5zdGFydEJ0bi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIHRoaXMudXBkYXRlTW9kZVVJKCk7XG4gICAgdGhpcy5yZW5kZXJSZXN1bWVCdXR0b24oKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTbG93TW92ZW1lbnRzKGVuYWJsZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNsb3dNb3ZlbWVudHMgPSBlbmFibGVkO1xuICAgIHRoaXMudXBkYXRlU2xvd01vdmVtZW50c1VJKCk7XG4gIH1cblxuICBwdWJsaWMgc3luY011dGVVSSgpOiB2b2lkIHtcbiAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b25zKHRoaXMuc291bmQuaXNNdXRlZCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBhcHBseU1lbnVQcmVmcyhwcmVmczogR2FtZUNvbmZpZyk6IHZvaWQge1xuICAgIHRoaXMuY29uZmlnID0geyAuLi5wcmVmcyB9O1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1nYW1lLW1vZGVdJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIGIuZGF0YXNldC5nYW1lTW9kZSA9PT0gdGhpcy5jb25maWcubW9kZSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJvdC1jb3VudF0nKS5mb3JFYWNoKChiKSA9PiB7XG4gICAgICBiLmNsYXNzTGlzdC50b2dnbGUoJ2lzLXNlbGVjdGVkJywgTnVtYmVyKGIuZGF0YXNldC5ib3RDb3VudCkgPT09IHRoaXMuY29uZmlnLmJvdENvdW50KTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtbG9jYWwtY291bnRdJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIE51bWJlcihiLmRhdGFzZXQubG9jYWxDb3VudCkgPT09IHRoaXMuY29uZmlnLmxvY2FsUGxheWVyQ291bnQpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hdmF0YXJdJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIGIuZGF0YXNldC5hdmF0YXIgPT09IHRoaXMuY29uZmlnLnBsYXllckF2YXRhcik7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWNvbG9yXScpLmZvckVhY2goKGIpID0+IHtcbiAgICAgIGIuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtc2VsZWN0ZWQnLCBiLmRhdGFzZXQuY29sb3IgPT09IHRoaXMuY29uZmlnLnBsYXllckNvbG9yKTtcbiAgICB9KTtcbiAgICB0aGlzLnVwZGF0ZU1vZGVVSSgpO1xuICAgIHRoaXMudXBkYXRlUm91bmRzQnV0dG9uTGFiZWwoKTtcbiAgfVxuXG4gIHByaXZhdGUgZW1pdE1lbnVQcmVmc0NoYW5nZWQoKTogdm9pZCB7XG4gICAgdGhpcy5jYWxsYmFja3Mub25NZW51UHJlZnNDaGFuZ2VkPy4oeyAuLi50aGlzLmNvbmZpZyB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2xvd01vdmVtZW50c1VJKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zbG93TW92ZW1lbnRzQnRuKSByZXR1cm47XG4gICAgdGhpcy5zbG93TW92ZW1lbnRzQnRuLmNsYXNzTGlzdC50b2dnbGUoJ2lzLW9uJywgdGhpcy5zbG93TW92ZW1lbnRzKTtcbiAgICB0aGlzLnNsb3dNb3ZlbWVudHNCdG4uc2V0QXR0cmlidXRlKCdhcmlhLWNoZWNrZWQnLCB0aGlzLnNsb3dNb3ZlbWVudHMgPyAndHJ1ZScgOiAnZmFsc2UnKTtcbiAgICBpZiAodGhpcy5zbG93TW92ZW1lbnRzU3ViKSB7XG4gICAgICB0aGlzLnNsb3dNb3ZlbWVudHNTdWIudGV4dENvbnRlbnQgPSB0aGlzLnNsb3dNb3ZlbWVudHNcbiAgICAgICAgPyAnU2xvd2VyIHRva2VuIHN0ZXAgYW5pbWF0aW9uIChPTiknXG4gICAgICAgIDogJ05vcm1hbCB0b2tlbiBzcGVlZCAoT0ZGKSc7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFNhdmVkTWF0Y2goc2F2ZWQ6IFNhdmVkTWF0Y2hTdGF0ZSB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNhdmVkTWF0Y2ggPSBzYXZlZDtcbiAgICB0aGlzLnJlbmRlclJlc3VtZUJ1dHRvbigpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSZXN1bWVCdXR0b24oKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnJlc3VtZVJvdyB8fCAhdGhpcy5yZXN1bWVCdG4pIHJldHVybjtcbiAgICBpZiAoIXRoaXMuc2F2ZWRNYXRjaCB8fCAhdGhpcy5pc1JlYWR5KSB7XG4gICAgICB0aGlzLnJlc3VtZVJvdy5jbGFzc0xpc3QuYWRkKCdpcy1oaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgaXNMb2NhbCA9XG4gICAgICB0aGlzLnNhdmVkTWF0Y2guY29uZmlnPy5tb2RlID09PSAnbG9jYWwnIHx8XG4gICAgICAodGhpcy5zYXZlZE1hdGNoLnBsYXllcnMubGVuZ3RoID49IDIgJiYgdGhpcy5zYXZlZE1hdGNoLnBsYXllcnMuZXZlcnkoKHApID0+IHAuaXNIdW1hbikpO1xuICAgIGNvbnN0IGh1bWFuID0gdGhpcy5zYXZlZE1hdGNoLnBsYXllcnMuZmluZCgocCkgPT4gcC5pc0h1bWFuKSA/PyB0aGlzLnNhdmVkTWF0Y2gucGxheWVyc1swXTtcbiAgICBjb25zdCBib3RzQ291bnQgPSBNYXRoLm1heCgxLCB0aGlzLnNhdmVkTWF0Y2gucGxheWVycy5sZW5ndGggLSAxKTtcbiAgICBjb25zdCBzdWIgPSB0aGlzLnJlc3VtZUJ0bi5xdWVyeVNlbGVjdG9yKCcucmVzdW1lLWJ0bi1zdWInKTtcbiAgICBpZiAoc3ViKSB7XG4gICAgICBpZiAoaXNMb2NhbCkge1xuICAgICAgICBzdWIudGV4dENvbnRlbnQgPSBgUm91bmQgJHt0aGlzLnNhdmVkTWF0Y2gucm91bmR9LyR7dGhpcy5zYXZlZE1hdGNoLm1heFJvdW5kc30gXHUwMEI3IExvY2FsICR7dGhpcy5zYXZlZE1hdGNoLnBsYXllcnMubGVuZ3RofVAgUGFzcyAmIFBsYXlgO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgY2FzaFN0ciA9IGh1bWFuID8gYCQke2h1bWFuLmNhc2gudG9Mb2NhbGVTdHJpbmcoKX1gIDogJyQxLDUwMCc7XG4gICAgICAgIHN1Yi50ZXh0Q29udGVudCA9IGBSb3VuZCAke3RoaXMuc2F2ZWRNYXRjaC5yb3VuZH0vJHt0aGlzLnNhdmVkTWF0Y2gubWF4Um91bmRzfSBcdTAwQjcgJHtjYXNoU3RyfSBcdTAwQjcgJHtib3RzQ291bnR9ICR7Ym90c0NvdW50ID09PSAxID8gJ0JvdCcgOiAnQm90cyd9YDtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5yZXN1bWVSb3cuY2xhc3NMaXN0LnJlbW92ZSgnaXMtaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU1vZGVVSSgpOiB2b2lkIHtcbiAgICBjb25zdCBpc0xvY2FsID0gdGhpcy5jb25maWcubW9kZSA9PT0gJ2xvY2FsJztcblxuICAgIGlmICh0aGlzLm1vZGVDYXJkRGVzYykge1xuICAgICAgdGhpcy5tb2RlQ2FyZERlc2MudGV4dENvbnRlbnQgPSBpc0xvY2FsXG4gICAgICAgID8gJ0ZhY2UtdG8tZmFjZSBwYXNzICYgcGxheSBcdTAwQjcgWmVybyBBSSBib3RzJ1xuICAgICAgICA6ICdTb2xvIHZzIDEgdG8gMyBzbWFydCBBSSBib3RzJztcbiAgICB9XG4gICAgaWYgKHRoaXMudG9rZW5DYXJkRGVzYykge1xuICAgICAgdGhpcy50b2tlbkNhcmREZXNjLnRleHRDb250ZW50ID0gaXNMb2NhbFxuICAgICAgICA/ICdDdXN0b21pemUgUGxheWVyIDEgYXZhdGFyIChQMlx1MjAxM1A0IGF1dG8tYXNzaWduZWQpJ1xuICAgICAgICA6ICdDdXN0b21pemUgeW91ciAzRCBib2FyZCBhdmF0YXInO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnJpdmFsc0J0blRhZykge1xuICAgICAgdGhpcy5yaXZhbHNCdG5UYWcudGV4dENvbnRlbnQgPSBpc0xvY2FsID8gJ1BMQVlFUlMnIDogJ0JPVFMnO1xuICAgICAgdGhpcy5yaXZhbHNCdG5UYWcuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtcHVycGxlJywgaXNMb2NhbCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucml2YWxzQ3VycmVudExhYmVsKSB7XG4gICAgICBpZiAoaXNMb2NhbCkge1xuICAgICAgICB0aGlzLnJpdmFsc0N1cnJlbnRMYWJlbC50ZXh0Q29udGVudCA9IGAke3RoaXMuY29uZmlnLmxvY2FsUGxheWVyQ291bnR9IFBsYXllcnMgXHUwMEI3IFBhc3MgJiBQbGF5YDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGJvdExhYmVsczogUmVjb3JkPDEgfCAyIHwgMywgc3RyaW5nPiA9IHtcbiAgICAgICAgICAxOiAnMSBCb3QgXHUwMEI3IER1ZWwnLFxuICAgICAgICAgIDI6ICcyIEJvdHMgXHUwMEI3IFRyaW8nLFxuICAgICAgICAgIDM6ICczIEJvdHMgXHUwMEI3IDRQJyxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5yaXZhbHNDdXJyZW50TGFiZWwudGV4dENvbnRlbnQgPSBib3RMYWJlbHNbdGhpcy5jb25maWcuYm90Q291bnRdO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucml2YWxzVG9nZ2xlQnRuPy5jbGFzc0xpc3QudG9nZ2xlKCdpcy1vcGVuJywgdGhpcy5yaXZhbHNEcm9wZG93bk9wZW4pO1xuICAgIHRoaXMucml2YWxzVG9nZ2xlQnRuPy5zZXRBdHRyaWJ1dGUoJ2FyaWEtZXhwYW5kZWQnLCB0aGlzLnJpdmFsc0Ryb3Bkb3duT3BlbiA/ICd0cnVlJyA6ICdmYWxzZScpO1xuICAgIHRoaXMuYm90Q291bnRMaXN0Py5jbGFzc0xpc3QudG9nZ2xlKCdpcy1oaWRkZW4nLCAhdGhpcy5yaXZhbHNEcm9wZG93bk9wZW4gfHwgaXNMb2NhbCk7XG4gICAgdGhpcy5sb2NhbENvdW50TGlzdD8uY2xhc3NMaXN0LnRvZ2dsZSgnaXMtaGlkZGVuJywgIXRoaXMucml2YWxzRHJvcGRvd25PcGVuIHx8ICFpc0xvY2FsKTtcblxuICAgIGlmICh0aGlzLmlzUmVhZHkpIHtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGhpcy5zdGFydEJ0bi5xdWVyeVNlbGVjdG9yKCcuc3RhcnQtYnRuLXRpdGxlJyk7XG4gICAgICBpZiAobGFiZWwpIGxhYmVsLnRleHRDb250ZW50ID0gaXNMb2NhbCA/ICdTVEFSVCBMT0NBTCBNQVRDSCcgOiAnU1RBUlQgWU9VUiBNQVRDSCc7XG4gICAgICBjb25zdCBzdWIgPSB0aGlzLnN0YXJ0QnRuLnF1ZXJ5U2VsZWN0b3IoJy5zdGFydC1idG4tc3ViJyk7XG4gICAgICBpZiAoc3ViKSB7XG4gICAgICAgIHN1Yi50ZXh0Q29udGVudCA9IGlzTG9jYWxcbiAgICAgICAgICA/IGAke3RoaXMuY29uZmlnLmxvY2FsUGxheWVyQ291bnR9LVBsYXllciBsb2NhbCBwYXNzICYgcGxheSBcdTAwQjcgTm8gYm90c2BcbiAgICAgICAgICA6ICdSb2xsIGludG8gS2lyYWt1IEJvYXJkIEdhbWUgJiBidWlsZCB5b3VyIGVtcGlyZSc7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVSb3VuZHNCdXR0b25MYWJlbCgpOiB2b2lkIHtcbiAgICBjb25zdCBwcmVzZXQgPSBST1VORF9QUkVTRVRTLmZpbmQoKHIpID0+IHIuaWQgPT09IHRoaXMuY29uZmlnLnJvdW5kUHJlc2V0KSA/PyBST1VORF9QUkVTRVRTWzBdO1xuICAgIGlmICh0aGlzLnJvdW5kc0N1cnJlbnRMYWJlbCkge1xuICAgICAgdGhpcy5yb3VuZHNDdXJyZW50TGFiZWwudGV4dENvbnRlbnQgPSBgJHtwcmVzZXQubGFiZWx9IFx1MDBCNyAke3ByZXNldC5yb3VuZHN9IFJvdW5kc2A7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBvcGVuUm91bmRzUG9wdXAoKTogdm9pZCB7XG4gICAgdGhpcy5yb3VuZHNQb3B1cE9wZW4gPSB0cnVlO1xuICAgIHRoaXMucmVuZGVyUm91bmRzUG9wdXAoKTtcbiAgICB0aGlzLnJvdW5kc0JhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2lzLWhpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZVJvdW5kc1BvcHVwKCk6IHZvaWQge1xuICAgIHRoaXMucm91bmRzUG9wdXBPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5yb3VuZHNCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdpcy1oaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUm91bmRzUG9wdXAoKTogdm9pZCB7XG4gICAgY29uc3QgaXNMb2NhbCA9IHRoaXMuY29uZmlnLm1vZGUgPT09ICdsb2NhbCc7XG4gICAgY29uc3Qgb3B0aW9uc0h0bWwgPSBST1VORF9QUkVTRVRTLm1hcCgocHJlc2V0KSA9PiB7XG4gICAgICBjb25zdCBzZWxlY3RlZCA9IHRoaXMuY29uZmlnLnJvdW5kUHJlc2V0ID09PSBwcmVzZXQuaWQ7XG4gICAgICBjb25zdCBpc1BybyA9IHByZXNldC5pZCA9PT0gJ3Bybyc7XG4gICAgICBjb25zdCBub3RlID0gaXNMb2NhbFxuICAgICAgICA/IGAke3ByZXNldC5yb3VuZHN9LXJvdW5kIGxvY2FsIGZhY2UtdG8tZmFjZSBtYXRjaGBcbiAgICAgICAgOiBpc1Byb1xuICAgICAgICAgID8gJ01lZGl1bSBib3QgZGlmZmljdWx0eSBcdTAwQjcgU21hcnRlciByaXZhbHMnXG4gICAgICAgICAgOiBwcmVzZXQubm90ZTtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgY2xhc3M9XCJ5MmstcGlsbC1idG4gJHtzZWxlY3RlZCA/ICdidG4tbGltZScgOiBpc1BybyA/ICdidG4tcHVycGxlJyA6ICdidG4td2hpdGUnfSAke3NlbGVjdGVkID8gJ2lzLXNlbGVjdGVkLXJvdW5kJyA6ICcnfVwiXG4gICAgICAgICAgZGF0YS1yb3VuZC1wcmVzZXQ9XCIke3ByZXNldC5pZH1cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke3ByZXNldC5yb3VuZHN9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPlxuICAgICAgICAgICAgPGI+JHtwcmVzZXQubGFiZWx9IFx1MDBCNyAke3ByZXNldC5yb3VuZHN9IFJvdW5kcyAke3NlbGVjdGVkID8gJzxlbSBjbGFzcz1cImlubGluZS10YWdcIj5TRUxFQ1RFRDwvZW0+JyA6ICcnfTwvYj5cbiAgICAgICAgICAgIDxzbWFsbD4ke25vdGV9PC9zbWFsbD5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIHRoaXMucm91bmRzQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc3RhbXAgaWNvbi1zbVwiIHN0eWxlPVwiYmFja2dyb3VuZDojQzFGQzMyO1wiPiR7WTJLX0lDT05TLmdsb2JlfU1BVENIIExFTkdUSDwvZGl2PlxuICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGFsLWJhcmNvZGVcIj4ke1kyS19JQ09OUy5iYXJjb2RlfTwvc3Bhbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5TZWxlY3QgUm91bmRzPC9oMj5cbiAgICAgIDxwIGNsYXNzPVwibW9kYWwtc3ViXCI+JHtcbiAgICAgICAgaXNMb2NhbFxuICAgICAgICAgID8gJ1BpY2sgaG93IG1hbnkgcm91bmRzIHlvdXIgbG9jYWwgbXVsdGlwbGF5ZXIgbWF0Y2ggd2lsbCBydW4uJ1xuICAgICAgICAgIDogJ1BpY2sgaG93IGxvbmcgdGhlIG1hdGNoIHJ1bnMuIFBybyBtb2RlIHVubG9ja3Mgc21hcnRlciBNZWRpdW0gQUkgYm90cyEnXG4gICAgICB9PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgJHtvcHRpb25zSHRtbH1cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1yb3VuZHMtY2xvc2VcIiBjbGFzcz1cInkyay1waWxsLWJ0biBidG4td2hpdGVcIiB0eXBlPVwiYnV0dG9uXCIgc3R5bGU9XCJtaW4taGVpZ2h0OjQ2cHg7XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuY2xvc2V9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuPjxiPkRvbmU8L2I+PHNtYWxsPlJldHVybiB0byBtYWluIG1lbnU8L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuQm9va3MoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZW5naW5lLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VNZW51T3BlbikgcmV0dXJuO1xuICAgIHRoaXMuYm9va3NPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLmJvb2tzQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaXMtaGlkZGVuJyk7XG4gICAgdGhpcy5yZW5kZXJCb29rc01vZGFsKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbG9zZUJvb2tzKCk6IHZvaWQge1xuICAgIHRoaXMuYm9va3NPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5ib29rc1JlbmRlcktleSA9IG51bGw7XG4gICAgdGhpcy5ib29rc0JhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2lzLWhpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuUGF1c2VNZW51KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmVuZ2luZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IHRydWU7XG4gICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSBmYWxzZTtcbiAgICB0aGlzLmVuZ2luZS5wYXVzZWQgPSB0cnVlO1xuICAgIHRoaXMucmVuZGVyUGF1c2VPdmVybGF5KCk7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlUGF1c2VNZW51KCk6IHZvaWQge1xuICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IGZhbHNlO1xuICAgIHRoaXMuc2V0dGluZ3NTdWJWaWV3ID0gZmFsc2U7XG4gICAgdGhpcy5lbmdpbmUucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5yZW5kZXJQYXVzZU92ZXJsYXkoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUGF1c2VPdmVybGF5KCk6IHZvaWQge1xuICAgIGNvbnN0IHNob3cgPSB0aGlzLnBhdXNlTWVudU9wZW4gJiYgdGhpcy5lbmdpbmUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtaGlkZGVuJywgIXNob3cpO1xuICAgIGlmICghc2hvdykgcmV0dXJuO1xuICAgIHRoaXMucGF1c2VNYWluVmlldy5jbGFzc0xpc3QudG9nZ2xlKCdpcy1oaWRkZW4nLCB0aGlzLnNldHRpbmdzU3ViVmlldyk7XG4gICAgdGhpcy5wYXVzZVNldHRpbmdzVmlldy5jbGFzc0xpc3QudG9nZ2xlKCdpcy1oaWRkZW4nLCAhdGhpcy5zZXR0aW5nc1N1YlZpZXcpO1xuICAgIHRoaXMudXBkYXRlTXV0ZUJ1dHRvbnModGhpcy5zb3VuZC5pc011dGVkKCkpO1xuICAgIHRoaXMudXBkYXRlU2xvd01vdmVtZW50c1VJKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRNZW51Q29udHJvbHMoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kZUJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZ2FtZS1tb2RlXScpO1xuICAgIG1vZGVCdG5zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgbmV4dE1vZGUgPSAoYnRuLmRhdGFzZXQuZ2FtZU1vZGUgPT09ICdsb2NhbCcgPyAnbG9jYWwnIDogJ2JvdHMnKSBhcyBHYW1lTW9kZTtcbiAgICAgICAgdGhpcy5jb25maWcubW9kZSA9IG5leHRNb2RlO1xuICAgICAgICB0aGlzLnJpdmFsc0Ryb3Bkb3duT3BlbiA9IGZhbHNlO1xuICAgICAgICBtb2RlQnRucy5mb3JFYWNoKChiKSA9PiBiLmNsYXNzTGlzdC50b2dnbGUoJ2lzLXNlbGVjdGVkJywgYi5kYXRhc2V0LmdhbWVNb2RlID09PSBuZXh0TW9kZSkpO1xuICAgICAgICB0aGlzLnVwZGF0ZU1vZGVVSSgpO1xuICAgICAgICB0aGlzLmVtaXRNZW51UHJlZnNDaGFuZ2VkKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucml2YWxzVG9nZ2xlQnRuPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMucml2YWxzRHJvcGRvd25PcGVuID0gIXRoaXMucml2YWxzRHJvcGRvd25PcGVuO1xuICAgICAgdGhpcy51cGRhdGVNb2RlVUkoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGJvdEJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtYm90LWNvdW50XScpO1xuICAgIGJvdEJ0bnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICBjb25zdCB2YWwgPSBOdW1iZXIoYnRuLmRhdGFzZXQuYm90Q291bnQpIGFzIDEgfCAyIHwgMztcbiAgICAgICAgdGhpcy5jb25maWcuYm90Q291bnQgPSB2YWw7XG4gICAgICAgIGJvdEJ0bnMuZm9yRWFjaCgoYikgPT4gYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIE51bWJlcihiLmRhdGFzZXQuYm90Q291bnQpID09PSB2YWwpKTtcbiAgICAgICAgdGhpcy5yaXZhbHNEcm9wZG93bk9wZW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy51cGRhdGVNb2RlVUkoKTtcbiAgICAgICAgdGhpcy5lbWl0TWVudVByZWZzQ2hhbmdlZCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBsb2NhbEJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtbG9jYWwtY291bnRdJyk7XG4gICAgbG9jYWxCdG5zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgY29uc3QgdmFsID0gTnVtYmVyKGJ0bi5kYXRhc2V0LmxvY2FsQ291bnQpIGFzIDIgfCAzIHwgNDtcbiAgICAgICAgdGhpcy5jb25maWcubG9jYWxQbGF5ZXJDb3VudCA9IHZhbDtcbiAgICAgICAgbG9jYWxCdG5zLmZvckVhY2goKGIpID0+IGIuY2xhc3NMaXN0LnRvZ2dsZSgnaXMtc2VsZWN0ZWQnLCBOdW1iZXIoYi5kYXRhc2V0LmxvY2FsQ291bnQpID09PSB2YWwpKTtcbiAgICAgICAgdGhpcy5yaXZhbHNEcm9wZG93bk9wZW4gPSBmYWxzZTtcbiAgICAgICAgdGhpcy51cGRhdGVNb2RlVUkoKTtcbiAgICAgICAgdGhpcy5lbWl0TWVudVByZWZzQ2hhbmdlZCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnVwZGF0ZU1vZGVVSSgpO1xuICAgIHRoaXMudXBkYXRlUm91bmRzQnV0dG9uTGFiZWwoKTtcbiAgICB0aGlzLnJvdW5kc09wZW5CdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5vcGVuUm91bmRzUG9wdXAoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm91bmRzQmFja2Ryb3A/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5yb3VuZHNCYWNrZHJvcCkge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuY2xvc2VSb3VuZHNQb3B1cCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yb3VuZHNDYXJkPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBpZiAoIXRhcmdldCkgcmV0dXJuO1xuICAgICAgY29uc3QgcHJlc2V0QnRuID0gdGFyZ2V0LmNsb3Nlc3Q8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1yb3VuZC1wcmVzZXRdJyk7XG4gICAgICBpZiAocHJlc2V0QnRuKSB7XG4gICAgICAgIGNvbnN0IGlkID0gcHJlc2V0QnRuLmRhdGFzZXQucm91bmRQcmVzZXQgYXMgUm91bmRQcmVzZXRJZDtcbiAgICAgICAgY29uc3QgZm91bmQgPSBST1VORF9QUkVTRVRTLmZpbmQoKHIpID0+IHIuaWQgPT09IGlkKTtcbiAgICAgICAgaWYgKGZvdW5kKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuY29uZmlnLnJvdW5kUHJlc2V0ID0gZm91bmQuaWQ7XG4gICAgICAgICAgdGhpcy5jb25maWcubWF4Um91bmRzID0gZm91bmQucm91bmRzO1xuICAgICAgICAgIHRoaXMuY29uZmlnLmJvdERpZmZpY3VsdHkgPSBmb3VuZC5ib3REaWZmaWN1bHR5O1xuICAgICAgICAgIHRoaXMudXBkYXRlUm91bmRzQnV0dG9uTGFiZWwoKTtcbiAgICAgICAgICB0aGlzLmVtaXRNZW51UHJlZnNDaGFuZ2VkKCk7XG4gICAgICAgICAgdGhpcy5jbG9zZVJvdW5kc1BvcHVwKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRhcmdldC5jbG9zZXN0KCcjYnRuLXJvdW5kcy1jbG9zZScpKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5jbG9zZVJvdW5kc1BvcHVwKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjb25zdCBhdmF0YXJDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXZhdGFyLXNlbGVjdG9yJyk7XG4gICAgaWYgKGF2YXRhckNvbnRhaW5lcikge1xuICAgICAgYXZhdGFyQ29udGFpbmVyLmlubmVySFRNTCA9IEFWQVRBUl9PUFRJT05TLm1hcChcbiAgICAgICAgKGF2LCBpZHgpID0+IGBcbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJ5MmstY2hpcCAke2lkeCA9PT0gMCA/ICdpcy1zZWxlY3RlZCcgOiAnJ31cIiBkYXRhLWF2YXRhcj1cIiR7YXYuaWR9XCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaGlwLWljb25cIj4ke2dldEF2YXRhckljb25TdmcoYXYuaWQpfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNoaXAtbGFiZWxcIj4ke2F2Lm5hbWV9PC9zcGFuPlxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIGAsXG4gICAgICApLmpvaW4oJycpO1xuICAgICAgY29uc3QgYXZCdG5zID0gYXZhdGFyQ29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1hdmF0YXJdJyk7XG4gICAgICBhdkJ0bnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuY29uZmlnLnBsYXllckF2YXRhciA9IGJ0bi5kYXRhc2V0LmF2YXRhciBhcyBBdmF0YXJJZDtcbiAgICAgICAgICBhdkJ0bnMuZm9yRWFjaCgoYikgPT4gYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIGIuZGF0YXNldC5hdmF0YXIgPT09IHRoaXMuY29uZmlnLnBsYXllckF2YXRhcikpO1xuICAgICAgICAgIHRoaXMuZW1pdE1lbnVQcmVmc0NoYW5nZWQoKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBjb25zdCBjb2xvckNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2xvci1zZWxlY3RvcicpO1xuICAgIGlmIChjb2xvckNvbnRhaW5lcikge1xuICAgICAgY29sb3JDb250YWluZXIuaW5uZXJIVE1MID0gQUNDRU5UX0NPTE9SUy5tYXAoXG4gICAgICAgIChjLCBpZHgpID0+IGBcbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJjb2xvci1zd2F0Y2ggJHtpZHggPT09IDAgPyAnaXMtc2VsZWN0ZWQnIDogJyd9XCJcbiAgICAgICAgICBkYXRhLWNvbG9yPVwiJHtjLmhleH1cIiBhcmlhLWxhYmVsPVwiJHtjLm5hbWV9XCIgdGl0bGU9XCIke2MubmFtZX1cIlxuICAgICAgICAgIHN0eWxlPVwiYmFja2dyb3VuZDoke2MuaGV4fTtcIj48L2J1dHRvbj5cbiAgICAgIGAsXG4gICAgICApLmpvaW4oJycpO1xuICAgICAgY29uc3QgY29sQnRucyA9IGNvbG9yQ29udGFpbmVyLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1jb2xvcl0nKTtcbiAgICAgIGNvbEJ0bnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuY29uZmlnLnBsYXllckNvbG9yID0gYnRuLmRhdGFzZXQuY29sb3IgPz8gJyNDMUZDMzInO1xuICAgICAgICAgIGNvbEJ0bnMuZm9yRWFjaCgoYikgPT4gYi5jbGFzc0xpc3QudG9nZ2xlKCdpcy1zZWxlY3RlZCcsIGIuZGF0YXNldC5jb2xvciA9PT0gdGhpcy5jb25maWcucGxheWVyQ29sb3IpKTtcbiAgICAgICAgICB0aGlzLmVtaXRNZW51UHJlZnNDaGFuZ2VkKCk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5yZXN1bWVCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzUmVhZHkgfHwgIXRoaXMuc2F2ZWRNYXRjaCkgcmV0dXJuO1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdidXknKTtcbiAgICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSBmYWxzZTtcbiAgICAgIHRoaXMucml2YWxzRHJvcGRvd25PcGVuID0gZmFsc2U7XG4gICAgICB0aGlzLmNsb3NlUm91bmRzUG9wdXAoKTtcbiAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgdGhpcy50b2FzdEZlZWQuaW5uZXJIVE1MID0gJyc7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3VtZU1hdGNoPy4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVzZXRNYXRjaEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuaXNSZWFkeSB8fCAhdGhpcy5zYXZlZE1hdGNoKSByZXR1cm47XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc2V0U2F2ZWRNYXRjaD8uKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc3RhcnRCdG4uZGlzYWJsZWQpIHJldHVybjtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnYnV5Jyk7XG4gICAgICB0aGlzLnBhdXNlTWVudU9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMuc2V0dGluZ3NTdWJWaWV3ID0gZmFsc2U7XG4gICAgICB0aGlzLnJpdmFsc0Ryb3Bkb3duT3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5jbG9zZVJvdW5kc1BvcHVwKCk7XG4gICAgICB0aGlzLmNsb3NlQm9va3MoKTtcbiAgICAgIHRoaXMudG9hc3RGZWVkLmlubmVySFRNTCA9ICcnO1xuICAgICAgdGhpcy5lbmdpbmUuc3RhcnROZXdHYW1lKHsgLi4udGhpcy5jb25maWcgfSk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXJ0TmV3TWF0Y2g/LigpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgdG9nZ2xlTXV0ZSA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b25zKG11dGVkKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZT8uKG11dGVkKTtcbiAgICB9O1xuICAgIHRoaXMucGF1c2VNdXRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgdG9nZ2xlTXV0ZSk7XG4gICAgdGhpcy5tZW51TXV0ZUJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRvZ2dsZU11dGUpO1xuICAgIHRoaXMudXBkYXRlTXV0ZUJ1dHRvbnModGhpcy5zb3VuZC5pc011dGVkKCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kSHVkQ29udHJvbHMoKTogdm9pZCB7XG4gICAgdGhpcy5yb2xsQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucGF1c2VNZW51T3BlbikgcmV0dXJuO1xuICAgICAgdGhpcy5jbG9zZUJvb2tzKCk7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmVuZ2luZS5yb2xsRGljZSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idWlsZEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnBhdXNlTWVudU9wZW4pIHJldHVybjtcbiAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5lbmdpbmUub3BlblVwZ3JhZGVEcmF3ZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYm9va3NCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5wYXVzZU1lbnVPcGVuKSByZXR1cm47XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICBpZiAodGhpcy5ib29rc09wZW4pIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgZWxzZSB0aGlzLm9wZW5Cb29rcygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5ib29rc0JhY2tkcm9wLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5ib29rc0JhY2tkcm9wKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5jbG9zZUJvb2tzKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBTaW5nbGUgZGVsZWdhdGVkIGxpc3RlbmVyIG9uIEJvb2tzIGNhcmQgKHplcm8gcGVyLXJlbmRlciBsaXN0ZW5lciBjaHVybilcbiAgICB0aGlzLmJvb2tzQ2FyZC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBlLnRhcmdldCBhcyBIVE1MRWxlbWVudCB8IG51bGw7XG4gICAgICBpZiAoIXRhcmdldCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCB0YWJCdG4gPSB0YXJnZXQuY2xvc2VzdDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJvb2tzLXRhYl0nKTtcbiAgICAgIGlmICh0YWJCdG4pIHtcbiAgICAgICAgY29uc3QgbmV4dFRhYiA9IHRhYkJ0bi5kYXRhc2V0LmJvb2tzVGFiIGFzICdhbGwnIHwgJ3Byb3BlcnRpZXMnIHwgJ2JvbnVzZXMnO1xuICAgICAgICBpZiAobmV4dFRhYiAhPT0gdGhpcy5ib29rc1RhYikge1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLmJvb2tzVGFiID0gbmV4dFRhYjtcbiAgICAgICAgICB0aGlzLnJlbmRlckJvb2tzTW9kYWwodHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB6b29tQnRuID0gdGFyZ2V0LmNsb3Nlc3Q8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS16b29tLXRpbGVdJyk7XG4gICAgICBpZiAoem9vbUJ0bikge1xuICAgICAgICBjb25zdCB0aWxlSW5kZXggPSBOdW1iZXIoem9vbUJ0bi5kYXRhc2V0Lnpvb21UaWxlKTtcbiAgICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZSh0aWxlSW5kZXgpKSB7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRm9jdXNUaWxlPy4odGlsZUluZGV4KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnI2J0bi1ib29rcy1jbG9zZScpKSB7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgdGhpcy5jbG9zZUJvb2tzKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBJbi1nYW1lIE1FTlUgYnV0dG9uIG9wZW5zIFBhdXNlIG92ZXJsYXlcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1lbnUtcGF1c2UnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5QYXVzZU1lbnUoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UtY29udGludWUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNsb3NlUGF1c2VNZW51KCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlLXNldHRpbmdzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSB0cnVlO1xuICAgICAgdGhpcy5yZW5kZXJQYXVzZU92ZXJsYXkoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuc2xvd01vdmVtZW50c0J0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNsb3dNb3ZlbWVudHMgPSAhdGhpcy5zbG93TW92ZW1lbnRzO1xuICAgICAgdGhpcy51cGRhdGVTbG93TW92ZW1lbnRzVUkoKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlU2xvd01vdmVtZW50cz8uKHRoaXMuc2xvd01vdmVtZW50cyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNldHRpbmdzLWJhY2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnNldHRpbmdzU3ViVmlldyA9IGZhbHNlO1xuICAgICAgdGhpcy5yZW5kZXJQYXVzZU92ZXJsYXkoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2V0dGluZ3MtcXVpdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgdGhpcy50b2FzdEZlZWQuaW5uZXJIVE1MID0gJyc7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblF1aXRUb01lbnU/LigpO1xuICAgICAgdGhpcy5lbmdpbmUucmV0dXJuVG9UaXRsZSgpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZW1hdGNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdidXknKTtcbiAgICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgdGhpcy50b2FzdEZlZWQuaW5uZXJIVE1MID0gJyc7XG4gICAgICB0aGlzLmVuZ2luZS5zdGFydE5ld0dhbWUoeyAuLi50aGlzLmNvbmZpZyB9KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhcnROZXdNYXRjaD8uKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdvLW1lbnUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLnBhdXNlTWVudU9wZW4gPSBmYWxzZTtcbiAgICAgIHRoaXMuc2V0dGluZ3NTdWJWaWV3ID0gZmFsc2U7XG4gICAgICB0aGlzLmNsb3NlQm9va3MoKTtcbiAgICAgIHRoaXMudG9hc3RGZWVkLmlubmVySFRNTCA9ICcnO1xuICAgICAgdGhpcy5lbmdpbmUucmV0dXJuVG9UaXRsZSgpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuZW5naW5lLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiB0aGlzLnJvdW5kc1BvcHVwT3BlbiAmJiBlLmNvZGUgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNsb3NlUm91bmRzUG9wdXAoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZW5naW5lLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnRXNjYXBlJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgaWYgKHRoaXMuYm9va3NPcGVuKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZUJvb2tzKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnBhdXNlTWVudU9wZW4pIHtcbiAgICAgICAgICBpZiAodGhpcy5zZXR0aW5nc1N1YlZpZXcpIHtcbiAgICAgICAgICAgIHRoaXMuc2V0dGluZ3NTdWJWaWV3ID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLnJlbmRlclBhdXNlT3ZlcmxheSgpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmNsb3NlUGF1c2VNZW51KCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMub3BlblBhdXNlTWVudSgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnBhdXNlTWVudU9wZW4gfHwgdGhpcy5ib29rc09wZW4pIHJldHVybjtcblxuICAgICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJyB8fCBlLmNvZGUgPT09ICdFbnRlcicpIHtcbiAgICAgICAgaWYgKHRoaXMuZW5naW5lLndpbGRjYXJkUmV2ZWFsKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgICAgICB0aGlzLmVuZ2luZS5kaXNtaXNzV2lsZGNhcmRSZXZlYWwoKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmVuZ2luZS5waGFzZSA9PT0gJ2F3YWl0X3JvbGwnICYmIHRoaXMuZW5naW5lLmFjdGl2ZVBsYXllci5pc0h1bWFuICYmICF0aGlzLmVuZ2luZS5tb2RhbCkge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgdGhpcy5lbmdpbmUucm9sbERpY2UoKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdLZXlNJykge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLnVwZGF0ZU11dGVCdXR0b25zKG11dGVkKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlPy4obXV0ZWQpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVNdXRlQnV0dG9ucyhtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IGljb24gPSBtdXRlZCA/IFkyS19JQ09OUy5zb3VuZE9mZiA6IFkyS19JQ09OUy5zb3VuZE9uO1xuICAgIGNvbnN0IGxhYmVsID0gbXV0ZWQgPyAnU291bmQgT2ZmJyA6ICdTb3VuZCBPbic7XG4gICAgY29uc3QgdXBwZXJMYWJlbCA9IG11dGVkID8gJ1NPVU5EIE9GRicgOiAnU09VTkQgT04nO1xuICAgIHRoaXMucGF1c2VNdXRlQnRuLmlubmVySFRNTCA9IGAke2ljb259PHNwYW4+JHtsYWJlbH08L3NwYW4+YDtcbiAgICB0aGlzLm1lbnVNdXRlQnRuLmlubmVySFRNTCA9IGAke2ljb259PHNwYW4+JHt1cHBlckxhYmVsfTwvc3Bhbj5gO1xuICB9XG5cbiAgcHJpdmF0ZSBwdXNoVG9hc3QodGV4dDogc3RyaW5nLCBhY2NlbnQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgY29uc3QgdXNlUHVycGxlID0gYWNjZW50LnRvVXBwZXJDYXNlKCkgPT09ICcjN0U1MEI1JyB8fCBhY2NlbnQudG9VcHBlckNhc2UoKSA9PT0gJyNGRjVFOUMnO1xuICAgIGVsLmNsYXNzTmFtZSA9IGB5MmstdG9hc3Qke3VzZVB1cnBsZSA/ICcgaXMtcHVycGxlLWFjY2VudCcgOiAnJ31gO1xuXG4gICAgY29uc3QgbWFya2VyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgIG1hcmtlci5jbGFzc05hbWUgPSAndG9hc3QtbWFya2VyJztcbiAgICBtYXJrZXIuc2V0QXR0cmlidXRlKCdhcmlhLWhpZGRlbicsICd0cnVlJyk7XG5cbiAgICBjb25zdCBib2R5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgIGJvZHkuY2xhc3NOYW1lID0gJ3RvYXN0LXRleHQnO1xuICAgIGJvZHkudGV4dENvbnRlbnQgPSB0ZXh0O1xuXG4gICAgZWwuYXBwZW5kKG1hcmtlciwgYm9keSk7XG4gICAgdGhpcy50b2FzdEZlZWQucHJlcGVuZChlbCk7XG4gICAgd2hpbGUgKHRoaXMudG9hc3RGZWVkLmNoaWxkcmVuLmxlbmd0aCA+IDMpIHtcbiAgICAgIHRoaXMudG9hc3RGZWVkLmxhc3RFbGVtZW50Q2hpbGQ/LnJlbW92ZSgpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSA0LjI7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50b2FzdFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMudG9hc3RUaW1lciA8PSAwICYmIHRoaXMudG9hc3RGZWVkLmNoaWxkcmVuLmxlbmd0aCA+IDEpIHtcbiAgICAgICAgdGhpcy50b2FzdEZlZWQubGFzdEVsZW1lbnRDaGlsZD8ucmVtb3ZlKCk7XG4gICAgICAgIHRoaXMudG9hc3RUaW1lciA9IDIuNDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHNjcmVlbiA9IHRoaXMuZW5naW5lLnNjcmVlbjtcbiAgICB0aGlzLm1lbnVTY3JlZW4uY2xhc3NMaXN0LnRvZ2dsZSgnaXMtaGlkZGVuJywgc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC50b2dnbGUoJ2lzLWhpZGRlbicsIHNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmdhbWVvdmVyU2NyZWVuLmNsYXNzTGlzdC50b2dnbGUoJ2lzLWhpZGRlbicsIHNjcmVlbiAhPT0gJ2dhbWVvdmVyJyk7XG5cbiAgICBpZiAoc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnJlbmRlclJlc3VtZUJ1dHRvbigpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmNsb3NlUm91bmRzUG9wdXAoKTtcbiAgICB9XG5cbiAgICBpZiAoc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMucGF1c2VNZW51T3BlbiA9IGZhbHNlO1xuICAgICAgdGhpcy5zZXR0aW5nc1N1YlZpZXcgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2xvc2VCb29rcygpO1xuICAgICAgdGhpcy5wYXVzZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaXMtaGlkZGVuJyk7XG4gICAgICB0aGlzLndpbGRjYXJkT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdpcy1oaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyZWRXaWxkY2FyZEtleSA9IG51bGw7XG4gICAgfVxuXG4gICAgaWYgKHNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnJlbmRlckh1ZCgpO1xuICAgICAgdGhpcy5yZW5kZXJXaWxkY2FyZENhcmQoKTtcbiAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIHRoaXMucmVuZGVyUGF1c2VPdmVybGF5KCk7XG4gICAgICBpZiAodGhpcy5ib29rc09wZW4pIHRoaXMucmVuZGVyQm9va3NNb2RhbChmYWxzZSk7XG4gICAgfSBlbHNlIGlmIChzY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdpcy1oaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5hZGQoJ2lzLWhpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyV2lsZGNhcmRDYXJkKCk6IHZvaWQge1xuICAgIGNvbnN0IHdjID0gdGhpcy5lbmdpbmUud2lsZGNhcmRSZXZlYWw7XG4gICAgaWYgKCF3Yykge1xuICAgICAgdGhpcy53aWxkY2FyZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaXMtaGlkZGVuJyk7XG4gICAgICB0aGlzLnJlbmRlcmVkV2lsZGNhcmRLZXkgPSBudWxsO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMud2lsZGNhcmRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2lzLWhpZGRlbicpO1xuICAgIGNvbnN0IGtleSA9IGAke3djLmlkfToke3djLnRyaWdnZXJlZEJ5fToke3djLnRpdGxlfToke3RoaXMuZW5naW5lLnJvdW5kfToke3RoaXMuZW5naW5lLmFjdGl2ZVBsYXllckluZGV4fWA7XG4gICAgaWYgKHRoaXMucmVuZGVyZWRXaWxkY2FyZEtleSA9PT0ga2V5KSByZXR1cm47XG4gICAgdGhpcy5yZW5kZXJlZFdpbGRjYXJkS2V5ID0ga2V5O1xuXG4gICAgY29uc3QgY2FyZEFjY2VudCA9IHdjLmlkID09PSAnbmVvbl9ib29tJyA/ICcjQzFGQzMyJyA6ICcjN0U1MEI1JztcbiAgICBjb25zdCBpc1B1cnBsZUNhcmQgPSBjYXJkQWNjZW50ID09PSAnIzdFNTBCNSc7XG4gICAgY29uc3QgZW1ibGVtQ29sb3IgPSBpc1B1cnBsZUNhcmQgPyAnI0ZGRkZGRicgOiAnIzEyMTIxNCc7XG4gICAgY29uc3QgbWV0YSA9IGdldFdpbGRjYXJkQ2FyZE1ldGEod2MuaWQpO1xuXG4gICAgdGhpcy53aWxkY2FyZE92ZXJsYXkuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIndjLXN0YWdlXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ3Yy1mcm9udFwiIHN0eWxlPVwiLS13Yy1hY2NlbnQ6JHtjYXJkQWNjZW50fTtcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwid2MtY2FyZC1zdG9ja1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWNhcmQtaW5uZXJcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWNhcmQtaGVhZGVyXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWNhcmQtY29ybmVyLWJhZGdlICR7aXNQdXJwbGVDYXJkID8gJ2lzLWRhcmstYmcnIDogJyd9XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7Y2FyZEFjY2VudH07XCI+JHttZXRhLnN1aXR9PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWNhcmQtdGl0bGUtd3JhcFwiPlxuICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ3Yy1jYXJkLWtpY2tlclwiPldJTERDQVJEIERST1A8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJ3Yy10aXRsZVwiPiR7d2MudGl0bGV9PC9oMj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2MtZHVyYXRpb24tb3JiXCI+XG4gICAgICAgICAgICAgICAgICA8c3Ryb25nPiR7d2MudHVybnNMZWZ0fVI8L3N0cm9uZz5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWFydC1mcmFtZVwiIHN0eWxlPVwiYm9yZGVyLWNvbG9yOiR7Y2FyZEFjY2VudH07XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWFydC1ncmlkXCI+PC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cIndjLWFydC1iYWRnZS10bFwiPiR7bWV0YS5zZXJpYWx9PC9kaXY+XG4gICAgICAgICAgICAgICAgJHt3Yy50YXJnZXREaXN0cmljdE5hbWUgPyBgPGRpdiBjbGFzcz1cIndjLWFydC1iYWRnZS1iclwiPiR7d2MudGFyZ2V0RGlzdHJpY3ROYW1lLnRvVXBwZXJDYXNlKCl9PC9kaXY+YCA6ICcnfVxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3Yy1lbWJsZW0tYm94IGljb24teGxcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtjYXJkQWNjZW50fTtjb2xvcjoke2VtYmxlbUNvbG9yfTtcIj5cbiAgICAgICAgICAgICAgICAgICR7Z2V0V2lsZGNhcmRFdmVudEljb24od2MuaWQpfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2MtdHlwZS1iYXJcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIndjLXR5cGUtbGFiZWxcIj4ke21ldGEuc3VidHlwZX08L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ3Yy1yYXJpdHlcIj5cdTI2MDVcdTI2MDVcdTI2MDU8L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3Yy1ydWxlLWJveFwiPlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwid2MtZGVzY1wiPiR7d2MuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwid2MtY2FyZC1mb290XCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ3Yy1mb290LWRyYXduXCI+RFJBV04gQlkgJHt3Yy50cmlnZ2VyZWRCeX08L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ3Yy1mb290LXNlcmlhbFwiPiR7bWV0YS5zdWl0fSAke21ldGEuc2VyaWFsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cIndjLWFjdGlvbi13cmFwXCI+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIHdjLmlzSHVtYW5cbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBpZD1cImJ0bi13aWxkY2FyZC1jb250aW51ZVwiIGNsYXNzPVwicGF1c2UtcmVjdC1idG4gYnRuLWNvbnRpbnVlIHdjLWNvbnRpbnVlLWJ0blwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgICAgICAgICAke1kyS19JQ09OUy5jaGVja31cbiAgICAgICAgICAgICAgICAgICA8c3Bhbj5BcHBseSAmYW1wOyBDb250aW51ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgICA6IGA8YnV0dG9uIGlkPVwiYnRuLXdpbGRjYXJkLXNraXBcIiBjbGFzcz1cIndjLXNraXAtcGlsbFwiIHR5cGU9XCJidXR0b25cIj5BUFBMWUlORyBFRkZFQ1QgXHUwMEI3IFRBUCBUTyBTS0lQPC9idXR0b24+YFxuICAgICAgICAgIH1cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgY29uc3QgZGlzbWlzcyA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuZW5naW5lLmRpc21pc3NXaWxkY2FyZFJldmVhbCgpO1xuICAgIH07XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi13aWxkY2FyZC1jb250aW51ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRpc21pc3MpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4td2lsZGNhcmQtc2tpcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGRpc21pc3MpO1xuICAgIGlmICghd2MuaXNIdW1hbikge1xuICAgICAgdGhpcy53aWxkY2FyZE92ZXJsYXkucXVlcnlTZWxlY3RvcignLndjLWZyb250Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZGlzbWlzcyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJIdWQoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlID0gdGhpcy5lbmdpbmUuYWN0aXZlUGxheWVyO1xuICAgIGNvbnN0IGlzTG9jYWwgPSB0aGlzLmVuZ2luZS5pc0xvY2FsTXVsdGlwbGF5ZXI7XG4gICAgdGhpcy5yb3VuZEJhZGdlLmlubmVySFRNTCA9IGAke1kyS19JQ09OUy5nbG9iZX08c3Bhbj5STkQgJHt0aGlzLmVuZ2luZS5yb3VuZH0vJHt0aGlzLmVuZ2luZS5tYXhSb3VuZHN9PC9zcGFuPmA7XG5cbiAgICBpZiAodGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIHRoaXMuZXZlbnRCYWRnZS5jbGFzc0xpc3QucmVtb3ZlKCdpcy1oaWRkZW4nKTtcbiAgICAgIHRoaXMuZXZlbnRCYWRnZS5pbm5lckhUTUwgPSBgJHtZMktfSUNPTlMuc3RhcmJ1cnN0fTxzcGFuPiR7dGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQubmFtZX0gKCR7dGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQudHVybnNMZWZ0fVIpPC9zcGFuPmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZXZlbnRCYWRnZS5jbGFzc0xpc3QuYWRkKCdpcy1oaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5lbmdpbmUuYm90U3RhdHVzQmFubmVyKSB7XG4gICAgICB0aGlzLmJvdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdpcy1oaWRkZW4nLCAnaXMtbG9jYWwtdHVybicpO1xuICAgICAgdGhpcy5ib3RCYW5uZXIuc3R5bGUucmVtb3ZlUHJvcGVydHkoJy0tdHVybi1hY2NlbnQnKTtcbiAgICAgIHRoaXMuYm90QmFubmVyLmlubmVySFRNTCA9IGAke1kyS19JQ09OUy5vcmJpdFN0YXJ9PHNwYW4+JHt0aGlzLmVuZ2luZS5ib3RTdGF0dXNCYW5uZXJ9PC9zcGFuPmA7XG4gICAgfSBlbHNlIGlmIChpc0xvY2FsICYmIGFjdGl2ZSkge1xuICAgICAgdGhpcy5ib3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaXMtaGlkZGVuJyk7XG4gICAgICB0aGlzLmJvdEJhbm5lci5jbGFzc0xpc3QuYWRkKCdpcy1sb2NhbC10dXJuJyk7XG4gICAgICB0aGlzLmJvdEJhbm5lci5zdHlsZS5zZXRQcm9wZXJ0eSgnLS10dXJuLWFjY2VudCcsIGFjdGl2ZS5jb2xvcik7XG4gICAgICBjb25zdCBkYXJrRG90ID0gaXNEYXJrQWNjZW50KGFjdGl2ZS5jb2xvcik7XG4gICAgICBjb25zdCBzdGF0dXNUZXh0ID1cbiAgICAgICAgdGhpcy5lbmdpbmUucGhhc2UgPT09ICdhd2FpdF9yb2xsJ1xuICAgICAgICAgID8gYCR7YWN0aXZlLm5hbWV9J1MgVFVSTiBcdTAwQjcgUk9MTCBESUNFYFxuICAgICAgICAgIDogdGhpcy5lbmdpbmUucGhhc2UgPT09ICdyb2xsaW5nJyB8fCB0aGlzLmVuZ2luZS5waGFzZSA9PT0gJ21vdmluZydcbiAgICAgICAgICAgID8gYCR7YWN0aXZlLm5hbWV9IElTIE1PVklORy4uLmBcbiAgICAgICAgICAgIDogYCR7YWN0aXZlLm5hbWV9IElTIERFQ0lESU5HLi4uYDtcbiAgICAgIHRoaXMuYm90QmFubmVyLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInR1cm4tZG90IGljb24tc20gJHtkYXJrRG90ID8gJ2lzLWRhcmstYmcnIDogJyd9XCI+JHtnZXRBdmF0YXJJY29uU3ZnKGFjdGl2ZS5hdmF0YXIpfTwvc3Bhbj48c3Bhbj4ke3N0YXR1c1RleHR9PC9zcGFuPmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYm90QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2lzLWhpZGRlbicpO1xuICAgICAgdGhpcy5ib3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaXMtbG9jYWwtdHVybicpO1xuICAgIH1cblxuICAgIHRoaXMucGxheWVyc1N0cmlwLmlubmVySFRNTCA9IHRoaXMuZW5naW5lLnBsYXllcnNcbiAgICAgIC5tYXAoKHApID0+IHtcbiAgICAgICAgY29uc3QgaXNUdXJuID0gYWN0aXZlICYmIGFjdGl2ZS5pZCA9PT0gcC5pZDtcbiAgICAgICAgY29uc3Qgb3duZWRDb3VudCA9IHRoaXMuZW5naW5lLmdldE93bmVkUHJvcGVydGllcyhwLmlkKS5sZW5ndGg7XG4gICAgICAgIGNvbnN0IGRpc3RDb3VudCA9IHRoaXMuZW5naW5lLmdldE93bmVkRGlzdHJpY3RzKHAuaWQpLmxlbmd0aDtcbiAgICAgICAgY29uc3QgbmV0ID0gdGhpcy5lbmdpbmUuZ2V0TmV0V29ydGgocCk7XG4gICAgICAgIGNvbnN0IGRhcmtEb3QgPSBpc0RhcmtBY2NlbnQocC5jb2xvcik7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1wbGF5ZXItcGlsbCAke2lzVHVybiA/ICdpcy1hY3RpdmUnIDogJyd9ICR7cC5iYW5rcnVwdCA/ICdpcy1iYW5rcnVwdCcgOiAnJ31cIlxuICAgICAgICAgICAgICAgc3R5bGU9XCItLWFjY2VudDoke3AuY29sb3J9O1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhwLWRvdCAke2RhcmtEb3QgPyAnaXMtZGFyay1iZycgOiAnJ31cIiBzdHlsZT1cImJhY2tncm91bmQ6JHtwLmNvbG9yfTtcIj4ke2dldEF2YXRhckljb25TdmcocC5hdmF0YXIpfTwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhwLWluZm9cIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhwLW5hbWVcIj4ke3AubmFtZX0gJHtpc1R1cm4gPyBgPHNwYW4gY2xhc3M9XCJ0dXJuLXRhZyBpY29uLXNtXCI+JHtZMktfSUNPTlMuc3BhcmtsZTR9VFVSTjwvc3Bhbj5gIDogJyd9PC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJocC1jYXNoXCI+JCR7cC5jYXNoLnRvTG9jYWxlU3RyaW5nKCl9IDxzcGFuIGNsYXNzPVwiaHAtc3ViXCI+TlcgJCR7bmV0LnRvTG9jYWxlU3RyaW5nKCl9PC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaHAtbWV0YVwiPiR7b3duZWRDb3VudH0gTG90cyR7ZGlzdENvdW50ID4gMCA/IGAgXHUwMEI3ICske2Rpc3RDb3VudCAqIDV9JSBEaXN0YCA6ICcnfTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9KVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgY29uc3QgaHVtYW4gPSB0aGlzLmVuZ2luZS5odW1hblBsYXllcjtcbiAgICBjb25zdCBvd25lZENvdW50ID0gaHVtYW4gPyB0aGlzLmVuZ2luZS5nZXRPd25lZFByb3BlcnRpZXMoaHVtYW4uaWQpLmxlbmd0aCA6IDA7XG4gICAgY29uc3QgcGVya0NvdW50ID0gaHVtYW4gPyBodW1hbi5wZXJrcy5sZW5ndGggOiAwO1xuICAgIGNvbnN0IGJhZGdlVG90YWwgPSBvd25lZENvdW50ICsgcGVya0NvdW50O1xuICAgIHRoaXMuYm9va3NCdG4uaW5uZXJIVE1MID0gYCR7WTJLX0lDT05TLmJvb2t9PHNwYW4+Qk9PS1M8L3NwYW4+JHtiYWRnZVRvdGFsID4gMCA/IGA8c3BhbiBjbGFzcz1cImJvb2tzLWNvdW50LXBpbGxcIj4ke2JhZGdlVG90YWx9PC9zcGFuPmAgOiAnJ31gO1xuXG4gICAgY29uc3QgY2FuSHVtYW5Sb2xsID0gQm9vbGVhbihcbiAgICAgIGFjdGl2ZT8uaXNIdW1hbiAmJlxuICAgICAgICB0aGlzLmVuZ2luZS5waGFzZSA9PT0gJ2F3YWl0X3JvbGwnICYmXG4gICAgICAgICF0aGlzLmVuZ2luZS5tb2RhbCAmJlxuICAgICAgICAhdGhpcy5lbmdpbmUud2lsZGNhcmRSZXZlYWwsXG4gICAgKTtcbiAgICB0aGlzLnJvbGxCdG4uZGlzYWJsZWQgPSAhY2FuSHVtYW5Sb2xsO1xuICAgIGlmIChhY3RpdmU/LmlzSHVtYW4gJiYgdGhpcy5lbmdpbmUucGhhc2UgPT09ICdhd2FpdF9yb2xsJykge1xuICAgICAgY29uc3Qgcm9sbExhYmVsID0gaXNMb2NhbCA/IGAke2FjdGl2ZS5uYW1lfTogUk9MTCBESUNFYCA6ICdST0xMIERJQ0UnO1xuICAgICAgdGhpcy5yb2xsQnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5kaWNlfTwvc3Bhbj48c3Bhbj4ke3JvbGxMYWJlbH08L3NwYW4+YDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZW5naW5lLnBoYXNlID09PSAncm9sbGluZycgfHwgdGhpcy5lbmdpbmUucGhhc2UgPT09ICdtb3ZpbmcnKSB7XG4gICAgICB0aGlzLnJvbGxCdG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiYnRuLWNpcmNsZVwiPiR7dGhpcy5lbmdpbmUubGFzdERpY2VbMF0gKyB0aGlzLmVuZ2luZS5sYXN0RGljZVsxXX08L3NwYW4+PHNwYW4+TU9WSU5HLi4uPC9zcGFuPmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucm9sbEJ0bi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuc3BhcmtsZTR9PC9zcGFuPjxzcGFuPiR7YWN0aXZlPy5uYW1lID8/ICdCT1QnfSBUVVJOPC9zcGFuPmA7XG4gICAgfVxuXG4gICAgY29uc3QgaXNIdW1hbk9uU3RhcnQgPSBCb29sZWFuKGFjdGl2ZT8uaXNIdW1hbiAmJiBodW1hbiAmJiBodW1hbi50aWxlSW5kZXggPT09IDApO1xuICAgIHRoaXMuYnVpbGRCdG4uY2xhc3NMaXN0LnRvZ2dsZSgnaXMtaGlkZGVuJywgIWlzSHVtYW5PblN0YXJ0KTtcbiAgICB0aGlzLmJ1aWxkQnRuLmRpc2FibGVkID0gIWlzSHVtYW5PblN0YXJ0IHx8ICFjYW5IdW1hblJvbGw7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckJvb2tzTW9kYWwoZm9yY2U6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBodW1hbiA9IHRoaXMuZW5naW5lLmh1bWFuUGxheWVyO1xuICAgIGlmICghdGhpcy5ib29rc09wZW4gfHwgIWh1bWFuIHx8IHRoaXMuZW5naW5lLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmJvb2tzQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaXMtaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgb3duZWRQcm9wcyA9IHRoaXMuZW5naW5lLmdldE93bmVkUHJvcGVydGllcyhodW1hbi5pZCk7XG4gICAgY29uc3Qgb3duZWREaXN0cmljdHMgPSB0aGlzLmVuZ2luZS5nZXRPd25lZERpc3RyaWN0cyhodW1hbi5pZCk7XG4gICAgY29uc3QgY29JbnZlc3RtZW50cyA9IEFycmF5LmZyb20odGhpcy5lbmdpbmUucHJvcGVydGllcy52YWx1ZXMoKSkuZmlsdGVyKChwcikgPT5cbiAgICAgIHByLmNvSW52ZXN0b3JzLmluY2x1ZGVzKGh1bWFuLmlkKSxcbiAgICApO1xuICAgIGNvbnN0IGV2S2V5ID0gdGhpcy5lbmdpbmUuYWN0aXZlRXZlbnRcbiAgICAgID8gYCR7dGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQuaWR9OiR7dGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQudHVybnNMZWZ0fWBcbiAgICAgIDogJ25vbmUnO1xuICAgIGNvbnN0IHByb3BzU2lnID0gb3duZWRQcm9wcy5tYXAoKHApID0+IGAke3AudGlsZUluZGV4fToke3AudGllcn06JHtwLmNvSW52ZXN0b3JzLmxlbmd0aH1gKS5qb2luKCcsJyk7XG4gICAgY29uc3QgY2lTaWcgPSBjb0ludmVzdG1lbnRzLm1hcCgocCkgPT4gcC50aWxlSW5kZXgpLmpvaW4oJywnKTtcbiAgICBjb25zdCBuZXh0S2V5ID0gYCR7aHVtYW4uaWR9fCR7dGhpcy5ib29rc1RhYn18JHtodW1hbi5jYXNofXwke3Byb3BzU2lnfXwke2NpU2lnfXwke2h1bWFuLnBlcmtzLmpvaW4oJywnKX18JHtldktleX1gO1xuXG4gICAgaWYgKCFmb3JjZSAmJiB0aGlzLmJvb2tzUmVuZGVyS2V5ID09PSBuZXh0S2V5KSByZXR1cm47XG4gICAgdGhpcy5ib29rc1JlbmRlcktleSA9IG5leHRLZXk7XG5cbiAgICBjb25zdCBuZXRXb3J0aCA9IHRoaXMuZW5naW5lLmdldE5ldFdvcnRoKGh1bWFuKTtcbiAgICBjb25zdCBkaXN0Qm9udXNSYXRlID0gaHVtYW4ucGVya3MuaW5jbHVkZXMoJ2Rpc3RyaWN0X21hZ25hdGUnKSA/IDcuNSA6IDU7XG4gICAgY29uc3QgdG90YWxEaXN0Qm9udXMgPSBvd25lZERpc3RyaWN0cy5sZW5ndGggKiBkaXN0Qm9udXNSYXRlO1xuICAgIGNvbnN0IHRvdGFsQm9udXNlc0NvdW50ID1cbiAgICAgIGh1bWFuLnBlcmtzLmxlbmd0aCArIG93bmVkRGlzdHJpY3RzLmxlbmd0aCArIGNvSW52ZXN0bWVudHMubGVuZ3RoICsgKHRoaXMuZW5naW5lLmFjdGl2ZUV2ZW50ID8gMSA6IDApO1xuXG4gICAgY29uc3Qgc2hvd1Byb3BzID0gdGhpcy5ib29rc1RhYiA9PT0gJ2FsbCcgfHwgdGhpcy5ib29rc1RhYiA9PT0gJ3Byb3BlcnRpZXMnO1xuICAgIGNvbnN0IHNob3dCb251c2VzID0gdGhpcy5ib29rc1RhYiA9PT0gJ2FsbCcgfHwgdGhpcy5ib29rc1RhYiA9PT0gJ2JvbnVzZXMnO1xuXG4gICAgY29uc3QgYm9udXNJdGVtc0h0bWw6IHN0cmluZ1tdID0gW107XG5cbiAgICBpZiAodGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQpIHtcbiAgICAgIGNvbnN0IGV2ID0gdGhpcy5lbmdpbmUuYWN0aXZlRXZlbnQ7XG4gICAgICBib251c0l0ZW1zSHRtbC5wdXNoKGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInkyay1ib29rLWVudHJ5IGlzLXB1cnBsZVwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLWNpcmNsZVwiPiR7WTJLX0lDT05TLnN0YXJidXJzdH08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJib29rLWVudHJ5LWJvZHlcIj5cbiAgICAgICAgICAgIDxiPiR7ZXYubmFtZX0gPGVtIGNsYXNzPVwiaW5saW5lLXRhZ1wiPiR7ZXYudHVybnNMZWZ0fVIgTEVGVDwvZW0+PC9iPlxuICAgICAgICAgICAgPHNtYWxsPiR7ZXYuZGVzY3JpcHRpb259PC9zbWFsbD5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYCk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBkaXN0SWQgb2Ygb3duZWREaXN0cmljdHMpIHtcbiAgICAgIGNvbnN0IGRpc3QgPSBESVNUUklDVFNbZGlzdElkXTtcbiAgICAgIGJvbnVzSXRlbXNIdG1sLnB1c2goYFxuICAgICAgICA8ZGl2IGNsYXNzPVwieTJrLWJvb2stZW50cnkgaXMtbGltZVwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLWNpcmNsZVwiPiR7WTJLX0lDT05TLmRpYW1vbmR9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYm9vay1lbnRyeS1ib2R5XCI+XG4gICAgICAgICAgICA8Yj4ke2Rpc3QubmFtZX0gTW9ub3BvbHkgPGVtIGNsYXNzPVwiaW5saW5lLXRhZ1wiPiske2Rpc3RCb251c1JhdGV9JSBQQVlEQVk8L2VtPjwvYj5cbiAgICAgICAgICAgIDxzbWFsbD5GdWxsIGRpc3RyaWN0IG93bmVkIFx1MDBCNyArMjUlIHJlbnQgcG93ZXIgJmFtcDsgcGF5ZGF5IGJvbnVzIGV2ZXJ5IGxhcC48L3NtYWxsPlxuICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgKTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IHBlcmtJZCBvZiBodW1hbi5wZXJrcykge1xuICAgICAgY29uc3QgcGsgPSBQRVJLUy5maW5kKCh4KSA9PiB4LmlkID09PSBwZXJrSWQpO1xuICAgICAgaWYgKCFwaykgY29udGludWU7XG4gICAgICBjb25zdCBkYXJrQmcgPSBpc0RhcmtBY2NlbnQocGsuY29sb3IpO1xuICAgICAgYm9udXNJdGVtc0h0bWwucHVzaChgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ5MmstYm9vay1lbnRyeSAke2RhcmtCZyA/ICdpcy1wdXJwbGUnIDogJ2lzLXdoaXRlJ31cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtway5jb2xvcn07Y29sb3I6JHtkYXJrQmcgPyAnI0ZGRkZGRicgOiAnIzEyMTIxNCd9O1wiPiR7WTJLX0lDT05TLnNwYXJrbGU0fTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImJvb2stZW50cnktYm9keVwiPlxuICAgICAgICAgICAgPGI+JHtway5uYW1lfSA8ZW0gY2xhc3M9XCJpbmxpbmUtdGFnXCI+JHtway5iYWRnZX08L2VtPjwvYj5cbiAgICAgICAgICAgIDxzbWFsbD4ke3BrLmRlc2NyaXB0aW9ufTwvc21hbGw+XG4gICAgICAgICAgPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGApO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgY2kgb2YgY29JbnZlc3RtZW50cykge1xuICAgICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbY2kudGlsZUluZGV4XTtcbiAgICAgIGNvbnN0IGRpc3QgPSBkZWYuZGlzdHJpY3QgPyBESVNUUklDVFNbZGVmLmRpc3RyaWN0XSA6IG51bGw7XG4gICAgICBjb25zdCB5aWVsZFBjdCA9IGh1bWFuLnBlcmtzLmluY2x1ZGVzKCdjb19pbnZlc3RfYm9vc3QnKSA/ICcwLjglJyA6ICcwLjQlJztcbiAgICAgIGJvbnVzSXRlbXNIdG1sLnB1c2goYFxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInkyay1ib29rLWVudHJ5IGlzLXdoaXRlIGlzLXpvb21hYmxlXCIgZGF0YS16b29tLXRpbGU9XCIke2NpLnRpbGVJbmRleH1cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIiBzdHlsZT1cImJhY2tncm91bmQ6IzRBRThGRjtjb2xvcjojMTIxMjE0O1wiPiR7WTJLX0lDT05TLnBlcmNlbnR9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYm9vay1lbnRyeS1ib2R5XCI+XG4gICAgICAgICAgICA8Yj5Dby1JbnZlc3Q6ICR7ZGVmLm5hbWV9IDxlbSBjbGFzcz1cImlubGluZS10YWdcIj4rJHt5aWVsZFBjdH0vVFVSTjwvZW0+PC9iPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJib29rLWRpc3RyaWN0LXN1YlwiPiR7ZGlzdCA/IGRpc3QubmFtZSA6ICdTdHJlZXQnfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzbWFsbD5UaWVyIDMgVG93ZXIgc3Rha2UgXHUwMEI3IFRhcCB0byB2aWV3PC9zbWFsbD5cbiAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJib29rLXpvb20tY3VlXCI+JHtZMktfSUNPTlMuY3Jvc3NoYWlyfTwvc3Bhbj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICBgKTtcbiAgICB9XG5cbiAgICBjb25zdCBwcm9wc0h0bWwgPSBvd25lZFByb3BzXG4gICAgICAubWFwKChwcikgPT4ge1xuICAgICAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1twci50aWxlSW5kZXhdO1xuICAgICAgICBjb25zdCBkaXN0ID0gZGVmLmRpc3RyaWN0ID8gRElTVFJJQ1RTW2RlZi5kaXN0cmljdF0gOiBudWxsO1xuICAgICAgICBjb25zdCByZW50ID0gdGhpcy5lbmdpbmUuZ2V0RWZmZWN0aXZlUmVudChwci50aWxlSW5kZXgpO1xuICAgICAgICBjb25zdCBkYXJrRG90ID0gaXNEYXJrQWNjZW50KGRlZi5jb2xvcik7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJ5MmstYm9vay1lbnRyeSBpcy13aGl0ZSBpcy16b29tYWJsZVwiIGRhdGEtem9vbS10aWxlPVwiJHtwci50aWxlSW5kZXh9XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIiBzdHlsZT1cImJhY2tncm91bmQ6JHtkZWYuY29sb3J9O2NvbG9yOiR7ZGFya0RvdCA/ICcjRkZGRkZGJyA6ICcjMTIxMjE0J307XCI+VCR7cHIudGllcn08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJvb2stZW50cnktYm9keVwiPlxuICAgICAgICAgICAgICA8Yj4ke2RlZi5uYW1lfSA8ZW0gY2xhc3M9XCJpbmxpbmUtdGFnXCI+JHtUSUVSX05BTUVTW3ByLnRpZXJdLnRvVXBwZXJDYXNlKCl9PC9lbT48L2I+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYm9vay1kaXN0cmljdC1zdWJcIj4ke2Rpc3QgPyBkaXN0Lm5hbWUgOiAnU3RyZWV0J308L3NwYW4+XG4gICAgICAgICAgICAgIDxzbWFsbD5SZW50ICQke3JlbnR9JHtwci5jb0ludmVzdG9ycy5sZW5ndGggPiAwID8gYCBcdTAwQjcgJHtwci5jb0ludmVzdG9ycy5sZW5ndGh9IENvLUludmVzdG9yYCA6ICcnfSBcdTAwQjcgVGFwIHRvIHZpZXc8L3NtYWxsPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJib29rLXpvb20tY3VlXCI+JHtZMktfSUNPTlMuY3Jvc3NoYWlyfTwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBjb25zdCBib29rc1RpdGxlID0gdGhpcy5lbmdpbmUuaXNMb2NhbE11bHRpcGxheWVyXG4gICAgICA/IGAke2h1bWFuLm5hbWV9J3MgUG9ydGZvbGlvICZhbXA7IEJvbnVzZXNgXG4gICAgICA6ICdNeSBQb3J0Zm9saW8gJmFtcDsgQm9udXNlcyc7XG5cbiAgICB0aGlzLmJvb2tzQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc3RhbXAgaWNvbi1zbVwiIHN0eWxlPVwiYmFja2dyb3VuZDojQzFGQzMyO1wiPiR7WTJLX0lDT05TLmJvb2t9VFlDT09OIEJPT0tTPC9kaXY+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibW9kYWwtYmFyY29kZVwiPiR7WTJLX0lDT05TLmJhcmNvZGV9PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7Ym9va3NUaXRsZX08L2gyPlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXN0YXRzXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkNBU0g8L3NwYW4+PHN0cm9uZz4kJHtodW1hbi5jYXNoLnRvTG9jYWxlU3RyaW5nKCl9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPk5FVCBXT1JUSDwvc3Bhbj48c3Ryb25nPiQke25ldFdvcnRoLnRvTG9jYWxlU3RyaW5nKCl9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkRJU1QgQk9OVVM8L3NwYW4+PHN0cm9uZz4rJHt0b3RhbERpc3RCb251c30lPC9zdHJvbmc+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJib29rcy10YWJzXCI+XG4gICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwieTJrLXRhYi1idG4gJHt0aGlzLmJvb2tzVGFiID09PSAnYWxsJyA/ICdpcy1hY3RpdmUnIDogJyd9XCIgZGF0YS1ib29rcy10YWI9XCJhbGxcIj5BTEw8L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJ5MmstdGFiLWJ0biAke3RoaXMuYm9va3NUYWIgPT09ICdwcm9wZXJ0aWVzJyA/ICdpcy1hY3RpdmUnIDogJyd9XCIgZGF0YS1ib29rcy10YWI9XCJwcm9wZXJ0aWVzXCIgYXJpYS1sYWJlbD1cIlByb3BlcnRpZXMgKCR7b3duZWRQcm9wcy5sZW5ndGh9KVwiIHRpdGxlPVwiUHJvcGVydGllc1wiPjxzcGFuPiR7b3duZWRQcm9wcy5sZW5ndGh9PC9zcGFuPiR7WTJLX0lDT05TLmJ1aWxkaW5nfTwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cInkyay10YWItYnRuICR7dGhpcy5ib29rc1RhYiA9PT0gJ2JvbnVzZXMnID8gJ2lzLWFjdGl2ZScgOiAnJ31cIiBkYXRhLWJvb2tzLXRhYj1cImJvbnVzZXNcIiBhcmlhLWxhYmVsPVwiQm9udXNlcyAoJHt0b3RhbEJvbnVzZXNDb3VudH0pXCIgdGl0bGU9XCJCb251c2VzXCI+PHNwYW4+JHt0b3RhbEJvbnVzZXNDb3VudH08L3NwYW4+JHtZMktfSUNPTlMucGVyY2VudH08L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImJvb2tzLXNjcm9sbFwiPlxuICAgICAgICAke1xuICAgICAgICAgIHNob3dCb251c2VzXG4gICAgICAgICAgICA/IGBcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJvb2tzLXNlY3Rpb24tbGFiZWxcIj4ke1kyS19JQ09OUy5vcmJpdFN0YXJ9PHNwYW4+QUNUSVZFIEJPTlVTRVMgJmFtcDsgUEVSS1M8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICAgYm9udXNJdGVtc0h0bWwubGVuZ3RoID4gMFxuICAgICAgICAgICAgICAgICAgPyBib251c0l0ZW1zSHRtbC5qb2luKCcnKVxuICAgICAgICAgICAgICAgICAgOiBgPGRpdiBjbGFzcz1cImJvb2tzLWVtcHR5XCI+Tm8gYWN0aXZlIHBlcmtzIG9yIGRpc3RyaWN0IGJvbnVzZXMgeWV0LiBWaXNpdCBhIFBlcmsgTGFiIG9yIGNvbXBsZXRlIGEgZGlzdHJpY3QhPC9kaXY+YFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgICAgJHtcbiAgICAgICAgICBzaG93UHJvcHNcbiAgICAgICAgICAgID8gYFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYm9va3Mtc2VjdGlvbi1sYWJlbFwiPiR7WTJLX0lDT05TLmJ1aWxkaW5nfTxzcGFuPk9XTkVEIFBST1BFUlRJRVMgKCR7b3duZWRQcm9wcy5sZW5ndGh9KSBcdTAwQjcgQ0xJQ0sgVE8gWk9PTTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgICBvd25lZFByb3BzLmxlbmd0aCA+IDBcbiAgICAgICAgICAgICAgICAgID8gcHJvcHNIdG1sXG4gICAgICAgICAgICAgICAgICA6IGA8ZGl2IGNsYXNzPVwiYm9va3MtZW1wdHlcIj5ObyBwcm9wZXJ0aWVzIG93bmVkIHlldC4gUm9sbCB0aGUgZGljZSBhbmQgY2xhaW0gc3RyZWV0IGxvdHMhPC9kaXY+YFxuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICBgXG4gICAgICAgICAgICA6ICcnXG4gICAgICAgIH1cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1ib29rcy1jbG9zZVwiIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi1saW1lXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLWNpcmNsZVwiPiR7WTJLX0lDT05TLmNsb3NlfTwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj48Yj5DbG9zZSBCb29rczwvYj48c21hbGw+UmV0dXJuIHRvIGJvYXJkPC9zbWFsbD48L3NwYW4+XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3QgbW9kYWwgPSB0aGlzLmVuZ2luZS5tb2RhbDtcbiAgICBpZiAoIW1vZGFsIHx8IHRoaXMuZW5naW5lLndpbGRjYXJkUmV2ZWFsKSB7XG4gICAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgnaXMtaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2lzLWhpZGRlbicpO1xuICAgIGNvbnN0IGh1bWFuID0gdGhpcy5lbmdpbmUuaHVtYW5QbGF5ZXIhO1xuICAgIGNvbnN0IGlzTG9jYWwgPSB0aGlzLmVuZ2luZS5pc0xvY2FsTXVsdGlwbGF5ZXI7XG4gICAgY29uc3QgdHVyblByZWZpeCA9IGlzTG9jYWwgPyBgJHtodW1hbi5uYW1lfSBcdTAwQjcgYCA6ICcnO1xuXG4gICAgaWYgKG1vZGFsLnR5cGUgPT09ICdidXlfcHJvcGVydHknICYmIG1vZGFsLnRpbGVJbmRleCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1ttb2RhbC50aWxlSW5kZXhdO1xuICAgICAgY29uc3QgcHJpY2UgPSB0aGlzLmVuZ2luZS5nZXRFZmZlY3RpdmVQcmljZShtb2RhbC50aWxlSW5kZXgpO1xuICAgICAgY29uc3QgZGlzdCA9IGRlZi5kaXN0cmljdCA/IERJU1RSSUNUU1tkZWYuZGlzdHJpY3RdIDogbnVsbDtcbiAgICAgIGNvbnN0IGNhbkFmZm9yZCA9IGh1bWFuLmNhc2ggPj0gcHJpY2U7XG4gICAgICBjb25zdCBkYXJrU3RhbXAgPSBpc0RhcmtBY2NlbnQoZGVmLmNvbG9yKTtcblxuICAgICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zdGFtcCBpY29uLXNtICR7ZGFya1N0YW1wID8gJ2lzLWRhcmstYmcnIDogJyd9XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7ZGVmLmNvbG9yfTtcIj4ke1kyS19JQ09OUy5zcGFya2xlNH0ke3R1cm5QcmVmaXh9JHtkaXN0ID8gZGlzdC5uYW1lLnRvVXBwZXJDYXNlKCkgOiAnUFJPUEVSVFknfTwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kYWwtYmFyY29kZVwiPiR7WTJLX0lDT05TLmJhcmNvZGV9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj4ke2RlZi5uYW1lfTwvaDI+XG4gICAgICAgIDxwIGNsYXNzPVwibW9kYWwtc3ViXCI+VW5vd25lZCBzdHJlZXQgbG90ISBCdXlpbmcgaW1tZWRpYXRlbHkgYnVpbGRzIGEgPGI+U3RyZWV0IEtpb3NrIChUaWVyIDEpPC9iPi48L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zdGF0c1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPlBSSUNFPC9zcGFuPjxzdHJvbmc+JCR7cHJpY2V9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+QkFTRSBSRU5UPC9zcGFuPjxzdHJvbmc+JCR7ZGVmLmJhc2VSZW50fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPlVQR1JBREU8L3NwYW4+PHN0cm9uZz4kJHtkZWYudXBncmFkZUNvc3R9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtLWJ1eVwiIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi1saW1lXCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMucGx1c308L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48Yj5CdXkgJmFtcDsgQnVpbGQgS2lvc2s8L2I+PHNtYWxsPlBheSAkJHtwcmljZX0gKCR7aHVtYW4ubmFtZX0gQmFsOiAkJHtodW1hbi5jYXNofSk8L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwibS1wYXNzXCIgY2xhc3M9XCJ5MmstcGlsbC1idG4gYnRuLXdoaXRlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5hcnJvd1JpZ2h0fTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuPjxiPlBhc3MgVHVybjwvYj48c21hbGw+U2F2ZSBjYXNoIGZvciBsYXRlcjwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbS1idXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hbkJ1eVByb3BlcnR5KG1vZGFsLnRpbGVJbmRleCEpKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLXBhc3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblBhc3NPckNsb3NlTW9kYWwoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vZGFsLnR5cGUgPT09ICdsYW5kX293bmVkJyAmJiBtb2RhbC50aWxlSW5kZXggIT09IHVuZGVmaW5lZCkge1xuICAgICAgY29uc3QgZGVmID0gQk9BUkRfVElMRVNbbW9kYWwudGlsZUluZGV4XTtcbiAgICAgIGNvbnN0IHByb3AgPSB0aGlzLmVuZ2luZS5wcm9wZXJ0aWVzLmdldChtb2RhbC50aWxlSW5kZXgpITtcbiAgICAgIGNvbnN0IGNvc3QgPSB0aGlzLmVuZ2luZS5nZXRFZmZlY3RpdmVVcGdyYWRlQ29zdChtb2RhbC50aWxlSW5kZXgsIGh1bWFuKTtcbiAgICAgIGNvbnN0IG5leHRUaWVyTmFtZSA9IFRJRVJfTkFNRVNbTWF0aC5taW4oMywgcHJvcC50aWVyICsgMSldO1xuICAgICAgY29uc3QgY2FuQWZmb3JkID0gaHVtYW4uY2FzaCA+PSBjb3N0O1xuXG4gICAgICB0aGlzLm1vZGFsQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkZXItcm93XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXN0YW1wIGljb24tc21cIiBzdHlsZT1cImJhY2tncm91bmQ6I0MxRkMzMjtcIj4ke1kyS19JQ09OUy5kaWFtb25kfSR7aXNMb2NhbCA/IGAke2h1bWFuLm5hbWV9J1MgVFVSRmAgOiAnWU9VUiBUVVJGJ30gXHUwMEI3IFRJRVIgJHtwcm9wLnRpZXJ9PC9kaXY+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJtb2RhbC1iYXJjb2RlXCI+JHtZMktfSUNPTlMuYmFyY29kZX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8aDIgY2xhc3M9XCJtb2RhbC10aXRsZVwiPiR7ZGVmLm5hbWV9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1zdWJcIj5SZW5vdmF0ZSB0byA8Yj4ke25leHRUaWVyTmFtZX08L2I+JHtwcm9wLnRpZXIgPT09IDIgPyAnIFx1MjAxNCB1bmxvY2tzIENvLUludmVzdG1lbnQgJmFtcDsgaHVnZSByZW50IScgOiAnIGZvciBoaWdoZXIgcmVudCEnfTwvcD5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLXN0YXRzXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+Q1VSUkVOVDwvc3Bhbj48c3Ryb25nPiR7VElFUl9OQU1FU1twcm9wLnRpZXJdfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPk5FWFQgVElFUjwvc3Bhbj48c3Ryb25nPiR7bmV4dFRpZXJOYW1lfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkNPU1Q8L3NwYW4+PHN0cm9uZz4kJHtjb3N0fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwibS11cGdcIiBjbGFzcz1cInkyay1waWxsLWJ0biBidG4tcHVycGxlXCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuYnVpbGR9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4+PGI+UmVub3ZhdGUgdG8gJHtuZXh0VGllck5hbWV9PC9iPjxzbWFsbD5QYXkgJCR7Y29zdH08L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwibS1za2lwXCIgY2xhc3M9XCJ5MmstcGlsbC1idG4gYnRuLXdoaXRlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5jaGVja308L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48Yj5LZWVwIEN1cnJlbnQ8L2I+PHNtYWxsPkVuZCB0dXJuPC9zbWFsbD48L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLXVwZycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW5naW5lLmh1bWFuVXBncmFkZVByb3BlcnR5KG1vZGFsLnRpbGVJbmRleCEsIHRydWUpKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLXNraXAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblBhc3NPckNsb3NlTW9kYWwoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vZGFsLnR5cGUgPT09ICdvcHBvbmVudF9wcm9wZXJ0eScgJiYgbW9kYWwudGlsZUluZGV4ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW21vZGFsLnRpbGVJbmRleF07XG4gICAgICBjb25zdCBwcm9wID0gdGhpcy5lbmdpbmUucHJvcGVydGllcy5nZXQobW9kYWwudGlsZUluZGV4KSE7XG4gICAgICBjb25zdCBvd25lciA9IHRoaXMuZW5naW5lLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gcHJvcC5vd25lcklkKTtcbiAgICAgIGNvbnN0IHJlbnQgPSBtb2RhbC5yZW50RHVlID8/IDA7XG4gICAgICBjb25zdCBidXlvdXRDb3N0ID0gbW9kYWwuYnV5b3V0Q29zdCA/PyAwO1xuICAgICAgY29uc3QgY29JbnZlc3RDb3N0ID0gbW9kYWwuY29JbnZlc3RDb3N0ID8/IDA7XG4gICAgICBjb25zdCBjYW5CdXlvdXQgPSBodW1hbi5jYXNoID49IGJ1eW91dENvc3Q7XG4gICAgICBjb25zdCBjYW5Db0ludmVzdCA9IEJvb2xlYW4obW9kYWwuY2FuQ29JbnZlc3QgJiYgaHVtYW4uY2FzaCA+PSBjb0ludmVzdENvc3QpO1xuICAgICAgY29uc3Qgb3duZXJDb2xvciA9IG93bmVyPy5jb2xvciA/PyAnI0ZGNUU5Qyc7XG4gICAgICBjb25zdCBkYXJrU3RhbXAgPSBpc0RhcmtBY2NlbnQob3duZXJDb2xvcik7XG4gICAgICBjb25zdCBvd25lcklzSHVtYW4gPSBCb29sZWFuKG93bmVyPy5pc0h1bWFuKTtcblxuICAgICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zdGFtcCBpY29uLXNtICR7ZGFya1N0YW1wID8gJ2lzLWRhcmstYmcnIDogJyd9XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7b3duZXJDb2xvcn07XCI+JHtZMktfSUNPTlMuY3Jvc3NoYWlyfU9XTkVEIEJZICR7b3duZXI/Lm5hbWUgPz8gJ1JJVkFMJ308L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGFsLWJhcmNvZGVcIj4ke1kyS19JQ09OUy5iYXJjb2RlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtkZWYubmFtZX08L2gyPlxuICAgICAgICA8cCBjbGFzcz1cIm1vZGFsLXN1YlwiPiR7VElFUl9OQU1FU1twcm9wLnRpZXJdfSBcdTAwQjcgJHtcbiAgICAgICAgICBvd25lcklzSHVtYW5cbiAgICAgICAgICAgID8gYCR7aHVtYW4ubmFtZX0gY2FuIHBheSByZW50LCBvZmZlciBhIEJ1eW91dCB0byAke293bmVyPy5uYW1lfSwgb3IgQ28tSW52ZXN0LmBcbiAgICAgICAgICAgIDogJ1BheSByZW50LCBhdHRlbXB0IGEgSG9zdGlsZSBCdXlvdXQgKGJvdCBzZWNyZXRseSBkZWNpZGVzISksIG9yIENvLUludmVzdC4nXG4gICAgICAgIH08L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm0tcmVudFwiIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi13aGl0ZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuY29pbn08L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48Yj5QYXkgVG9sbCAkJHtyZW50fTwvYj48c21hbGw+JHtyZW50ID09PSAwID8gJ0Jsb2NrYWRlIFJpb3Qgd2FpdmVkIHRvbGwhJyA6IGBQYXkgJHtvd25lcj8ubmFtZX1gfTwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtLWJ1eW91dFwiIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi1wdXJwbGVcIiAke2NhbkJ1eW91dCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5ib2x0fTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuPjxiPiR7b3duZXJJc0h1bWFuID8gJ09mZmVyIEJ1eW91dCcgOiAnSG9zdGlsZSBCdXlvdXQnfSAoJCR7YnV5b3V0Q29zdH0pPC9iPjxzbWFsbD4ke1xuICAgICAgICAgICAgICBvd25lcklzSHVtYW4gPyBgQXNrICR7b3duZXI/Lm5hbWV9IHRvIHNlbGwgb3IgZGVmZW5kYCA6IGAke293bmVyPy5uYW1lfSBzZWNyZXRseSBhY2NlcHRzIG9yIGRlZmVuZHNgXG4gICAgICAgICAgICB9PC9zbWFsbD48L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgJHtcbiAgICAgICAgICAgIG1vZGFsLmNhbkNvSW52ZXN0XG4gICAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJtLWNvaW52ZXN0XCIgY2xhc3M9XCJ5MmstcGlsbC1idG4gYnRuLWxpbWVcIiAke2NhbkNvSW52ZXN0ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYnRuLWNpcmNsZVwiPiR7WTJLX0lDT05TLnBlcmNlbnR9PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+PGI+Q28tSW52ZXN0ICgkJHtjb0ludmVzdENvc3R9KTwvYj48c21hbGw+RWFybiArMC40JSB5aWVsZCBldmVyeSB0dXJuICsgMjAlIHJlbnQgc2hhcmU8L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2J1dHRvbj5gXG4gICAgICAgICAgICAgIDogJydcbiAgICAgICAgICB9XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLXJlbnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblBheVJlbnQobW9kYWwudGlsZUluZGV4ISkpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ20tYnV5b3V0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbmdpbmUuaHVtYW5BdHRlbXB0QnV5b3V0KG1vZGFsLnRpbGVJbmRleCEpKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLWNvaW52ZXN0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5lbmdpbmUuaHVtYW5Db0ludmVzdChtb2RhbC50aWxlSW5kZXghKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vZGFsLnR5cGUgPT09ICdidXlvdXRfb2ZmZXInICYmIG1vZGFsLnRpbGVJbmRleCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjb25zdCBkZWYgPSBCT0FSRF9USUxFU1ttb2RhbC50aWxlSW5kZXhdO1xuICAgICAgY29uc3QgcHJvcCA9IHRoaXMuZW5naW5lLnByb3BlcnRpZXMuZ2V0KG1vZGFsLnRpbGVJbmRleCkhO1xuICAgICAgY29uc3Qgb3duZXIgPSB0aGlzLmVuZ2luZS5wbGF5ZXJzLmZpbmQoKG8pID0+IG8uaWQgPT09IHByb3Aub3duZXJJZCk7XG4gICAgICBjb25zdCBidXllciA9IHRoaXMuZW5naW5lLnBsYXllcnMuZmluZCgobykgPT4gby5pZCA9PT0gbW9kYWwub2ZmZXJGcm9tUGxheWVySWQpID8/IGh1bWFuO1xuICAgICAgY29uc3QgYnV5b3V0Q29zdCA9IG1vZGFsLmJ1eW91dENvc3QgPz8gMDtcbiAgICAgIGNvbnN0IHJlbnQgPSBtb2RhbC5yZW50RHVlID8/IDA7XG4gICAgICBjb25zdCBvd25lckNvbG9yID0gb3duZXI/LmNvbG9yID8/ICcjQzFGQzMyJztcbiAgICAgIGNvbnN0IGRhcmtTdGFtcCA9IGlzRGFya0FjY2VudChvd25lckNvbG9yKTtcblxuICAgICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zdGFtcCBpY29uLXNtICR7ZGFya1N0YW1wID8gJ2lzLWRhcmstYmcnIDogJyd9XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7b3duZXJDb2xvcn07XCI+JHtZMktfSUNPTlMuYm9sdH0ke293bmVyPy5uYW1lID8/ICdPV05FUid9J1MgREVDSVNJT048L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGFsLWJhcmNvZGVcIj4ke1kyS19JQ09OUy5iYXJjb2RlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+QnV5b3V0IE9mZmVyOiAke2RlZi5uYW1lfTwvaDI+XG4gICAgICAgIDxwIGNsYXNzPVwibW9kYWwtc3ViXCI+PGI+JHtidXllci5uYW1lfTwvYj4gb2ZmZXJzIDxiPiQke2J1eW91dENvc3R9PC9iPiB0byBidXkgJHtkZWYubmFtZX0gZnJvbSA8Yj4ke293bmVyPy5uYW1lID8/ICdPd25lcid9PC9iPiE8L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm0tYnV5b3V0LWFjY2VwdFwiIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi1saW1lXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5jaGVja308L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48Yj5BY2NlcHQgJmFtcDsgU2VsbCAoKyQke2J1eW91dENvc3R9KTwvYj48c21hbGw+VHJhbnNmZXIgJHtkZWYubmFtZX0gdG8gJHtidXllci5uYW1lfTwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtLWJ1eW91dC1yZWplY3RcIiBjbGFzcz1cInkyay1waWxsLWJ0biBidG4tcHVycGxlXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImJ0bi1jaXJjbGVcIj4ke1kyS19JQ09OUy5jbG9zZX08L3NwYW4+XG4gICAgICAgICAgICA8c3Bhbj48Yj5EZWZlbmQgUHJvcGVydHk8L2I+PHNtYWxsPlJlamVjdCBidXlvdXQgXHUwMEI3ICR7YnV5ZXIubmFtZX0gcGF5cyAkJHtyZW50fSByZW50PC9zbWFsbD48L3NwYW4+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLWJ1eW91dC1hY2NlcHQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblJlc3BvbmRCdXlvdXQodHJ1ZSkpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ20tYnV5b3V0LXJlamVjdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW5naW5lLmh1bWFuUmVzcG9uZEJ1eW91dChmYWxzZSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChtb2RhbC50eXBlID09PSAncGVya19waWNrJyAmJiBtb2RhbC5wZXJrQ2hvaWNlcykge1xuICAgICAgdGhpcy5tb2RhbENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtaGVhZGVyLXJvd1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1zdGFtcCBpY29uLXNtIGlzLWRhcmstYmdcIiBzdHlsZT1cImJhY2tncm91bmQ6IzdFNTBCNTtcIj4ke1kyS19JQ09OUy5vcmJpdFN0YXJ9JHt0dXJuUHJlZml4fVBFUksgTEFCIFx1MDBCNyBQSUNLIDE8L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGFsLWJhcmNvZGVcIj4ke1kyS19JQ09OUy5iYXJjb2RlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHtpc0xvY2FsID8gYFVwZ3JhZGUgJHtodW1hbi5uYW1lfWAgOiAnVXBncmFkZSBZb3VyIFR5Y29vbid9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1zdWJcIj5DaG9vc2UgYSBwZXJtYW5lbnQgcm9ndWVsaWtlIHBlcmsgZm9yIHRoaXMgbWF0Y2ghPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9uc1wiPlxuICAgICAgICAgICR7bW9kYWwucGVya0Nob2ljZXNcbiAgICAgICAgICAgIC5tYXAoXG4gICAgICAgICAgICAgIChwaywgaSkgPT4gYFxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInkyay1waWxsLWJ0biAke2kgPT09IDAgPyAnYnRuLWxpbWUnIDogaSA9PT0gMSA/ICdidG4tcHVycGxlJyA6ICdidG4td2hpdGUnfVwiIGRhdGEtcGljay1wZXJrPVwiJHtway5pZH1cIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuc3BhcmtsZTR9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3Bhbj48Yj4ke3BrLm5hbWV9IDxlbSBjbGFzcz1cImlubGluZS10YWdcIj4ke3BrLmJhZGdlfTwvZW0+PC9iPjxzbWFsbD4ke3BrLmRlc2NyaXB0aW9ufTwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgYCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIC5qb2luKCcnKX1cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5tb2RhbENhcmQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXBpY2stcGVya10nKS5mb3JFYWNoKChiKSA9PiB7XG4gICAgICAgIGIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblBpY2tQZXJrKGIuZGF0YXNldC5waWNrUGVyayBhcyBhbnkpKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChtb2RhbC50eXBlID09PSAnZXZlbnRfYWxlcnQnKSB7XG4gICAgICBjb25zdCBhY2NlbnQgPSBtb2RhbC5ldmVudEFjY2VudCA/PyAnI0ZGNUU5Qyc7XG4gICAgICBjb25zdCBkYXJrU3RhbXAgPSBpc0RhcmtBY2NlbnQoYWNjZW50KTtcbiAgICAgIHRoaXMubW9kYWxDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlci1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc3RhbXAgaWNvbi1zbSAke2RhcmtTdGFtcCA/ICdpcy1kYXJrLWJnJyA6ICcnfVwiIHN0eWxlPVwiYmFja2dyb3VuZDoke2FjY2VudH07XCI+JHtZMktfSUNPTlMuc3RhcmJ1cnN0fSR7bW9kYWwuZXZlbnRUYWcgPz8gJ1dJTERDQVJEJ308L2Rpdj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGFsLWJhcmNvZGVcIj4ke1kyS19JQ09OUy5iYXJjb2RlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxoMiBjbGFzcz1cIm1vZGFsLXRpdGxlXCI+JHttb2RhbC5ldmVudFRpdGxlID8/ICdXaWxkY2FyZCBFdmVudCd9PC9oMj5cbiAgICAgICAgPHAgY2xhc3M9XCJtb2RhbC1zdWJcIj4ke21vZGFsLmV2ZW50Qm9keSA/PyAnJ308L3A+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1hY3Rpb25zXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm0tb2tcIiBjbGFzcz1cInkyay1waWxsLWJ0biBidG4tbGltZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuY2hlY2t9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4+PGI+R290IEl0ITwvYj48c21hbGw+Q29udGludWUgbWF0Y2g8L3NtYWxsPjwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ20tb2snKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmVuZ2luZS5odW1hblBhc3NPckNsb3NlTW9kYWwoKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vZGFsLnR5cGUgPT09ICd1cGdyYWRlX2RyYXdlcicpIHtcbiAgICAgIGNvbnN0IGFsbE93bmVkID0gdGhpcy5lbmdpbmUuZ2V0T3duZWRQcm9wZXJ0aWVzKGh1bWFuLmlkKTtcbiAgICAgIGNvbnN0IG93bmVkID0gYWxsT3duZWQuZmlsdGVyKChwKSA9PiBwLnRpZXIgPCAzKTtcbiAgICAgIGNvbnN0IGVtcHR5TXNnID1cbiAgICAgICAgYWxsT3duZWQubGVuZ3RoID09PSAwXG4gICAgICAgICAgPyBgJHtpc0xvY2FsID8gYCR7aHVtYW4ubmFtZX0gZG9lc24ndGAgOiBcIllvdSBkb24ndFwifSBvd24gYW55IHByb3BlcnRpZXMgeWV0LiBDbGFpbSBzdHJlZXQgbG90cyBmaXJzdCFgXG4gICAgICAgICAgOiBgQWxsICR7aXNMb2NhbCA/IGAke2h1bWFuLm5hbWV9J3NgIDogJ3lvdXInfSBwcm9wZXJ0aWVzIGFyZSBtYXhlZCBvdXQhYDtcbiAgICAgIHRoaXMubW9kYWxDYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlci1yb3dcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtc3RhbXAgaWNvbi1zbVwiIHN0eWxlPVwiYmFja2dyb3VuZDojQzFGQzMyO1wiPiR7WTJLX0lDT05TLmJ1aWxkfSR7dHVyblByZWZpeH1SRU5PVkFUSU9OIFNUVURJTzwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibW9kYWwtYmFyY29kZVwiPiR7WTJLX0lDT05TLmJhcmNvZGV9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGgyIGNsYXNzPVwibW9kYWwtdGl0bGVcIj5VcGdyYWRlIEJ1aWxkaW5nczwvaDI+XG4gICAgICAgIDxwIGNsYXNzPVwibW9kYWwtc3ViXCI+QmFsYW5jZTogPGI+JCR7aHVtYW4uY2FzaH08L2I+IFx1MDBCNyBNYXggb3V0IFRvd2VycyB0byB1bmxvY2sgQ28tSW52ZXN0bWVudHMhPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYWN0aW9ucyB1cGdyYWRlLXNjcm9sbFwiPlxuICAgICAgICAgICR7XG4gICAgICAgICAgICBvd25lZC5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgPyBgPHAgY2xhc3M9XCJtb2RhbC1zdWJcIj4ke2VtcHR5TXNnfTwvcD5gXG4gICAgICAgICAgICAgIDogb3duZWRcbiAgICAgICAgICAgICAgICAgIC5tYXAoKHByKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGRlZiA9IEJPQVJEX1RJTEVTW3ByLnRpbGVJbmRleF07XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvc3QgPSB0aGlzLmVuZ2luZS5nZXRFZmZlY3RpdmVVcGdyYWRlQ29zdChwci50aWxlSW5kZXgsIGh1bWFuKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgbmV4dE5hbWUgPSBUSUVSX05BTUVTW3ByLnRpZXIgKyAxXTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgYWZmb3JkID0gaHVtYW4uY2FzaCA+PSBjb3N0O1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBkYXJrVGllciA9IGlzRGFya0FjY2VudChkZWYuY29sb3IpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwieTJrLXBpbGwtYnRuIGJ0bi13aGl0ZVwiIGRhdGEtdXBnLXRpbGU9XCIke3ByLnRpbGVJbmRleH1cIiAke2FmZm9yZCA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7ZGVmLmNvbG9yfTtjb2xvcjoke2RhcmtUaWVyID8gJyNGRkZGRkYnIDogJyMxMjEyMTQnfTtcIj5UJHtwci50aWVyfTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj48Yj4ke2RlZi5uYW1lfSBcdTIxOTIgJHtuZXh0TmFtZX08L2I+PHNtYWxsPkNvc3Q6ICQke2Nvc3R9PC9zbWFsbD48L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAuam9pbignJylcbiAgICAgICAgICB9XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm0tY2xvc2UtdXBnXCIgY2xhc3M9XCJ5MmstcGlsbC1idG4gYnRuLXB1cnBsZVwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJidG4tY2lyY2xlXCI+JHtZMktfSUNPTlMuY2xvc2V9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4+PGI+QmFjayB0byBCb2FyZDwvYj48c21hbGw+UmVhZHkgdG8gcm9sbDwvc21hbGw+PC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgICB0aGlzLm1vZGFsQ2FyZC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtdXBnLXRpbGVdJykuZm9yRWFjaCgoYikgPT4ge1xuICAgICAgICBiLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW5naW5lLmh1bWFuVXBncmFkZVByb3BlcnR5KE51bWJlcihiLmRhdGFzZXQudXBnVGlsZSksIGZhbHNlKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLWNsb3NlLXVwZycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuZW5naW5lLmh1bWFuUGFzc09yQ2xvc2VNb2RhbCgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdhbWVPdmVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHdpbm5lciA9IHRoaXMuZW5naW5lLndpbm5lcjtcbiAgICBjb25zdCBpc0xvY2FsID0gdGhpcy5lbmdpbmUuaXNMb2NhbE11bHRpcGxheWVyO1xuICAgIGNvbnN0IGlzSHVtYW5XaW4gPSBCb29sZWFuKHdpbm5lcj8uaXNIdW1hbik7XG4gICAgY29uc3QgdGl0bGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnby10aXRsZScpO1xuICAgIGNvbnN0IHN1YkVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXN1YicpO1xuICAgIGNvbnN0IGJvYXJkRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ28tc3RhbmRpbmdzJyk7XG5cbiAgICBpZiAodGl0bGVFbCkge1xuICAgICAgdGl0bGVFbC5pbm5lckhUTUwgPSBpc0xvY2FsXG4gICAgICAgID8gYCR7d2lubmVyPy5uYW1lID8/ICdQMSd9IDxzcGFuIGNsYXNzPVwic2NyaXB0LWFjY2VudFwiPmNyb3duZWQhPC9zcGFuPmBcbiAgICAgICAgOiBpc0h1bWFuV2luXG4gICAgICAgICAgPyBgU1RSRUVUIDxzcGFuIGNsYXNzPVwic2NyaXB0LWFjY2VudFwiPmNyb3duZWQhPC9zcGFuPmBcbiAgICAgICAgICA6IGBNQVRDSCA8c3BhbiBjbGFzcz1cInNjcmlwdC1hY2NlbnRcIj5vdmVyITwvc3Bhbj5gO1xuICAgIH1cbiAgICBpZiAoc3ViRWwpIHtcbiAgICAgIHN1YkVsLnRleHRDb250ZW50ID0gaXNMb2NhbFxuICAgICAgICA/IGAke3dpbm5lcj8ubmFtZSA/PyAnUGxheWVyIDEnfSBkb21pbmF0ZWQgdGhlIExvY2FsIE11bHRpcGxheWVyIG1hdGNoIWBcbiAgICAgICAgOiBpc0h1bWFuV2luXG4gICAgICAgICAgPyAnWW91IGRvbWluYXRlZCBLaXJha3UgQm9hcmQgR2FtZSBhbmQgb3V0YnVpbHQgZXZlcnkgcml2YWwhJ1xuICAgICAgICAgIDogYCR7d2lubmVyPy5uYW1lID8/ICdBIHJpdmFsIGJvdCd9IGNsYWltZWQgdGhlIEtpcmFrdSBCb2FyZCBHYW1lIGNyb3duLmA7XG4gICAgfVxuICAgIGlmIChib2FyZEVsKSB7XG4gICAgICBjb25zdCByYW5rZWQgPSBbLi4udGhpcy5lbmdpbmUucGxheWVyc10uc29ydCgoYSwgYikgPT4ge1xuICAgICAgICBpZiAoYS5iYW5rcnVwdCAhPT0gYi5iYW5rcnVwdCkgcmV0dXJuIGEuYmFua3J1cHQgPyAxIDogLTE7XG4gICAgICAgIHJldHVybiB0aGlzLmVuZ2luZS5nZXROZXRXb3J0aChiKSAtIHRoaXMuZW5naW5lLmdldE5ldFdvcnRoKGEpO1xuICAgICAgfSk7XG4gICAgICBib2FyZEVsLmlubmVySFRNTCA9IHJhbmtlZFxuICAgICAgICAubWFwKFxuICAgICAgICAgIChwLCBpKSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJnby1yb3cgJHtpID09PSAwID8gJ2lzLXdpbm5lcicgOiAnJ31cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdvLXJhbmtcIj4jJHtpICsgMX08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJnby1uYW1lXCIgc3R5bGU9XCJjb2xvcjoke3AuY29sb3J9O1wiPiR7Z2V0QXZhdGFySWNvblN2ZyhwLmF2YXRhcil9ICR7cC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImdvLW53XCI+JHtwLmJhbmtydXB0ID8gJ0JBTktSVVBUJyA6IGAkJHt0aGlzLmVuZ2luZS5nZXROZXRXb3J0aChwKS50b0xvY2FsZVN0cmluZygpfWB9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIGAsXG4gICAgICAgIClcbiAgICAgICAgLmpvaW4oJycpO1xuICAgIH1cbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQTtBQUVBLFFBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsUUFDSSxTQUFTO0FBU2IsYUFBUyxTQUFTO0FBQUEsSUFBQztBQVNuQixRQUFJLE9BQU8sUUFBUTtBQUNqQixhQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFVBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxJQUN4QztBQVdBLGFBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixXQUFLLEtBQUs7QUFDVixXQUFLLFVBQVU7QUFDZixXQUFLLE9BQU8sUUFBUTtBQUFBLElBQ3RCO0FBYUEsYUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxVQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGNBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLE1BQ3ZEO0FBRUEsVUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsVUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxlQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUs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
