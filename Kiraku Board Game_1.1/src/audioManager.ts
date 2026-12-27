import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_TRACKS = {
  bgm: 'assets/audio/bgm_y2k.mp3',
  click: 'assets/audio/sfx_click.wav',
  hop: 'assets/audio/sfx_hop.wav',
  dice: 'assets/audio/sfx_dice.wav',
  cash: 'assets/audio/sfx_cash.wav',
  buy: 'assets/audio/sfx_buy.wav',
  upgrade: 'assets/audio/sfx_upgrade.wav',
  event: 'assets/audio/sfx_event.wav',
  win: 'assets/audio/sfx_win.wav',
  bankrupt: 'assets/audio/sfx_bankrupt.wav',
} as const;

export type SfxKey = Exclude<keyof typeof SFX_TRACKS, 'bgm'>;

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private unlocked = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'sketch_street_tycoon_muted',
      defaultSfxMinGapMs: 45,
    });

    document.addEventListener('visibilitychange', () => {
      const ctx = this.audio.context;
      if (!ctx) return;
      if (document.hidden) {
        ctx.suspend().catch(() => {});
      } else if (!this.audio.isMuted()) {
        ctx.resume().catch(() => {});
      }
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    try {
      await this.audio.load(SFX_TRACKS);
      this.loaded = true;
    } catch {
      // Non-fatal if audio fails in headless environment
    }
  }

  public unlockAndStartBgm(): void {
    if (!this.unlocked) {
      this.audio.unlock();
      this.unlocked = true;
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 450 });
    }
  }

  public play(key: SfxKey, opts?: { rate?: number; jitter?: number; volume?: number }): void {
    if (!this.unlocked) return;
    this.audio.playSfx(key, {
      volume: opts?.volume ?? 0.78,
      rate: opts?.rate ?? 1.0,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted && this.unlocked && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 250 });
    }
    return muted;
  }

  public setMuted(muted: boolean): void {
    this.audio.setMuted(muted);
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
