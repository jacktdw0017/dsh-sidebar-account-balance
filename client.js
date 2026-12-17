window.__ModuleLoader__.load({
  id: 'dsh-sidebar-account-balance',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const REFRESH_INTERVAL_MS = 30000;
    const AUTO_REFRESH_SECONDS = REFRESH_INTERVAL_MS / 1000;

    const en = {
      label: 'Balance',
      loading: 'Loading…',
      signedOut: 'Not signed in',
      error: 'Unavailable',
      empty: 'No balance',
      refreshHint: 'Click to refresh',
      signInHint: 'Click to sign in to your DeepSeek account',
      staleHint: 'Last update failed; showing the previous balance',
      staleBadge: 'Stale',
      refreshing: 'Refreshing…',
      recharge: 'Recharge',
      bonus: 'Bonus',
      autoRefresh: 'Auto-refreshes every {seconds}s',
    };
    const zh = {
      label: '余额',
      loading: '加载中…',
      signedOut: '未登录',
      error: '获取失败',
      empty: '暂无余额',
      refreshHint: '点击刷新',
      signInHint: '点击登录 DeepSeek 账号',
      staleHint: '更新失败，显示上次余额',
      staleBadge: '未更新',
      refreshing: '正在刷新…',
      recharge: '充值',
      bonus: '赠金',
      autoRefresh: '每 {seconds} 秒自动刷新',
    };

    const CSS = `
      /* The host footer action row lays its entries side by side. Stack this
         slot's own anchor so footer actions remain usable together and stay
         above the account menu when the bundled Cordis action is present. */
      [data-slot="sidebar.footer.action"] {
        display: flex !important;
        flex-direction: column;
        flex: 1 1 auto;
        min-width: 0;
      }
      .dsh-balance-root {
        display: flex;
        flex: none;
        min-width: 0;
        margin-inline: 2px;
        box-sizing: border-box;
      }
      .dsh-balance-root[data-wide="false"] {
        margin-inline: 0;
      }
      .dsh-balance-button {
        user-select: none;
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1 1 auto;
        min-width: 0;
        height: 42px;
        margin: 0;
        padding: 0 calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
        border: 0;
        border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
        border-radius: var(--dsw-radius-md, 10px);
        background: transparent;
        background-clip: padding-box;
        box-sizing: border-box;
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
        font-size: 14px;
        line-height: 22px;
        text-align: left;
        cursor: pointer;
      }
      .dsh-balance-root[data-wide="false"] .dsh-balance-button {
        flex: none;
        justify-content: center;
        gap: 0;
        width: 36px;
        height: 36px;
        padding: 0;
        border-inline: 0;
      }
      @media (hover: hover) {
        .dsh-balance-button:hover {
          background-color: var(--dsw-alias-interactive-bg-hover, var(--dsw-alias-bg-layer-2));
        }
      }
      .dsh-balance-button:focus-visible {
        outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)));
        outline-offset: -2px;
      }
      .dsh-balance-button[aria-disabled="true"] {
        cursor: default;
      }
      .dsh-balance-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 24px;
        height: 24px;
        color: var(--dsw-alias-label-secondary);
      }
      .dsh-balance-button[data-phase="ready"] .dsh-balance-icon {
        color: var(--dsw-alias-brand-primary);
      }
      .dsh-balance-button[data-phase="error"] .dsh-balance-icon {
        color: var(--dsw-alias-state-error-primary);
      }
      .dsh-balance-label {
        flex: none;
        color: var(--dsw-alias-label-secondary);
        white-space: nowrap;
      }
      .dsh-balance-amount {
        min-width: 0;
        margin-left: auto;
        overflow: hidden;
        color: var(--dsw-alias-label-primary);
        font-variant-numeric: tabular-nums;
        font-weight: 500;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dsh-balance-button[data-phase="loading"] .dsh-balance-amount,
      .dsh-balance-button[data-phase="signed-out"] .dsh-balance-amount {
        color: var(--dsw-alias-label-secondary);
        font-weight: 400;
      }
      .dsh-balance-button[data-phase="error"] .dsh-balance-amount {
        color: var(--dsw-alias-state-error-primary);
      }
      .dsh-balance-stale {
        flex: none;
        color: var(--dsw-alias-state-error-primary);
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
      }
      .dsh-balance-refresh {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: none;
        width: 12px;
        height: 12px;
        color: var(--dsw-alias-label-secondary);
        opacity: 0.5;
      }
      .dsh-balance-tooltip {
        position: fixed;
        z-index: 1100;
        width: max-content;
        max-width: min(280px, calc(100vw - 24px));
        padding: 6px 9px;
        border-radius: var(--dsw-radius-sm, 8px);
        background-color: var(--dsw-alias-tooltip-bg, var(--dsw-alias-bg-overlay));
        color: var(--dsw-alias-tooltip-label, var(--dsw-alias-label-primary));
        font-size: 13px;
        line-height: 20px;
        white-space: pre-line;
        overflow-wrap: break-word;
        transform: translateY(-50%);
        pointer-events: none;
        animation: dsh-balance-tooltip-in 150ms ease-out;
      }
      @keyframes dsh-balance-tooltip-in {
        from { opacity: 0; }
      }
      @media (hover: hover) {
        .dsh-balance-button:hover .dsh-balance-refresh {
          opacity: 0.75;
        }
      }
      .dsh-balance-root[data-wide="false"] .dsh-balance-label,
      .dsh-balance-root[data-wide="false"] .dsh-balance-amount,
      .dsh-balance-root[data-wide="false"] .dsh-balance-stale,
      .dsh-balance-root[data-wide="false"] .dsh-balance-refresh {
        display: none;
      }
      .dsh-balance-button[aria-busy="true"] .dsh-balance-refresh {
        opacity: 0.85;
        animation: dsh-balance-spin 900ms linear infinite;
      }
      .dsh-balance-button[aria-busy="true"] .dsh-balance-icon {
        animation: dsh-balance-pulse 1200ms ease-in-out infinite;
      }
      @keyframes dsh-balance-spin {
        to { transform: rotate(360deg); }
      }
      @keyframes dsh-balance-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.45; }
      }
      @media (prefers-reduced-motion: reduce) {
        .dsh-balance-button[aria-busy="true"] .dsh-balance-refresh,
        .dsh-balance-button[aria-busy="true"] .dsh-balance-icon,
        .dsh-balance-tooltip {
          animation: none;
        }
      }
    `;

    // The Host accepts the decimal grammar of big.js: an omitted integer or
    // fraction part and a decimal exponent are valid. Mirror it so every
    // Host-accepted balance is summed exactly, and never turn a parse failure
    // into a zero balance.
    const MAX_DECIMAL_DIGITS = 1000;

    function parseAmount(value) {
      if (typeof value !== 'string') return undefined;
      const text = value.trim();
      if (text.length === 0 || text.length > MAX_DECIMAL_DIGITS * 2 + 16) return undefined;
      const match = /^(-?)(?:(\d+)(?:\.(\d*))?|\.(\d+))(?:[eE]([+-]?\d+))?$/.exec(text);
      if (match === null) return undefined;
      const negative = match[1] === '-';
      const integerPart = match[2] ?? '';
      const fractionPart = match[3] ?? match[4] ?? '';
      const exponent = Number(match[5] ?? '0');
      if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > MAX_DECIMAL_DIGITS) return undefined;
      let digits = (integerPart + fractionPart).replace(/^0+/, '');
      if (digits === '') return { negative: false, digits: '0', scale: 0, zero: true };
      if (digits.length > MAX_DECIMAL_DIGITS) return undefined;
      let scale = fractionPart.length - exponent;
      if (scale < 0) {
        if (digits.length - scale > MAX_DECIMAL_DIGITS) return undefined;
        digits += '0'.repeat(-scale);
        scale = 0;
      }
      while (scale > 0 && digits.endsWith('0')) {
        digits = digits.slice(0, -1);
        scale -= 1;
      }
      if (scale > MAX_DECIMAL_DIGITS) return undefined;
      return { negative, digits, scale, zero: false };
    }

    function sumAmounts(values) {
      const parsed = [];
      for (const value of values) {
        const item = parseAmount(value);
        if (item === undefined) return undefined;
        parsed.push(item);
      }
      if (parsed.length === 0) return '0';
      let scale = 0;
      for (const item of parsed) scale = Math.max(scale, item.scale);
      let total = 0n;
      for (const item of parsed) {
        const units = BigInt(item.digits + '0'.repeat(scale - item.scale));
        total += item.negative ? -units : units;
      }
      if (total === 0n) return '0';
      const negative = total < 0n;
      let digits = (negative ? -total : total).toString();
      while (scale > 0 && digits.endsWith('0')) {
        digits = digits.slice(0, -1);
        scale -= 1;
      }
      if (scale > 0) {
        digits = digits.padStart(scale + 1, '0');
        digits = digits.slice(0, -scale) + '.' + digits.slice(-scale);
      }
      return (negative ? '-' : '') + digits;
    }

    function isZeroAmount(value) {
      const parsed = parseAmount(value);
      return parsed !== undefined && parsed.zero;
    }

    function groupDigits(value) {
      return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function currencySymbol(currency) {
      if (currency === 'CNY') return '¥';
      if (currency === 'USD') return '$';
      return currency + ' ';
    }

    function formatCurrency(value, currency) {
      const symbol = currencySymbol(currency);
      const parsed = parseAmount(value);
      if (parsed === undefined) return symbol + '—';
      if (parsed.zero) return symbol + '0.00';
      let integerText;
      let fraction;
      if (parsed.scale === 0) {
        integerText = parsed.digits;
        fraction = '';
      } else if (parsed.digits.length > parsed.scale) {
        integerText = parsed.digits.slice(0, -parsed.scale);
        fraction = parsed.digits.slice(-parsed.scale);
      } else {
        integerText = '0';
        fraction = parsed.digits.padStart(parsed.scale, '0');
      }
      const integer = BigInt(integerText);
      const base = integer * 100n + BigInt((fraction + '00').slice(0, 2));
      if (!parsed.negative) {
        if (base === 0n) return '<' + symbol + '0.01';
        return symbol + groupDigits(base / 100n) + '.' + (base % 100n).toString().padStart(2, '0');
      }
      let rounded = base;
      if (fraction.length > 2 && fraction.charCodeAt(2) >= 53) rounded += 1n;
      if (rounded === 0n) return '-' + symbol + '0.01';
      return '-' + symbol + groupDigits(rounded / 100n) + '.' + (rounded % 100n).toString().padStart(2, '0');
    }

    function totalsOf(wallets, bonusWallets) {
      const currencies = new Map();
      const collect = (list, field) => {
        if (!Array.isArray(list)) return;
        for (const wallet of list) {
          if (wallet === null || typeof wallet !== 'object' || typeof wallet.currency !== 'string') continue;
          let entry = currencies.get(wallet.currency);
          if (entry === undefined) {
            entry = { currency: wallet.currency, main: [], bonus: [] };
            currencies.set(wallet.currency, entry);
          }
          entry[field].push(wallet.balance);
        }
      };
      collect(wallets, 'main');
      collect(bonusWallets, 'bonus');
      const order = ['CNY', 'USD'];
      return Array.from(currencies.values())
        .sort((left, right) => {
          const leftRank = order.indexOf(left.currency);
          const rightRank = order.indexOf(right.currency);
          if (leftRank !== rightRank) return (leftRank < 0 ? order.length : leftRank) - (rightRank < 0 ? order.length : rightRank);
          return left.currency.localeCompare(right.currency);
        })
        .map(entry => {
          const main = sumAmounts(entry.main);
          const bonus = sumAmounts(entry.bonus);
          return {
            currency: entry.currency,
            main: main ?? '0',
            bonus: bonus ?? '0',
            invalid: main === undefined || bonus === undefined,
          };
        });
    }

    function WalletIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 16, height: 16, fill: 'none', 'aria-hidden': true, focusable: 'false',
      },
      h('path', {
        d: 'M2.25 5.1c0-.9.73-1.6 1.63-1.6h8.24c.9 0 1.63.7 1.63 1.6v.65',
        stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round',
      }),
      h('rect', {
        x: 2.25, y: 4.9, width: 11.5, height: 8.35, rx: 2.1,
        stroke: 'currentColor', strokeWidth: 1.3,
      }),
      h('path', {
        d: 'M9.8 8.1h3.95v2.15H9.8a1.075 1.075 0 0 1 0-2.15Z',
        fill: 'currentColor',
      }));
    }

    function RefreshIcon() {
      return h('svg', {
        viewBox: '0 0 12 12', width: 12, height: 12, fill: 'none', 'aria-hidden': true, focusable: 'false',
      },
      h('path', {
        d: 'M9.9 6a3.9 3.9 0 1 1-1.14-2.76M9.9 2.25V4.5H7.65',
        stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    function AccountBalance({ wide, t, useBalance, refresh, openSignIn, useDocumentPortal }) {
      const state = useBalance(snapshot => snapshot);
      const buttonRef = React.useRef(null);
      const triggers = React.useRef({ hover: false, focus: false });
      const [tooltip, setTooltip] = React.useState(null);
      const Portal = useDocumentPortal();

      React.useEffect(() => {
        if (wide) {
          triggers.current = { hover: false, focus: false };
          setTooltip(null);
        }
      }, [wide]);
      React.useEffect(() => {
        if (tooltip === null) return undefined;
        const hide = () => setTooltip(null);
        window.addEventListener('resize', hide);
        window.addEventListener('blur', hide);
        return () => {
          window.removeEventListener('resize', hide);
          window.removeEventListener('blur', hide);
        };
      }, [tooltip]);

      const totals = totalsOf(state.wallets, state.bonusWallets);
      const totalsValid = totals.every(entry => !entry.invalid);
      const displayPhase = state.phase === 'ready' && !totalsValid ? 'error' : state.phase;
      const totalText = displayPhase === 'ready'
        ? totals.map(entry => formatCurrency(sumAmounts([entry.main, entry.bonus]), entry.currency)).join(' · ')
        : '';

      let amountText;
      if (displayPhase === 'signed-out') amountText = t('signedOut');
      else if (displayPhase === 'loading') amountText = t('loading');
      else if (displayPhase === 'error') amountText = t('error');
      else amountText = totalText === '' ? t('empty') : totalText;

      const canSignIn = displayPhase === 'signed-out' && typeof openSignIn === 'function';
      const canActivate = state.signedIn || canSignIn;
      let description = t('label') + ': ' + amountText;
      if (displayPhase === 'signed-out') {
        if (canSignIn) description += ' · ' + t('signInHint');
      } else if (displayPhase === 'ready') {
        if (totals.length > 0) {
          const breakdown = totals.map(entry => {
            const mainText = formatCurrency(entry.main, entry.currency);
            if (isZeroAmount(entry.bonus)) return t('recharge') + ' ' + mainText;
            return t('recharge') + ' ' + mainText + ' + ' + t('bonus') + ' ' + formatCurrency(entry.bonus, entry.currency);
          }).join(' · ');
          description += ' · ' + breakdown;
        }
        if (state.stale) description += ' · ' + t('staleHint');
        description += ' · ' + (state.refreshing ? t('refreshing') : t('refreshHint'));
        description += ' · ' + t('autoRefresh', { seconds: AUTO_REFRESH_SECONDS });
      } else if (state.refreshing) {
        description += ' · ' + t('refreshing');
      } else if (displayPhase === 'error' && state.signedIn) {
        description += ' · ' + t('refreshHint');
      }

      const activate = () => {
        if (canSignIn) {
          openSignIn();
          return;
        }
        if (state.signedIn) void refresh();
      };

      const showTooltip = () => {
        if (wide) return;
        const button = buttonRef.current;
        if (button === null) return;
        const rect = button.getBoundingClientRect();
        setTooltip({
          left: rect.right + 8,
          top: rect.top + rect.height / 2,
          maxWidth: Math.max(120, Math.min(280, window.innerWidth - rect.right - 20)),
        });
      };
      const onPointerEnter = (event) => {
        if (wide || event.pointerType === 'touch') return;
        triggers.current.hover = true;
        showTooltip();
      };
      const onPointerLeave = () => {
        triggers.current.hover = false;
        if (!triggers.current.focus) setTooltip(null);
      };
      const onFocus = (event) => {
        if (wide) return;
        let focusVisible = false;
        try {
          focusVisible = event.currentTarget.matches(':focus-visible');
        } catch (_error) {
          focusVisible = false;
        }
        if (!focusVisible) return;
        triggers.current.focus = true;
        showTooltip();
      };
      const onBlur = () => {
        triggers.current.focus = false;
        if (!triggers.current.hover) setTooltip(null);
      };

      const tooltipNode = !wide && tooltip !== null
        ? h(Portal, null, h('div', {
          className: 'dsh-balance-tooltip',
          'aria-hidden': 'true',
          style: {
            left: tooltip.left + 'px',
            top: tooltip.top + 'px',
            maxWidth: tooltip.maxWidth + 'px',
          },
        }, description))
        : null;

      return h(React.Fragment, null,
        h('style', null, CSS),
        h('div', { className: 'dsh-balance-root', 'data-wide': wide ? 'true' : 'false' },
          h('button', {
            ref: buttonRef,
            type: 'button',
            className: 'dsh-balance-button',
            'data-phase': displayPhase,
            'aria-label': description,
            'aria-busy': state.refreshing ? 'true' : undefined,
            'aria-disabled': canActivate ? undefined : 'true',
            title: wide ? description : undefined,
            onClick: activate,
            onPointerEnter,
            onPointerLeave,
            onFocus,
            onBlur,
          },
          h('span', { className: 'dsh-balance-icon', 'aria-hidden': 'true' }, h(WalletIcon)),
          wide && h('span', { className: 'dsh-balance-label' }, t('label')),
          wide && h('span', { className: 'dsh-balance-amount' }, amountText),
          wide && state.stale && h('span', { className: 'dsh-balance-stale' }, t('staleBadge')),
          wide && h('span', { className: 'dsh-balance-refresh', 'aria-hidden': 'true' }, h(RefreshIcon)))),
        tooltipNode);
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.account', 'accountUi', 'remoteAccess'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register('account.balance', { en, zh }),
          'account-balance: dictionaries',
        );

        ctx.remoteAccess.whenAccess('account/watch', () => {
          let signedIn = false;
          let generation = 0;
          let timer;
          let inFlight;
          let state = {
            phase: 'loading',
            signedIn: false,
            wallets: [],
            bonusWallets: [],
            refreshing: false,
            stale: false,
          };
          const listeners = new Set();

          function publish(patch) {
            state = { ...state, ...patch };
            for (const listener of Array.from(listeners)) listener();
          }

          function stopTimer() {
            if (timer === undefined) return;
            window.clearInterval(timer);
            timer = undefined;
          }

          function startTimer() {
            if (timer !== undefined) return;
            timer = window.setInterval(() => {
              if (!document.hidden) void refreshBalance();
            }, REFRESH_INTERVAL_MS);
          }

          function publishFailure() {
            if (state.phase === 'ready') publish({ refreshing: false, stale: true });
            else publish({ phase: 'error', refreshing: false, stale: false });
          }

          function refreshBalance() {
            if (!signedIn) return Promise.resolve();
            if (inFlight !== undefined) return inFlight;
            const requestGeneration = generation;
            if (state.phase === 'error') {
              publish({ phase: 'loading', refreshing: true, stale: false });
            } else if (state.phase === 'loading') {
              publish({ refreshing: true, stale: false });
            } else {
              publish({ refreshing: true });
            }
            const fail = () => {
              if (requestGeneration === generation) publishFailure();
            };
            const pending = (async () => {
              try {
                const result = await ctx.remote.account.getBalance(
                  ctx.accountUi.clientMetadata(ctx.locale.getSnapshot().active),
                );
                if (requestGeneration !== generation) return;
                if (!result.ok) throw new Error('account balance request failed');
                const value = result.value;
                if (value?.status === 'ready') {
                  publish({
                    phase: 'ready',
                    wallets: Array.isArray(value.value) ? value.value : [],
                    bonusWallets: Array.isArray(value.bonusWallets) ? value.bonusWallets : [],
                    refreshing: false,
                    stale: false,
                  });
                  return;
                }
                fail();
              } catch (_error) {
                fail();
              }
            })();
            inFlight = pending;
            const clearInFlight = () => {
              if (inFlight === pending) inFlight = undefined;
            };
            void pending.then(clearInFlight, clearInFlight);
            return pending;
          }

          function syncAccount(snapshot, reset) {
            const view = snapshot?.view;
            const signedInNow = view?.status === 'credential-stored';
            if (!signedInNow) {
              const wasSignedIn = signedIn;
              signedIn = false;
              generation += 1;
              inFlight = undefined;
              stopTimer();
              const nextPhase = view === undefined
                ? (snapshot?.failed ? 'error' : 'loading')
                : 'signed-out';
              if (wasSignedIn || reset || state.phase !== nextPhase) {
                publish({
                  phase: nextPhase,
                  signedIn: false,
                  wallets: [],
                  bonusWallets: [],
                  refreshing: false,
                  stale: false,
                });
              }
              return;
            }
            const wasSignedIn = signedIn;
            signedIn = true;
            startTimer();
            if (!wasSignedIn || reset) {
              generation += 1;
              inFlight = undefined;
              publish({
                phase: 'loading',
                signedIn: true,
                wallets: [],
                bonusWallets: [],
                refreshing: false,
                stale: false,
              });
              void refreshBalance();
            }
          }

          const source = {
            getSnapshot: () => state,
            subscribe: (listener) => {
              listeners.add(listener);
              return () => { listeners.delete(listener); };
            },
          };
          const injected = {
            hooks: { balance: source },
            refresh: () => refreshBalance(),
            openSignIn: () => {
              const signIn = ctx.get('accountSignIn');
              if (signIn !== undefined && typeof signIn.open === 'function') signIn.open();
            },
          };

          const cleanups = [];
          const onChange = (snapshot, reset) => { syncAccount(snapshot, reset); };
          const offChange = ctx.on('account-ui/change', onChange);
          const offRefresh = ctx.on('account-ui/refresh', () => { void refreshBalance(); });
          if (typeof offChange === 'function') cleanups.push(offChange);
          if (typeof offRefresh === 'function') cleanups.push(offRefresh);

          const onFocus = () => { void refreshBalance(); };
          const onVisibility = () => { if (!document.hidden) void refreshBalance(); };
          window.addEventListener('focus', onFocus);
          document.addEventListener('visibilitychange', onVisibility);
          cleanups.push(() => { window.removeEventListener('focus', onFocus); });
          cleanups.push(() => { document.removeEventListener('visibilitychange', onVisibility); });

          cleanups.push(ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
            name: 'sidebar.footer.action',
            id: 'account-balance',
            order: 100,
            locale: 'account.balance',
            inject: () => injected,
          }, AccountBalance)));

          syncAccount(ctx.accountUi.getSnapshot(), true);

          return () => {
            generation += 1;
            signedIn = false;
            inFlight = undefined;
            stopTimer();
            for (let index = cleanups.length - 1; index >= 0; index -= 1) {
              try { cleanups[index](); } catch (_error) { /* Already disposed with the parent effect. */ }
            }
            listeners.clear();
          };
        });
      },
    };
  },
});
