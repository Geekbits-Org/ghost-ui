(() => {
  function init() {
    document.querySelectorAll('.ghcn-series-nav__list').forEach(list => {
      const items = Array.from(list.children);
      const index = items.findIndex(item => item.querySelector('[aria-current="page"]'));
      const total = Number(list.dataset.total);
      if (index < 0) return;
      const nav = list.closest('.ghcn-series-nav');
      const partTpl = nav?.dataset.labelPart || 'Part {current}';
      const partOfTpl = nav?.dataset.labelPartOf || 'Part {current} of {total}';
      const fewerText = nav?.dataset.labelFewer || 'Show fewer';
      const moreTpl = nav?.dataset.labelMore || 'Show {count} parts';
      const marker = items[index].querySelector('.ghcn-series-nav__current');
      if (marker) {
        marker.textContent = (total >= items.length ? partOfTpl : partTpl)
          .replace('{current}', String(index + 1))
          .replace('{total}', String(total));
      }
      if (items.length <= 6) return;
      const more = document.createElement('button');
      more.type = 'button';
      const update = expanded => {
        items.forEach((item,i) => {
          item.hidden = !expanded && Math.abs(index-i) > 1;
          item.querySelector('.ghcn-series-nav__step')?.setAttribute('data-step',String(i+1));
        });
        more.textContent = expanded ? fewerText : moreTpl.replace('{count}', String(items.length));
        more.setAttribute('aria-expanded',String(expanded));
      };
      more.addEventListener('click', () => update(more.getAttribute('aria-expanded') !== 'true'));
      list.before(more);
      update(false);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
