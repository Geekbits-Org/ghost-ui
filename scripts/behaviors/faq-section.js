(() => {
  function init() {
    function reveal() {
      if (!location.hash) return;
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const question = document.getElementById(id);
      if (!question?.matches('.ghcn-faq details')) return;
      question.open = true;
      question.scrollIntoView({block:'start'});
    }
    window.addEventListener('hashchange', reveal);
    reveal();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
