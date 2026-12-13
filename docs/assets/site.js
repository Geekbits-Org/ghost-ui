document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const block = button.closest('.code-block');
    const source = block.querySelector('code').textContent;
    try {
      await navigator.clipboard.writeText(source);
      button.textContent = 'Copied';
      block.querySelector('.copy-status').textContent = 'Copied to clipboard';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(block.querySelector('code'));
      const selection = window.getSelection();
      selection.removeAllRanges(); selection.addRange(range);
      block.querySelector('.copy-status').textContent = 'Select and copy the highlighted example';
    }
  });
});
document.querySelectorAll('[data-component-preview]').forEach(preview => {
  const frame = preview.querySelector('iframe');
  const controls = [...preview.querySelectorAll('select')];
  const params = new URLSearchParams(location.search);
  const usage = document.querySelector('[data-usage]');
  const examples = usage && JSON.parse(usage.dataset.usage);
  function sync(updateUrl) {
    const value = name => preview.querySelector('[name="' + name + '"]')?.value || 'visitor';
    const flags = new URLSearchParams();
    if (value('direction') === 'rtl') flags.set('rtl','1');
    if (value('content') !== 'standard') flags.set('content',value('content'));
    const src = `/previews/${preview.dataset.componentPreview}-${value('style')}-${value('scheme')}-${value('variant')}-${value('member')}.html` + (flags.toString() ? '?' + flags : '');
    if (frame.getAttribute('src') !== src) frame.src = src;
    frame.style.maxWidth = value('width') === 'full' ? '100%' : value('width') + 'px';
    preview.querySelector('.preview-status').textContent = '';
    if (examples) {
      usage.querySelector('code').textContent = examples[value('style')][value('variant')];
      usage.querySelector('[data-copy]').textContent = 'Copy';
      usage.querySelector('.copy-status').textContent = '';
    }
    if (updateUrl) history.replaceState(null, '', '?' + new URLSearchParams(controls.map(c => [c.name,c.value])) + location.hash);
  }
  for (const select of controls) {
    if ([...select.options].some(o => o.value === params.get(select.name))) select.value = params.get(select.name);
    select.addEventListener('change', () => sync(true));
  }
  sync(false);
});
window.addEventListener('message', event => {
  const frame = [...document.querySelectorAll('iframe')].find(item => item.contentWindow === event.source);
  if (!frame || !event.data || event.data.type !== 'ghostcn-preview') return;
  if (typeof event.data.height === 'number' && Number.isFinite(event.data.height)) frame.style.height = `${Math.max(200,Math.min(event.data.height,1600))}px`;
  if (typeof event.data.message === 'string') {
    const status = frame.closest('[data-component-preview]')?.querySelector('.preview-status');
    if (status) status.textContent = event.data.message.slice(0,200);
  }
});

const search = document.querySelector('#catalog-search');
if (search) {
  const category = document.querySelector('#catalog-type'), script = document.querySelector('#catalog-js');
  const template = document.querySelector('#catalog-template'), support = document.querySelector('#catalog-support');
  function filter() {
    let count = 0;
    for (const tile of document.querySelectorAll('.component-tile')) {
      tile.hidden = (template.value && template.value !== tile.dataset.template) || (support.value && !tile.dataset.support.split(" ").includes(support.value)) || (category.value && category.value !== tile.dataset.category) || (script.value && script.value !== tile.dataset.js)
        || !(tile.textContent + ' ' + tile.dataset.keywords).toLowerCase().includes(search.value.trim().toLowerCase());
      if (!tile.hidden) count++;
    }
    document.querySelector('#catalog-count').textContent = count + ' results';
  }
  for (const control of [search,category,script,template,support]) control.addEventListener('input', filter);
  filter();
}
