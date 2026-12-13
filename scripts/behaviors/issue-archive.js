(() => {
  function init() {
    document.querySelectorAll('.ghcn-issue-archive[data-group-years] ol').forEach(list => {
      let previous;
      function group(item) {
        const year = item.querySelector('time')?.dateTime.slice(0,4);
        if (!year || previous === year || !/^\d{4}$/.test(year)) return;
        previous = year;
        const heading = document.createElement('h3');
        heading.className = 'ghcn-issue-archive__year';
        heading.textContent = year;
        item.prepend(heading);
      }
      Array.from(list.children).forEach(group);
      new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(node => {
        if (node.nodeType === 1) group(node);
      }))).observe(list,{childList:true});
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
