// Run the installed behaviors, intercept only effects that leave the preview.
if (new URLSearchParams(location.search).has('rtl')) document.documentElement.dir = 'rtl';
const content = new URLSearchParams(location.search).get('content');
if (content === 'no-image') {
  document.querySelectorAll('img').forEach(image => (image.closest('figure, [class$="__media"], [class$="__thumb"],[class$="__image"]') || image).remove());
} else if (content === 'long') {
  document.querySelectorAll('h1,h2,h3,h4,p:not([role]),label > span:first-child').forEach(el => {
    if (!el.textContent.trim() || el.querySelector('button,input,select,textarea')) return;
    const target = el.querySelector('a') || el;
    target.append(' — An extended edition for readers following every detail of this story across languages and time zones.');
  });
}
function feedback(message) {
  document.getElementById('preview-feedback').textContent = message;
  parent.postMessage({type:'ghostcn-preview',message}, '*');
}
function simulate(form) {
  if (!form.reportValidity() || form.classList.contains('loading')) return;
  form.classList.remove('error','success');
  form.classList.add('loading');
  setTimeout(() => {
    form.classList.remove('loading');
    form.classList.add('success');
    feedback('Demo only. No email was sent or stored.');
  }, 450);
}
document.addEventListener('submit', event => {
  event.preventDefault();
  simulate(event.target);
}, true);
document.addEventListener('click', event => {
  const target = event.target.closest('a,button');
  if (!target || target.closest('[data-ghcn-toc]')) return;
  if (target.type === 'submit' && target.form) {
    event.preventDefault();
    simulate(target.form);
  } else if (target.matches('[data-load-more-btn]')) {
    event.preventDefault();
    const story = document.createElement('article');
    story.textContent = 'Another story from the archive';
    document.querySelector('[data-ghcn-feed]')?.append(story);
    target.hidden = true;
    feedback('All stories loaded in this demo.');
  } else if (target.matches('a,[data-ghost-search],[aria-label="Search"],[data-members-signout],.ghcn-ui-button,[data-share-native]')) {
    event.preventDefault();
    event.stopPropagation();
    feedback('Demo action. Test links, search and Portal on your publication.');
  }
},true);
document.addEventListener('keydown',event => {
  if (event.key === 'Enter' && event.target.matches('input') && event.target.form) {
    event.preventDefault();
    simulate(event.target.form);
  }
});
const resize = () => parent.postMessage({ type:'ghostcn-preview',height:Math.ceil(document.body.getBoundingClientRect().height) + 2 }, '*');
new ResizeObserver(resize).observe(document.body);
window.addEventListener('load',resize);
