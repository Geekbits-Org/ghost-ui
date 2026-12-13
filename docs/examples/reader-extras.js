// Optional publication recipes. Safe to include with either template.
(() => {
  const language = document.documentElement.lang || undefined;
  const format = new Intl.NumberFormat(language);
  for (const section of document.querySelectorAll('[data-story-filter]')) {
    const rows = [...section.querySelectorAll('[data-result]')];
    if (!rows.length || section.dataset.ready) continue;
    section.dataset.ready = 'true';
    const controls = section.querySelector('[data-controls]');
    const input = controls.querySelector('input');
    const normalize = text => text.normalize('NFKC').toLocaleLowerCase(language);
    const content = rows.map(row=>normalize(row.textContent));
    function update() {
      const term = normalize(input.value.trim());
      let count = 0;
      rows.forEach((row,i) => {
        row.hidden = !content[i].includes(term);
        if (!row.hidden) count++;
      });
      controls.querySelector('output').textContent = format.format(count)+' / '+format.format(rows.length);
      section.querySelector('[data-empty]').hidden = count !== 0;
    }
    input.addEventListener('input',update);
    controls.querySelector('[data-clear]').addEventListener('click',()=>{
      input.value = '';
      update();
      input.focus();
    });
    controls.hidden = false;
    update();
  }

  const article = document.querySelector('.ghcn-article-content');
  const root = document.querySelector('[data-bookmark]');
  if (!article || !root || root.dataset.ready) return;
  const blocks = [...article.children];
  if (!blocks.length) return;
  root.dataset.ready = 'true';
  const key = 'ghcn-bookmark:' + location.pathname;
  const status = root.querySelector('[role=status]');
  const resume = root.querySelector('[data-resume]');
  const remove = root.querySelector('[data-remove]');
  const save = root.querySelector('[data-save]');
  let index = null;
  try { index = JSON.parse(localStorage.getItem(key)); } catch {}
  function refresh() {
    const available = Number.isInteger(index) && !!blocks[index];
    resume.hidden = remove.hidden = !available;
  }
  save.addEventListener('click',()=>{
    const point = blocks.findIndex(block=>block.getBoundingClientRect().bottom>innerHeight*.25);
    const next = point < 0 ? blocks.length-1 : point;
    try {
      localStorage.setItem(key,JSON.stringify(next));
      index = next;
      refresh();
      status.textContent = status.dataset.saved;
    } catch { status.textContent = status.dataset.failed; }
  });
  resume.addEventListener('click',()=>{
    const block = blocks[index];
    if (!block.hasAttribute('tabindex')) block.tabIndex = -1;
    block.focus({preventScroll:true});
    block.scrollIntoView({block:'center',behavior:'instant'});
  });
  remove.addEventListener('click',()=>{
    try {
      localStorage.removeItem(key);
      index = null;
      refresh();
      status.textContent = status.dataset.cleared;
      save.focus();
    } catch { status.textContent = status.dataset.failed; }
  });
  root.hidden = false;
  refresh();
})();
