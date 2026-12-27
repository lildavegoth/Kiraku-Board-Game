import {
  ACCENT_COLORS,
  AVATAR_OPTIONS,
  BOARD_TILES,
  DISTRICTS,
  PERKS,
  TIER_NAMES,
} from './boardData';
import { GameEngine } from './gameEngine';
import type { SoundController } from './audioManager';
import { ROUND_PRESETS } from './types';
import type { AvatarId, GameConfig, GameMode, RoundPresetId, SavedMatchState, WildcardEventId } from './types';
import { Y2K_ICONS, getAvatarIconSvg } from './y2kIcons';

export interface UICallbacks {
  onFocusTile?: (tileIndex: number) => void;
  onStartNewMatch?: () => void;
  onResumeMatch?: () => void;
  onResetSavedMatch?: () => void;
  onQuitToMenu?: () => void;
  onToggleSlowMovements?: (enabled: boolean) => void;
  onToggleMute?: (muted: boolean) => void;
  onMenuPrefsChanged?: (prefs: GameConfig) => void;
}

function isDarkAccent(hex: string): boolean {
  return hex.toUpperCase() === '#7E50B5';
}

function getWildcardEventIcon(id: WildcardEventId): string {
  switch (id) {
    case 'market_crash':
      return Y2K_ICONS.warning;
    case 'tax_audit':
      return Y2K_ICONS.percent;
    case 'blockade_riot':
      return Y2K_ICONS.starburst;
    case 'neon_boom':
      return Y2K_ICONS.sparkle4;
  }
}

function getWildcardCardMeta(id: WildcardEventId): { serial: string; suit: string; subtype: string } {
  switch (id) {
    case 'market_crash':
      return { serial: 'WC-01', suit: '▼', subtype: 'GLOBAL MARKET EVENT' };
    case 'tax_audit':
      return { serial: 'WC-02', suit: '%', subtype: 'CITYWIDE TAX EVENT' };
    case 'blockade_riot':
      return { serial: 'WC-03', suit: '✦', subtype: 'DISTRICT BLOCKADE' };
    case 'neon_boom':
      return { serial: 'WC-04', suit: '★', subtype: 'DISTRICT SURGE EVENT' };
  }
}

export class UIController {
  private readonly engine: GameEngine;
  private readonly sound: SoundController;
  private readonly callbacks: UICallbacks;

  private config: GameConfig = {
    mode: 'bots',
    botCount: 1,
    localPlayerCount: 2,
    playerAvatar: 'crown',
    playerColor: '#C1FC32',
    maxRounds: 20,
    roundPreset: 'basic',
    botDifficulty: 'normal',
  };

  private readonly menuScreen = document.getElementById('menu-screen') as HTMLElement;
  private readonly hudLayer = document.getElementById('hud-layer') as HTMLElement;
  private readonly pauseOverlay = document.getElementById('pause-overlay') as HTMLElement;
  private readonly pauseMainView = document.getElementById('pause-main-view') as HTMLElement;
  private readonly pauseSettingsView = document.getElementById('pause-settings-view') as HTMLElement;
  private readonly wildcardOverlay = document.getElementById('wildcard-overlay') as HTMLElement;
  private readonly modalBackdrop = document.getElementById('modal-backdrop') as HTMLElement;
  private readonly modalCard = document.getElementById('modal-card') as HTMLElement;
  private readonly gameoverScreen = document.getElementById('gameover-screen') as HTMLElement;
  private readonly playersStrip = document.getElementById('hud-players') as HTMLElement;
  private readonly roundBadge = document.getElementById('hud-round') as HTMLElement;
  private readonly eventBadge = document.getElementById('hud-event-pill') as HTMLElement;
  private readonly botBanner = document.getElementById('bot-thinking-pill') as HTMLElement;
  private readonly toastFeed = document.getElementById('toast-feed') as HTMLElement;
  private readonly rollBtn = document.getElementById('btn-roll') as HTMLButtonElement;
  private readonly buildBtn = document.getElementById('btn-build') as HTMLButtonElement;
  private readonly pauseMuteBtn = document.getElementById('btn-pause-mute') as HTMLButtonElement;
  private readonly slowMovementsBtn = document.getElementById('btn-slow-movements') as HTMLButtonElement;
  private readonly slowMovementsSub = document.getElementById('slow-movements-sub') as HTMLElement;
  private readonly menuMuteBtn = document.getElementById('btn-menu-mute') as HTMLButtonElement;
  private readonly startBtn = document.getElementById('btn-start-match') as HTMLButtonElement;
  private readonly resumeRow = document.getElementById('resume-match-row') as HTMLElement;
  private readonly resumeBtn = document.getElementById('btn-resume-match') as HTMLButtonElement;
  private readonly resetMatchBtn = document.getElementById('btn-reset-match') as HTMLButtonElement;
  private readonly modeCardDesc = document.getElementById('mode-card-desc') as HTMLElement;
  private readonly tokenCardDesc = document.getElementById('token-card-desc') as HTMLElement;
  private readonly rivalsToggleBtn = document.getElementById('btn-rivals-toggle') as HTMLButtonElement;
  private readonly rivalsBtnTag = document.getElementById('rivals-btn-tag') as HTMLElement;
  private readonly rivalsCurrentLabel = document.getElementById('rivals-current-label') as HTMLElement;
  private readonly botCountList = document.getElementById('bot-count-list') as HTMLElement;
  private readonly localCountList = document.getElementById('local-count-list') as HTMLElement;
  private readonly roundsOpenBtn = document.getElementById('btn-rounds-open') as HTMLButtonElement;
  private readonly roundsCurrentLabel = document.getElementById('rounds-current-label') as HTMLElement;
  private readonly roundsBackdrop = document.getElementById('rounds-backdrop') as HTMLElement;
  private readonly roundsCard = document.getElementById('rounds-card') as HTMLElement;
  private readonly booksBtn = document.getElementById('btn-books') as HTMLButtonElement;
  private readonly booksBackdrop = document.getElementById('books-backdrop') as HTMLElement;
  private readonly booksCard = document.getElementById('books-card') as HTMLElement;

  private toastTimer = 0;
  private pauseMenuOpen = false;
  private settingsSubView = false;
  private roundsPopupOpen = false;
  private rivalsDropdownOpen = false;
  private slowMovements = false;
  private booksOpen = false;
  private booksTab: 'all' | 'properties' | 'bonuses' = 'all';
  private booksRenderKey: string | null = null;
  private renderedWildcardKey: string | null = null;
  private savedMatch: SavedMatchState | null = null;
  private isReady = false;

  constructor(engine: GameEngine, sound: SoundController, callbacks: UICallbacks = {}) {
    this.engine = engine;
    this.sound = sound;
    this.callbacks = callbacks;
    this.bindMenuControls();
    this.bindHudControls();
    this.engine.on('stateChanged', () => this.render());
    this.engine.on('toast', (text, accent) => this.pushToast(text, accent));
  }

  public setReady(): void {
    this.isReady = true;
    this.startBtn.dataset.gate = 'ready';
    this.startBtn.disabled = false;
    this.updateModeUI();
    this.renderResumeButton();
  }

  public setSlowMovements(enabled: boolean): void {
    this.slowMovements = enabled;
    this.updateSlowMovementsUI();
  }

  public syncMuteUI(): void {
    this.updateMuteButtons(this.sound.isMuted());
  }

  public applyMenuPrefs(prefs: GameConfig): void {
    this.config = { ...prefs };
    document.querySelectorAll<HTMLButtonElement>('[data-game-mode]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.gameMode === this.config.mode);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-bot-count]').forEach((b) => {
      b.classList.toggle('is-selected', Number(b.dataset.botCount) === this.config.botCount);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-local-count]').forEach((b) => {
      b.classList.toggle('is-selected', Number(b.dataset.localCount) === this.config.localPlayerCount);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-avatar]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.avatar === this.config.playerAvatar);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-color]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.color === this.config.playerColor);
    });
    this.updateModeUI();
    this.updateRoundsButtonLabel();
  }

  private emitMenuPrefsChanged(): void {
    this.callbacks.onMenuPrefsChanged?.({ ...this.config });
  }

  private updateSlowMovementsUI(): void {
    if (!this.slowMovementsBtn) return;
    this.slowMovementsBtn.classList.toggle('is-on', this.slowMovements);
    this.slowMovementsBtn.setAttribute('aria-checked', this.slowMovements ? 'true' : 'false');
    if (this.slowMovementsSub) {
      this.slowMovementsSub.textContent = this.slowMovements
        ? 'Slower token step animation (ON)'
        : 'Normal token speed (OFF)';
    }
  }

  public setSavedMatch(saved: SavedMatchState | null): void {
    this.savedMatch = saved;
    this.renderResumeButton();
  }

  private renderResumeButton(): void {
    if (!this.resumeRow || !this.resumeBtn) return;
    if (!this.savedMatch || !this.isReady) {
      this.resumeRow.classList.add('is-hidden');
      return;
    }
    const isLocal =
      this.savedMatch.config?.mode === 'local' ||
      (this.savedMatch.players.length >= 2 && this.savedMatch.players.every((p) => p.isHuman));
    const human = this.savedMatch.players.find((p) => p.isHuman) ?? this.savedMatch.players[0];
    const botsCount = Math.max(1, this.savedMatch.players.length - 1);
    const sub = this.resumeBtn.querySelector('.resume-btn-sub');
    if (sub) {
      if (isLocal) {
        sub.textContent = `Round ${this.savedMatch.round}/${this.savedMatch.maxRounds} · Local ${this.savedMatch.players.length}P Pass & Play`;
      } else {
        const cashStr = human ? `$${human.cash.toLocaleString()}` : '$1,500';
        sub.textContent = `Round ${this.savedMatch.round}/${this.savedMatch.maxRounds} · ${cashStr} · ${botsCount} ${botsCount === 1 ? 'Bot' : 'Bots'}`;
      }
    }
    this.resumeRow.classList.remove('is-hidden');
  }

  private updateModeUI(): void {
    const isLocal = this.config.mode === 'local';

    if (this.modeCardDesc) {
      this.modeCardDesc.textContent = isLocal
        ? 'Face-to-face pass & play · Zero AI bots'
        : 'Solo vs 1 to 3 smart AI bots';
    }
    if (this.tokenCardDesc) {
      this.tokenCardDesc.textContent = isLocal
        ? 'Customize Player 1 avatar (P2–P4 auto-assigned)'
        : 'Customize your 3D board avatar';
    }

    if (this.rivalsBtnTag) {
      this.rivalsBtnTag.textContent = isLocal ? 'PLAYERS' : 'BOTS';
      this.rivalsBtnTag.classList.toggle('is-purple', isLocal);
    }

    if (this.rivalsCurrentLabel) {
      if (isLocal) {
        this.rivalsCurrentLabel.textContent = `${this.config.localPlayerCount} Players · Pass & Play`;
      } else {
        const botLabels: Record<1 | 2 | 3, string> = {
          1: '1 Bot · Duel',
          2: '2 Bots · Trio',
          3: '3 Bots · 4P',
        };
        this.rivalsCurrentLabel.textContent = botLabels[this.config.botCount];
      }
    }

    this.rivalsToggleBtn?.classList.toggle('is-open', this.rivalsDropdownOpen);
    this.rivalsToggleBtn?.setAttribute('aria-expanded', this.rivalsDropdownOpen ? 'true' : 'false');
    this.botCountList?.classList.toggle('is-hidden', !this.rivalsDropdownOpen || isLocal);
    this.localCountList?.classList.toggle('is-hidden', !this.rivalsDropdownOpen || !isLocal);

    if (this.isReady) {
      const label = this.startBtn.querySelector('.start-btn-title');
      if (label) label.textContent = isLocal ? 'START LOCAL MATCH' : 'START YOUR MATCH';
      const sub = this.startBtn.querySelector('.start-btn-sub');
      if (sub) {
        sub.textContent = isLocal
          ? `${this.config.localPlayerCount}-Player local pass & play · No bots`
          : 'Roll into Kiraku Board Game & build your empire';
      }
    }
  }

  private updateRoundsButtonLabel(): void {
    const preset = ROUND_PRESETS.find((r) => r.id === this.config.roundPreset) ?? ROUND_PRESETS[0];
    if (this.roundsCurrentLabel) {
      this.roundsCurrentLabel.textContent = `${preset.label} · ${preset.rounds} Rounds`;
    }
  }

  private openRoundsPopup(): void {
    this.roundsPopupOpen = true;
    this.renderRoundsPopup();
    this.roundsBackdrop.classList.remove('is-hidden');
  }

  private closeRoundsPopup(): void {
    this.roundsPopupOpen = false;
    this.roundsBackdrop.classList.add('is-hidden');
  }

  private renderRoundsPopup(): void {
    const isLocal = this.config.mode === 'local';
    const optionsHtml = ROUND_PRESETS.map((preset) => {
      const selected = this.config.roundPreset === preset.id;
      const isPro = preset.id === 'pro';
      const note = isLocal
        ? `${preset.rounds}-round local face-to-face match`
        : isPro
          ? 'Medium bot difficulty · Smarter rivals'
          : preset.note;
      return `
        <button type="button"
          class="y2k-pill-btn ${selected ? 'btn-lime' : isPro ? 'btn-purple' : 'btn-white'} ${selected ? 'is-selected-round' : ''}"
          data-round-preset="${preset.id}">
          <span class="btn-circle">${preset.rounds}</span>
          <span>
            <b>${preset.label} · ${preset.rounds} Rounds ${selected ? '<em class="inline-tag">SELECTED</em>' : ''}</b>
            <small>${note}</small>
          </span>
        </button>
      `;
    }).join('');

    this.roundsCard.innerHTML = `
      <div class="modal-header-row">
        <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.globe}MATCH LENGTH</div>
        <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
      </div>
      <h2 class="modal-title">Select Rounds</h2>
      <p class="modal-sub">${
        isLocal
          ? 'Pick how many rounds your local multiplayer match will run.'
          : 'Pick how long the match runs. Pro mode unlocks smarter Medium AI bots!'
      }</p>
      <div class="modal-actions">
        ${optionsHtml}
        <button id="btn-rounds-close" class="y2k-pill-btn btn-white" type="button" style="min-height:46px;">
          <span class="btn-circle">${Y2K_ICONS.close}</span>
          <span><b>Done</b><small>Return to main menu</small></span>
        </button>
      </div>
    `;
  }

  private openBooks(): void {
    if (this.engine.screen !== 'playing' || this.pauseMenuOpen) return;
    this.booksOpen = true;
    this.booksBackdrop.classList.remove('is-hidden');
    this.renderBooksModal(true);
  }

  private closeBooks(): void {
    this.booksOpen = false;
    this.booksRenderKey = null;
    this.booksBackdrop.classList.add('is-hidden');
  }

  private openPauseMenu(): void {
    if (this.engine.screen !== 'playing') return;
    this.closeBooks();
    this.pauseMenuOpen = true;
    this.settingsSubView = false;
    this.engine.paused = true;
    this.renderPauseOverlay();
  }

  private closePauseMenu(): void {
    this.pauseMenuOpen = false;
    this.settingsSubView = false;
    this.engine.paused = false;
    this.renderPauseOverlay();
  }

  private renderPauseOverlay(): void {
    const show = this.pauseMenuOpen && this.engine.screen === 'playing';
    this.pauseOverlay.classList.toggle('is-hidden', !show);
    if (!show) return;
    this.pauseMainView.classList.toggle('is-hidden', this.settingsSubView);
    this.pauseSettingsView.classList.toggle('is-hidden', !this.settingsSubView);
    this.updateMuteButtons(this.sound.isMuted());
    this.updateSlowMovementsUI();
  }

  private bindMenuControls(): void {
    const modeBtns = document.querySelectorAll<HTMLButtonElement>('[data-game-mode]');
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sound.play('click');
        const nextMode = (btn.dataset.gameMode === 'local' ? 'local' : 'bots') as GameMode;
        this.config.mode = nextMode;
        this.rivalsDropdownOpen = false;
        modeBtns.forEach((b) => b.classList.toggle('is-selected', b.dataset.gameMode === nextMode));
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });

    this.rivalsToggleBtn?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.rivalsDropdownOpen = !this.rivalsDropdownOpen;
      this.updateModeUI();
    });

    const botBtns = document.querySelectorAll<HTMLButtonElement>('[data-bot-count]');
    botBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sound.play('click');
        const val = Number(btn.dataset.botCount) as 1 | 2 | 3;
        this.config.botCount = val;
        botBtns.forEach((b) => b.classList.toggle('is-selected', Number(b.dataset.botCount) === val));
        this.rivalsDropdownOpen = false;
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });

    const localBtns = document.querySelectorAll<HTMLButtonElement>('[data-local-count]');
    localBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlockAndStartBgm();
        this.sound.play('click');
        const val = Number(btn.dataset.localCount) as 2 | 3 | 4;
        this.config.localPlayerCount = val;
        localBtns.forEach((b) => b.classList.toggle('is-selected', Number(b.dataset.localCount) === val));
        this.rivalsDropdownOpen = false;
        this.updateModeUI();
        this.emitMenuPrefsChanged();
      });
    });

    this.updateModeUI();
    this.updateRoundsButtonLabel();
    this.roundsOpenBtn?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.openRoundsPopup();
    });

    this.roundsBackdrop?.addEventListener('click', (e) => {
      if (e.target === this.roundsBackdrop) {
        this.sound.play('click');
        this.closeRoundsPopup();
      }
    });

    this.roundsCard?.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const presetBtn = target.closest<HTMLButtonElement>('[data-round-preset]');
      if (presetBtn) {
        const id = presetBtn.dataset.roundPreset as RoundPresetId;
        const found = ROUND_PRESETS.find((r) => r.id === id);
        if (found) {
          this.sound.play('click');
          this.config.roundPreset = found.id;
          this.config.maxRounds = found.rounds;
          this.config.botDifficulty = found.botDifficulty;
          this.updateRoundsButtonLabel();
          this.emitMenuPrefsChanged();
          this.closeRoundsPopup();
        }
        return;
      }
      if (target.closest('#btn-rounds-close')) {
        this.sound.play('click');
        this.closeRoundsPopup();
      }
    });

    const avatarContainer = document.getElementById('avatar-selector');
    if (avatarContainer) {
      avatarContainer.innerHTML = AVATAR_OPTIONS.map(
        (av, idx) => `
        <button type="button" class="y2k-chip ${idx === 0 ? 'is-selected' : ''}" data-avatar="${av.id}">
          <span class="chip-icon">${getAvatarIconSvg(av.id)}</span>
          <span class="chip-label">${av.name}</span>
        </button>
      `,
      ).join('');
      const avBtns = avatarContainer.querySelectorAll<HTMLButtonElement>('[data-avatar]');
      avBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.sound.unlockAndStartBgm();
          this.sound.play('click');
          this.config.playerAvatar = btn.dataset.avatar as AvatarId;
          avBtns.forEach((b) => b.classList.toggle('is-selected', b.dataset.avatar === this.config.playerAvatar));
          this.emitMenuPrefsChanged();
        });
      });
    }

    const colorContainer = document.getElementById('color-selector');
    if (colorContainer) {
      colorContainer.innerHTML = ACCENT_COLORS.map(
        (c, idx) => `
        <button type="button" class="color-swatch ${idx === 0 ? 'is-selected' : ''}"
          data-color="${c.hex}" aria-label="${c.name}" title="${c.name}"
          style="background:${c.hex};"></button>
      `,
      ).join('');
      const colBtns = colorContainer.querySelectorAll<HTMLButtonElement>('[data-color]');
      colBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.sound.unlockAndStartBgm();
          this.sound.play('click');
          this.config.playerColor = btn.dataset.color ?? '#C1FC32';
          colBtns.forEach((b) => b.classList.toggle('is-selected', b.dataset.color === this.config.playerColor));
          this.emitMenuPrefsChanged();
        });
      });
    }

    this.resumeBtn?.addEventListener('click', () => {
      if (!this.isReady || !this.savedMatch) return;
      this.sound.unlockAndStartBgm();
      this.sound.play('buy');
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.rivalsDropdownOpen = false;
      this.closeRoundsPopup();
      this.closeBooks();
      this.toastFeed.innerHTML = '';
      this.callbacks.onResumeMatch?.();
    });

    this.resetMatchBtn?.addEventListener('click', () => {
      if (!this.isReady || !this.savedMatch) return;
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.callbacks.onResetSavedMatch?.();
    });

    this.startBtn.addEventListener('click', () => {
      if (this.startBtn.disabled) return;
      this.sound.unlockAndStartBgm();
      this.sound.play('buy');
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.rivalsDropdownOpen = false;
      this.closeRoundsPopup();
      this.closeBooks();
      this.toastFeed.innerHTML = '';
      this.engine.startNewGame({ ...this.config });
      this.callbacks.onStartNewMatch?.();
    });

    const toggleMute = () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      const muted = this.sound.toggleMute();
      this.updateMuteButtons(muted);
      this.callbacks.onToggleMute?.(muted);
    };
    this.pauseMuteBtn.addEventListener('click', toggleMute);
    this.menuMuteBtn.addEventListener('click', toggleMute);
    this.updateMuteButtons(this.sound.isMuted());
  }

  private bindHudControls(): void {
    this.rollBtn.addEventListener('click', () => {
      if (this.pauseMenuOpen) return;
      this.closeBooks();
      this.sound.unlockAndStartBgm();
      this.engine.rollDice();
    });

    this.buildBtn.addEventListener('click', () => {
      if (this.pauseMenuOpen) return;
      this.closeBooks();
      this.sound.unlockAndStartBgm();
      this.engine.openUpgradeDrawer();
    });

    this.booksBtn.addEventListener('click', () => {
      if (this.pauseMenuOpen) return;
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      if (this.booksOpen) this.closeBooks();
      else this.openBooks();
    });

    this.booksBackdrop.addEventListener('click', (e) => {
      if (e.target === this.booksBackdrop) {
        this.sound.play('click');
        this.closeBooks();
      }
    });

    // Single delegated listener on Books card (zero per-render listener churn)
    this.booksCard.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const tabBtn = target.closest<HTMLButtonElement>('[data-books-tab]');
      if (tabBtn) {
        const nextTab = tabBtn.dataset.booksTab as 'all' | 'properties' | 'bonuses';
        if (nextTab !== this.booksTab) {
          this.sound.play('click');
          this.booksTab = nextTab;
          this.renderBooksModal(true);
        }
        return;
      }

      const zoomBtn = target.closest<HTMLButtonElement>('[data-zoom-tile]');
      if (zoomBtn) {
        const tileIndex = Number(zoomBtn.dataset.zoomTile);
        if (Number.isFinite(tileIndex)) {
          this.sound.play('click');
          this.closeBooks();
          this.callbacks.onFocusTile?.(tileIndex);
        }
        return;
      }

      if (target.closest('#btn-books-close')) {
        this.sound.play('click');
        this.closeBooks();
      }
    });

    // In-game MENU button opens Pause overlay
    document.getElementById('btn-menu-pause')?.addEventListener('click', () => {
      this.sound.play('click');
      this.openPauseMenu();
    });

    document.getElementById('btn-pause-continue')?.addEventListener('click', () => {
      this.sound.play('click');
      this.closePauseMenu();
    });

    document.getElementById('btn-pause-settings')?.addEventListener('click', () => {
      this.sound.play('click');
      this.settingsSubView = true;
      this.renderPauseOverlay();
    });

    this.slowMovementsBtn?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('click');
      this.slowMovements = !this.slowMovements;
      this.updateSlowMovementsUI();
      this.callbacks.onToggleSlowMovements?.(this.slowMovements);
    });

    document.getElementById('btn-settings-back')?.addEventListener('click', () => {
      this.sound.play('click');
      this.settingsSubView = false;
      this.renderPauseOverlay();
    });

    document.getElementById('btn-settings-quit')?.addEventListener('click', () => {
      this.sound.play('click');
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = '';
      this.callbacks.onQuitToMenu?.();
      this.engine.returnToTitle();
    });

    document.getElementById('btn-rematch')?.addEventListener('click', () => {
      this.sound.unlockAndStartBgm();
      this.sound.play('buy');
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = '';
      this.engine.startNewGame({ ...this.config });
      this.callbacks.onStartNewMatch?.();
    });

    document.getElementById('btn-go-menu')?.addEventListener('click', () => {
      this.sound.play('click');
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.toastFeed.innerHTML = '';
      this.engine.returnToTitle();
    });

    window.addEventListener('keydown', (e) => {
      if (this.engine.screen === 'title' && this.roundsPopupOpen && e.code === 'Escape') {
        e.preventDefault();
        this.sound.play('click');
        this.closeRoundsPopup();
        return;
      }
      if (this.engine.screen !== 'playing') return;
      if (e.code === 'Escape') {
        e.preventDefault();
        this.sound.play('click');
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

      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.engine.wildcardReveal) {
          e.preventDefault();
          this.sound.play('click');
          this.engine.dismissWildcardReveal();
        } else if (this.engine.phase === 'await_roll' && this.engine.activePlayer.isHuman && !this.engine.modal) {
          e.preventDefault();
          this.sound.unlockAndStartBgm();
          this.engine.rollDice();
        }
      } else if (e.code === 'KeyM') {
        const muted = this.sound.toggleMute();
        this.updateMuteButtons(muted);
        this.callbacks.onToggleMute?.(muted);
      }
    });
  }

  private updateMuteButtons(muted: boolean): void {
    const icon = muted ? Y2K_ICONS.soundOff : Y2K_ICONS.soundOn;
    const label = muted ? 'Sound Off' : 'Sound On';
    const upperLabel = muted ? 'SOUND OFF' : 'SOUND ON';
    this.pauseMuteBtn.innerHTML = `${icon}<span>${label}</span>`;
    this.menuMuteBtn.innerHTML = `${icon}<span>${upperLabel}</span>`;
  }

  private pushToast(text: string, accent: string): void {
    const el = document.createElement('div');
    const usePurple = accent.toUpperCase() === '#7E50B5' || accent.toUpperCase() === '#FF5E9C';
    el.className = `y2k-toast${usePurple ? ' is-purple-accent' : ''}`;

    const marker = document.createElement('span');
    marker.className = 'toast-marker';
    marker.setAttribute('aria-hidden', 'true');

    const body = document.createElement('span');
    body.className = 'toast-text';
    body.textContent = text;

    el.append(marker, body);
    this.toastFeed.prepend(el);
    while (this.toastFeed.children.length > 3) {
      this.toastFeed.lastElementChild?.remove();
    }
    this.toastTimer = 4.2;
  }

  public update(dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0 && this.toastFeed.children.length > 1) {
        this.toastFeed.lastElementChild?.remove();
        this.toastTimer = 2.4;
      }
    }
  }

  public render(): void {
    const screen = this.engine.screen;
    this.menuScreen.classList.toggle('is-hidden', screen !== 'title');
    this.hudLayer.classList.toggle('is-hidden', screen !== 'playing');
    this.gameoverScreen.classList.toggle('is-hidden', screen !== 'gameover');

    if (screen === 'title') {
      this.renderResumeButton();
    } else {
      this.closeRoundsPopup();
    }

    if (screen !== 'playing') {
      this.pauseMenuOpen = false;
      this.settingsSubView = false;
      this.closeBooks();
      this.pauseOverlay.classList.add('is-hidden');
      this.wildcardOverlay.classList.add('is-hidden');
      this.renderedWildcardKey = null;
    }

    if (screen === 'playing') {
      this.renderHud();
      this.renderWildcardCard();
      this.renderModal();
      this.renderPauseOverlay();
      if (this.booksOpen) this.renderBooksModal(false);
    } else if (screen === 'gameover') {
      this.modalBackdrop.classList.add('is-hidden');
      this.renderGameOver();
    } else {
      this.modalBackdrop.classList.add('is-hidden');
    }
  }

  private renderWildcardCard(): void {
    const wc = this.engine.wildcardReveal;
    if (!wc) {
      this.wildcardOverlay.classList.add('is-hidden');
      this.renderedWildcardKey = null;
      return;
    }

    this.wildcardOverlay.classList.remove('is-hidden');
    const key = `${wc.id}:${wc.triggeredBy}:${wc.title}:${this.engine.round}:${this.engine.activePlayerIndex}`;
    if (this.renderedWildcardKey === key) return;
    this.renderedWildcardKey = key;

    const cardAccent = wc.id === 'neon_boom' ? '#C1FC32' : '#7E50B5';
    const isPurpleCard = cardAccent === '#7E50B5';
    const emblemColor = isPurpleCard ? '#FFFFFF' : '#121214';
    const meta = getWildcardCardMeta(wc.id);

    this.wildcardOverlay.innerHTML = `
      <div class="wc-stage">
        <div class="wc-front" style="--wc-accent:${cardAccent};">
          <div class="wc-card-stock">
            <div class="wc-card-inner">
              <div class="wc-card-header">
                <div class="wc-card-corner-badge ${isPurpleCard ? 'is-dark-bg' : ''}" style="background:${cardAccent};">${meta.suit}</div>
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
                ${wc.targetDistrictName ? `<div class="wc-art-badge-br">${wc.targetDistrictName.toUpperCase()}</div>` : ''}
                <div class="wc-emblem-box icon-xl" style="background:${cardAccent};color:${emblemColor};">
                  ${getWildcardEventIcon(wc.id)}
                </div>
              </div>

              <div class="wc-type-bar">
                <span class="wc-type-label">${meta.subtype}</span>
                <span class="wc-rarity">★★★</span>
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
          ${
            wc.isHuman
              ? `<button id="btn-wildcard-continue" class="pause-rect-btn btn-continue wc-continue-btn" type="button">
                   ${Y2K_ICONS.check}
                   <span>Apply &amp; Continue</span>
                 </button>`
              : `<button id="btn-wildcard-skip" class="wc-skip-pill" type="button">APPLYING EFFECT · TAP TO SKIP</button>`
          }
        </div>
      </div>
    `;

    const dismiss = () => {
      this.sound.play('click');
      this.engine.dismissWildcardReveal();
    };
    document.getElementById('btn-wildcard-continue')?.addEventListener('click', dismiss);
    document.getElementById('btn-wildcard-skip')?.addEventListener('click', dismiss);
    if (!wc.isHuman) {
      this.wildcardOverlay.querySelector('.wc-front')?.addEventListener('click', dismiss);
    }
  }

  private renderHud(): void {
    const active = this.engine.activePlayer;
    const isLocal = this.engine.isLocalMultiplayer;
    this.roundBadge.innerHTML = `${Y2K_ICONS.globe}<span>RND ${this.engine.round}/${this.engine.maxRounds}</span>`;

    if (this.engine.activeEvent) {
      this.eventBadge.classList.remove('is-hidden');
      this.eventBadge.innerHTML = `${Y2K_ICONS.starburst}<span>${this.engine.activeEvent.name} (${this.engine.activeEvent.turnsLeft}R)</span>`;
    } else {
      this.eventBadge.classList.add('is-hidden');
    }

    if (this.engine.botStatusBanner) {
      this.botBanner.classList.remove('is-hidden', 'is-local-turn');
      this.botBanner.style.removeProperty('--turn-accent');
      this.botBanner.innerHTML = `${Y2K_ICONS.orbitStar}<span>${this.engine.botStatusBanner}</span>`;
    } else if (isLocal && active) {
      this.botBanner.classList.remove('is-hidden');
      this.botBanner.classList.add('is-local-turn');
      this.botBanner.style.setProperty('--turn-accent', active.color);
      const darkDot = isDarkAccent(active.color);
      const statusText =
        this.engine.phase === 'await_roll'
          ? `${active.name}'S TURN · ROLL DICE`
          : this.engine.phase === 'rolling' || this.engine.phase === 'moving'
            ? `${active.name} IS MOVING...`
            : `${active.name} IS DECIDING...`;
      this.botBanner.innerHTML = `<span class="turn-dot icon-sm ${darkDot ? 'is-dark-bg' : ''}">${getAvatarIconSvg(active.avatar)}</span><span>${statusText}</span>`;
    } else {
      this.botBanner.classList.add('is-hidden');
      this.botBanner.classList.remove('is-local-turn');
    }

    this.playersStrip.innerHTML = this.engine.players
      .map((p) => {
        const isTurn = active && active.id === p.id;
        const ownedCount = this.engine.getOwnedProperties(p.id).length;
        const distCount = this.engine.getOwnedDistricts(p.id).length;
        const net = this.engine.getNetWorth(p);
        const darkDot = isDarkAccent(p.color);
        return `
          <div class="hud-player-pill ${isTurn ? 'is-active' : ''} ${p.bankrupt ? 'is-bankrupt' : ''}"
               style="--accent:${p.color};">
            <div class="hp-dot ${darkDot ? 'is-dark-bg' : ''}" style="background:${p.color};">${getAvatarIconSvg(p.avatar)}</div>
            <div class="hp-info">
              <div class="hp-name">${p.name} ${isTurn ? `<span class="turn-tag icon-sm">${Y2K_ICONS.sparkle4}TURN</span>` : ''}</div>
              <div class="hp-cash">$${p.cash.toLocaleString()} <span class="hp-sub">NW $${net.toLocaleString()}</span></div>
              <div class="hp-meta">${ownedCount} Lots${distCount > 0 ? ` · +${distCount * 5}% Dist` : ''}</div>
            </div>
          </div>
        `;
      })
      .join('');

    const human = this.engine.humanPlayer;
    const ownedCount = human ? this.engine.getOwnedProperties(human.id).length : 0;
    const perkCount = human ? human.perks.length : 0;
    const badgeTotal = ownedCount + perkCount;
    this.booksBtn.innerHTML = `${Y2K_ICONS.book}<span>BOOKS</span>${badgeTotal > 0 ? `<span class="books-count-pill">${badgeTotal}</span>` : ''}`;

    const canHumanRoll = Boolean(
      active?.isHuman &&
        this.engine.phase === 'await_roll' &&
        !this.engine.modal &&
        !this.engine.wildcardReveal,
    );
    this.rollBtn.disabled = !canHumanRoll;
    if (active?.isHuman && this.engine.phase === 'await_roll') {
      const rollLabel = isLocal ? `${active.name}: ROLL DICE` : 'ROLL DICE';
      this.rollBtn.innerHTML = `<span class="btn-circle">${Y2K_ICONS.dice}</span><span>${rollLabel}</span>`;
    } else if (this.engine.phase === 'rolling' || this.engine.phase === 'moving') {
      this.rollBtn.innerHTML = `<span class="btn-circle">${this.engine.lastDice[0] + this.engine.lastDice[1]}</span><span>MOVING...</span>`;
    } else {
      this.rollBtn.innerHTML = `<span class="btn-circle">${Y2K_ICONS.sparkle4}</span><span>${active?.name ?? 'BOT'} TURN</span>`;
    }

    const isHumanOnStart = Boolean(active?.isHuman && human && human.tileIndex === 0);
    this.buildBtn.classList.toggle('is-hidden', !isHumanOnStart);
    this.buildBtn.disabled = !isHumanOnStart || !canHumanRoll;
  }

  private renderBooksModal(force: boolean): void {
    const human = this.engine.humanPlayer;
    if (!this.booksOpen || !human || this.engine.screen !== 'playing') {
      this.booksBackdrop.classList.add('is-hidden');
      return;
    }

    const ownedProps = this.engine.getOwnedProperties(human.id);
    const ownedDistricts = this.engine.getOwnedDistricts(human.id);
    const coInvestments = Array.from(this.engine.properties.values()).filter((pr) =>
      pr.coInvestors.includes(human.id),
    );
    const evKey = this.engine.activeEvent
      ? `${this.engine.activeEvent.id}:${this.engine.activeEvent.turnsLeft}`
      : 'none';
    const propsSig = ownedProps.map((p) => `${p.tileIndex}:${p.tier}:${p.coInvestors.length}`).join(',');
    const ciSig = coInvestments.map((p) => p.tileIndex).join(',');
    const nextKey = `${human.id}|${this.booksTab}|${human.cash}|${propsSig}|${ciSig}|${human.perks.join(',')}|${evKey}`;

    if (!force && this.booksRenderKey === nextKey) return;
    this.booksRenderKey = nextKey;

    const netWorth = this.engine.getNetWorth(human);
    const distBonusRate = human.perks.includes('district_magnate') ? 7.5 : 5;
    const totalDistBonus = ownedDistricts.length * distBonusRate;
    const totalBonusesCount =
      human.perks.length + ownedDistricts.length + coInvestments.length + (this.engine.activeEvent ? 1 : 0);

    const showProps = this.booksTab === 'all' || this.booksTab === 'properties';
    const showBonuses = this.booksTab === 'all' || this.booksTab === 'bonuses';

    const bonusItemsHtml: string[] = [];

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
            <small>Full district owned · +25% rent power &amp; payday bonus every lap.</small>
          </span>
        </div>
      `);
    }

    for (const perkId of human.perks) {
      const pk = PERKS.find((x) => x.id === perkId);
      if (!pk) continue;
      const darkBg = isDarkAccent(pk.color);
      bonusItemsHtml.push(`
        <div class="y2k-book-entry ${darkBg ? 'is-purple' : 'is-white'}">
          <span class="btn-circle" style="background:${pk.color};color:${darkBg ? '#FFFFFF' : '#121214'};">${Y2K_ICONS.sparkle4}</span>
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
      const yieldPct = human.perks.includes('co_invest_boost') ? '0.8%' : '0.4%';
      bonusItemsHtml.push(`
        <button type="button" class="y2k-book-entry is-white is-zoomable" data-zoom-tile="${ci.tileIndex}">
          <span class="btn-circle" style="background:#4AE8FF;color:#121214;">${Y2K_ICONS.percent}</span>
          <span class="book-entry-body">
            <b>Co-Invest: ${def.name} <em class="inline-tag">+${yieldPct}/TURN</em></b>
            <span class="book-district-sub">${dist ? dist.name : 'Street'}</span>
            <small>Tier 3 Tower stake · Tap to view</small>
          </span>
          <span class="book-zoom-cue">${Y2K_ICONS.crosshair}</span>
        </button>
      `);
    }

    const propsHtml = ownedProps
      .map((pr) => {
        const def = BOARD_TILES[pr.tileIndex];
        const dist = def.district ? DISTRICTS[def.district] : null;
        const rent = this.engine.getEffectiveRent(pr.tileIndex);
        const darkDot = isDarkAccent(def.color);
        return `
          <button type="button" class="y2k-book-entry is-white is-zoomable" data-zoom-tile="${pr.tileIndex}">
            <span class="btn-circle" style="background:${def.color};color:${darkDot ? '#FFFFFF' : '#121214'};">T${pr.tier}</span>
            <span class="book-entry-body">
              <b>${def.name} <em class="inline-tag">${TIER_NAMES[pr.tier].toUpperCase()}</em></b>
              <span class="book-district-sub">${dist ? dist.name : 'Street'}</span>
              <small>Rent $${rent}${pr.coInvestors.length > 0 ? ` · ${pr.coInvestors.length} Co-Investor` : ''} · Tap to view</small>
            </span>
            <span class="book-zoom-cue">${Y2K_ICONS.crosshair}</span>
          </button>
        `;
      })
      .join('');

    const booksTitle = this.engine.isLocalMultiplayer
      ? `${human.name}'s Portfolio &amp; Bonuses`
      : 'My Portfolio &amp; Bonuses';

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
        <button type="button" class="y2k-tab-btn ${this.booksTab === 'all' ? 'is-active' : ''}" data-books-tab="all">ALL</button>
        <button type="button" class="y2k-tab-btn ${this.booksTab === 'properties' ? 'is-active' : ''}" data-books-tab="properties" aria-label="Properties (${ownedProps.length})" title="Properties"><span>${ownedProps.length}</span>${Y2K_ICONS.building}</button>
        <button type="button" class="y2k-tab-btn ${this.booksTab === 'bonuses' ? 'is-active' : ''}" data-books-tab="bonuses" aria-label="Bonuses (${totalBonusesCount})" title="Bonuses"><span>${totalBonusesCount}</span>${Y2K_ICONS.percent}</button>
      </div>
      <div class="books-scroll">
        ${
          showBonuses
            ? `
              <div class="books-section-label">${Y2K_ICONS.orbitStar}<span>ACTIVE BONUSES &amp; PERKS</span></div>
              ${
                bonusItemsHtml.length > 0
                  ? bonusItemsHtml.join('')
                  : `<div class="books-empty">No active perks or district bonuses yet. Visit a Perk Lab or complete a district!</div>`
              }
            `
            : ''
        }
        ${
          showProps
            ? `
              <div class="books-section-label">${Y2K_ICONS.building}<span>OWNED PROPERTIES (${ownedProps.length}) · CLICK TO ZOOM</span></div>
              ${
                ownedProps.length > 0
                  ? propsHtml
                  : `<div class="books-empty">No properties owned yet. Roll the dice and claim street lots!</div>`
              }
            `
            : ''
        }
      </div>
      <div class="modal-actions">
        <button id="btn-books-close" class="y2k-pill-btn btn-lime" type="button">
          <span class="btn-circle">${Y2K_ICONS.close}</span>
          <span><b>Close Books</b><small>Return to board</small></span>
        </button>
      </div>
    `;
  }

  private renderModal(): void {
    const modal = this.engine.modal;
    if (!modal || this.engine.wildcardReveal) {
      this.modalBackdrop.classList.add('is-hidden');
      return;
    }

    this.modalBackdrop.classList.remove('is-hidden');
    const human = this.engine.humanPlayer!;
    const isLocal = this.engine.isLocalMultiplayer;
    const turnPrefix = isLocal ? `${human.name} · ` : '';

    if (modal.type === 'buy_property' && modal.tileIndex !== undefined) {
      const def = BOARD_TILES[modal.tileIndex];
      const price = this.engine.getEffectivePrice(modal.tileIndex);
      const dist = def.district ? DISTRICTS[def.district] : null;
      const canAfford = human.cash >= price;
      const darkStamp = isDarkAccent(def.color);

      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? 'is-dark-bg' : ''}" style="background:${def.color};">${Y2K_ICONS.sparkle4}${turnPrefix}${dist ? dist.name.toUpperCase() : 'PROPERTY'}</div>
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
          <button id="m-buy" class="y2k-pill-btn btn-lime" ${canAfford ? '' : 'disabled'}>
            <span class="btn-circle">${Y2K_ICONS.plus}</span>
            <span><b>Buy &amp; Build Kiosk</b><small>Pay $${price} (${human.name} Bal: $${human.cash})</small></span>
          </button>
          <button id="m-pass" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.arrowRight}</span>
            <span><b>Pass Turn</b><small>Save cash for later</small></span>
          </button>
        </div>
      `;
      document.getElementById('m-buy')?.addEventListener('click', () => this.engine.humanBuyProperty(modal.tileIndex!));
      document.getElementById('m-pass')?.addEventListener('click', () => this.engine.humanPassOrCloseModal());
      return;
    }

    if (modal.type === 'land_owned' && modal.tileIndex !== undefined) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex)!;
      const cost = this.engine.getEffectiveUpgradeCost(modal.tileIndex, human);
      const nextTierName = TIER_NAMES[Math.min(3, prop.tier + 1)];
      const canAfford = human.cash >= cost;

      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.diamond}${isLocal ? `${human.name}'S TURF` : 'YOUR TURF'} · TIER ${prop.tier}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${def.name}</h2>
        <p class="modal-sub">Renovate to <b>${nextTierName}</b>${prop.tier === 2 ? ' — unlocks Co-Investment &amp; huge rent!' : ' for higher rent!'}</p>
        <div class="modal-stats">
          <div class="stat-box"><span>CURRENT</span><strong>${TIER_NAMES[prop.tier]}</strong></div>
          <div class="stat-box"><span>NEXT TIER</span><strong>${nextTierName}</strong></div>
          <div class="stat-box"><span>COST</span><strong>$${cost}</strong></div>
        </div>
        <div class="modal-actions">
          <button id="m-upg" class="y2k-pill-btn btn-purple" ${canAfford ? '' : 'disabled'}>
            <span class="btn-circle">${Y2K_ICONS.build}</span>
            <span><b>Renovate to ${nextTierName}</b><small>Pay $${cost}</small></span>
          </button>
          <button id="m-skip" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Keep Current</b><small>End turn</small></span>
          </button>
        </div>
      `;
      document.getElementById('m-upg')?.addEventListener('click', () => this.engine.humanUpgradeProperty(modal.tileIndex!, true));
      document.getElementById('m-skip')?.addEventListener('click', () => this.engine.humanPassOrCloseModal());
      return;
    }

    if (modal.type === 'opponent_property' && modal.tileIndex !== undefined) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex)!;
      const owner = this.engine.players.find((o) => o.id === prop.ownerId);
      const rent = modal.rentDue ?? 0;
      const buyoutCost = modal.buyoutCost ?? 0;
      const coInvestCost = modal.coInvestCost ?? 0;
      const canBuyout = human.cash >= buyoutCost;
      const canCoInvest = Boolean(modal.canCoInvest && human.cash >= coInvestCost);
      const ownerColor = owner?.color ?? '#FF5E9C';
      const darkStamp = isDarkAccent(ownerColor);
      const ownerIsHuman = Boolean(owner?.isHuman);

      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? 'is-dark-bg' : ''}" style="background:${ownerColor};">${Y2K_ICONS.crosshair}OWNED BY ${owner?.name ?? 'RIVAL'}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${def.name}</h2>
        <p class="modal-sub">${TIER_NAMES[prop.tier]} · ${
          ownerIsHuman
            ? `${human.name} can pay rent, offer a Buyout to ${owner?.name}, or Co-Invest.`
            : 'Pay rent, attempt a Hostile Buyout (bot secretly decides!), or Co-Invest.'
        }</p>
        <div class="modal-actions">
          <button id="m-rent" class="y2k-pill-btn btn-white">
            <span class="btn-circle">${Y2K_ICONS.coin}</span>
            <span><b>Pay Toll $${rent}</b><small>${rent === 0 ? 'Blockade Riot waived toll!' : `Pay ${owner?.name}`}</small></span>
          </button>
          <button id="m-buyout" class="y2k-pill-btn btn-purple" ${canBuyout ? '' : 'disabled'}>
            <span class="btn-circle">${Y2K_ICONS.bolt}</span>
            <span><b>${ownerIsHuman ? 'Offer Buyout' : 'Hostile Buyout'} ($${buyoutCost})</b><small>${
              ownerIsHuman ? `Ask ${owner?.name} to sell or defend` : `${owner?.name} secretly accepts or defends`
            }</small></span>
          </button>
          ${
            modal.canCoInvest
              ? `<button id="m-coinvest" class="y2k-pill-btn btn-lime" ${canCoInvest ? '' : 'disabled'}>
                  <span class="btn-circle">${Y2K_ICONS.percent}</span>
                  <span><b>Co-Invest ($${coInvestCost})</b><small>Earn +0.4% yield every turn + 20% rent share</small></span>
                </button>`
              : ''
          }
        </div>
      `;
      document.getElementById('m-rent')?.addEventListener('click', () => this.engine.humanPayRent(modal.tileIndex!));
      document.getElementById('m-buyout')?.addEventListener('click', () => this.engine.humanAttemptBuyout(modal.tileIndex!));
      document.getElementById('m-coinvest')?.addEventListener('click', () => this.engine.humanCoInvest(modal.tileIndex!));
      return;
    }

    if (modal.type === 'buyout_offer' && modal.tileIndex !== undefined) {
      const def = BOARD_TILES[modal.tileIndex];
      const prop = this.engine.properties.get(modal.tileIndex)!;
      const owner = this.engine.players.find((o) => o.id === prop.ownerId);
      const buyer = this.engine.players.find((o) => o.id === modal.offerFromPlayerId) ?? human;
      const buyoutCost = modal.buyoutCost ?? 0;
      const rent = modal.rentDue ?? 0;
      const ownerColor = owner?.color ?? '#C1FC32';
      const darkStamp = isDarkAccent(ownerColor);

      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? 'is-dark-bg' : ''}" style="background:${ownerColor};">${Y2K_ICONS.bolt}${owner?.name ?? 'OWNER'}'S DECISION</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">Buyout Offer: ${def.name}</h2>
        <p class="modal-sub"><b>${buyer.name}</b> offers <b>$${buyoutCost}</b> to buy ${def.name} from <b>${owner?.name ?? 'Owner'}</b>!</p>
        <div class="modal-actions">
          <button id="m-buyout-accept" class="y2k-pill-btn btn-lime">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Accept &amp; Sell (+$${buyoutCost})</b><small>Transfer ${def.name} to ${buyer.name}</small></span>
          </button>
          <button id="m-buyout-reject" class="y2k-pill-btn btn-purple">
            <span class="btn-circle">${Y2K_ICONS.close}</span>
            <span><b>Defend Property</b><small>Reject buyout · ${buyer.name} pays $${rent} rent</small></span>
          </button>
        </div>
      `;
      document.getElementById('m-buyout-accept')?.addEventListener('click', () => this.engine.humanRespondBuyout(true));
      document.getElementById('m-buyout-reject')?.addEventListener('click', () => this.engine.humanRespondBuyout(false));
      return;
    }

    if (modal.type === 'perk_pick' && modal.perkChoices) {
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm is-dark-bg" style="background:#7E50B5;">${Y2K_ICONS.orbitStar}${turnPrefix}PERK LAB · PICK 1</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${isLocal ? `Upgrade ${human.name}` : 'Upgrade Your Tycoon'}</h2>
        <p class="modal-sub">Choose a permanent roguelike perk for this match!</p>
        <div class="modal-actions">
          ${modal.perkChoices
            .map(
              (pk, i) => `
            <button class="y2k-pill-btn ${i === 0 ? 'btn-lime' : i === 1 ? 'btn-purple' : 'btn-white'}" data-pick-perk="${pk.id}">
              <span class="btn-circle">${Y2K_ICONS.sparkle4}</span>
              <span><b>${pk.name} <em class="inline-tag">${pk.badge}</em></b><small>${pk.description}</small></span>
            </button>
          `,
            )
            .join('')}
        </div>
      `;
      this.modalCard.querySelectorAll<HTMLButtonElement>('[data-pick-perk]').forEach((b) => {
        b.addEventListener('click', () => this.engine.humanPickPerk(b.dataset.pickPerk as any));
      });
      return;
    }

    if (modal.type === 'event_alert') {
      const accent = modal.eventAccent ?? '#FF5E9C';
      const darkStamp = isDarkAccent(accent);
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm ${darkStamp ? 'is-dark-bg' : ''}" style="background:${accent};">${Y2K_ICONS.starburst}${modal.eventTag ?? 'WILDCARD'}</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">${modal.eventTitle ?? 'Wildcard Event'}</h2>
        <p class="modal-sub">${modal.eventBody ?? ''}</p>
        <div class="modal-actions">
          <button id="m-ok" class="y2k-pill-btn btn-lime">
            <span class="btn-circle">${Y2K_ICONS.check}</span>
            <span><b>Got It!</b><small>Continue match</small></span>
          </button>
        </div>
      `;
      document.getElementById('m-ok')?.addEventListener('click', () => this.engine.humanPassOrCloseModal());
      return;
    }

    if (modal.type === 'upgrade_drawer') {
      const allOwned = this.engine.getOwnedProperties(human.id);
      const owned = allOwned.filter((p) => p.tier < 3);
      const emptyMsg =
        allOwned.length === 0
          ? `${isLocal ? `${human.name} doesn't` : "You don't"} own any properties yet. Claim street lots first!`
          : `All ${isLocal ? `${human.name}'s` : 'your'} properties are maxed out!`;
      this.modalCard.innerHTML = `
        <div class="modal-header-row">
          <div class="modal-stamp icon-sm" style="background:#C1FC32;">${Y2K_ICONS.build}${turnPrefix}RENOVATION STUDIO</div>
          <span class="modal-barcode">${Y2K_ICONS.barcode}</span>
        </div>
        <h2 class="modal-title">Upgrade Buildings</h2>
        <p class="modal-sub">Balance: <b>$${human.cash}</b> · Max out Towers to unlock Co-Investments!</p>
        <div class="modal-actions upgrade-scroll">
          ${
            owned.length === 0
              ? `<p class="modal-sub">${emptyMsg}</p>`
              : owned
                  .map((pr) => {
                    const def = BOARD_TILES[pr.tileIndex];
                    const cost = this.engine.getEffectiveUpgradeCost(pr.tileIndex, human);
                    const nextName = TIER_NAMES[pr.tier + 1];
                    const afford = human.cash >= cost;
                    const darkTier = isDarkAccent(def.color);
                    return `
                    <button class="y2k-pill-btn btn-white" data-upg-tile="${pr.tileIndex}" ${afford ? '' : 'disabled'}>
                      <span class="btn-circle" style="background:${def.color};color:${darkTier ? '#FFFFFF' : '#121214'};">T${pr.tier}</span>
                      <span><b>${def.name} → ${nextName}</b><small>Cost: $${cost}</small></span>
                    </button>
                  `;
                  })
                  .join('')
          }
          <button id="m-close-upg" class="y2k-pill-btn btn-purple">
            <span class="btn-circle">${Y2K_ICONS.close}</span>
            <span><b>Back to Board</b><small>Ready to roll</small></span>
          </button>
        </div>
      `;
      this.modalCard.querySelectorAll<HTMLButtonElement>('[data-upg-tile]').forEach((b) => {
        b.addEventListener('click', () => {
          this.engine.humanUpgradeProperty(Number(b.dataset.upgTile), false);
        });
      });
      document.getElementById('m-close-upg')?.addEventListener('click', () => this.engine.humanPassOrCloseModal());
    }
  }

  private renderGameOver(): void {
    const winner = this.engine.winner;
    const isLocal = this.engine.isLocalMultiplayer;
    const isHumanWin = Boolean(winner?.isHuman);
    const titleEl = document.getElementById('go-title');
    const subEl = document.getElementById('go-sub');
    const boardEl = document.getElementById('go-standings');

    if (titleEl) {
      titleEl.innerHTML = isLocal
        ? `${winner?.name ?? 'P1'} <span class="script-accent">crowned!</span>`
        : isHumanWin
          ? `STREET <span class="script-accent">crowned!</span>`
          : `MATCH <span class="script-accent">over!</span>`;
    }
    if (subEl) {
      subEl.textContent = isLocal
        ? `${winner?.name ?? 'Player 1'} dominated the Local Multiplayer match!`
        : isHumanWin
          ? 'You dominated Kiraku Board Game and outbuilt every rival!'
          : `${winner?.name ?? 'A rival bot'} claimed the Kiraku Board Game crown.`;
    }
    if (boardEl) {
      const ranked = [...this.engine.players].sort((a, b) => {
        if (a.bankrupt !== b.bankrupt) return a.bankrupt ? 1 : -1;
        return this.engine.getNetWorth(b) - this.engine.getNetWorth(a);
      });
      boardEl.innerHTML = ranked
        .map(
          (p, i) => `
        <div class="go-row ${i === 0 ? 'is-winner' : ''}">
          <span class="go-rank">#${i + 1}</span>
          <span class="go-name" style="color:${p.color};">${getAvatarIconSvg(p.avatar)} ${p.name}</span>
          <span class="go-nw">${p.bankrupt ? 'BANKRUPT' : `$${this.engine.getNetWorth(p).toLocaleString()}`}</span>
        </div>
      `,
        )
        .join('');
    }
  }
}
