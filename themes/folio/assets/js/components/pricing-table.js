/* ghostcn pricing billing toggle: progressive enhancement, zero-JS fallback, repeat-safe. */
(() => {
  function init() {
    document.querySelectorAll('[data-ghcn-pricing]').forEach(section => {
      if (section.dataset.ghcnPricingReady) return;
      const toggle = section.querySelector('[data-ghcn-billing-toggle]');
      if (!toggle) return;
      const dualCards = [...section.querySelectorAll('.gh-pricing-card--paid[data-monthly-cents][data-yearly-cents]')];
      if (!dualCards.length) return;
      section.dataset.ghcnPricingReady = 'true';

      let bestSavings = 0;
      for (const card of dualCards) {
        const monthly = Number(card.dataset.monthlyCents);
        const yearly = Number(card.dataset.yearlyCents);
        if (monthly > 0 && yearly > 0 && yearly < monthly * 12) {
          bestSavings = Math.max(bestSavings, Math.round((1 - yearly / (monthly * 12)) * 100));
        }
      }
      const savingsBadge = toggle.querySelector('[data-billing-savings]');
      if (savingsBadge && bestSavings >= 5) {
        savingsBadge.textContent = 'Save ' + bestSavings + '%';
        savingsBadge.hidden = false;
      }

      const buttons = [...toggle.querySelectorAll('[data-billing-choice]')];
      const setIntervalMode = (mode) => {
        section.dataset.billing = mode;
        buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.billingChoice === mode)));
      };
      buttons.forEach(btn => btn.addEventListener('click', () => setIntervalMode(btn.dataset.billingChoice)));
      toggle.hidden = false;
      setIntervalMode(section.dataset.defaultBilling === 'yearly' ? 'yearly' : 'monthly');
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();