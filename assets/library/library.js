(() => {
  const query = document.querySelector('#query');
  const clear = document.querySelector('#clear');
  const projects = document.querySelector('.projects');
  const filters = document.querySelectorAll('[data-filter]');
  const views = document.querySelectorAll('[data-view]');
  const empty = document.querySelector('.empty');
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s/g, '');
  const decks = projects.querySelectorAll('.deck');
  const entries = Array.from(projects.querySelectorAll('.project'), (card, index) => {
    card.querySelector('.open').dataset.index = String(index + 1).padStart(2, '0');
    return { card, group: card.closest('.deck').dataset.group, text: normalize(card.textContent) };
  });

  let active = 'all';
  function update() {
    const terms = query.value.trim().split(/\s+/).map(normalize);
    const counts = { all: 0 };
    let visible = 0;
    for (const { card, group, text } of entries) {
      const match = terms.every(term => text.includes(term));
      if (match) {
        counts.all++;
        counts[group] = (counts[group] || 0) + 1;
      }
      card.hidden = !match || (active !== 'all' && group !== active);
      if (!card.hidden) visible++;
    }
    for (const deck of decks) {
      const key = deck.dataset.group;
      const count = counts[key] || 0;
      deck.hidden = !count || (active !== 'all' && active !== key);
      deck.querySelector('.total').textContent = count + ' 个原型';
    }
    for (const button of filters) {
      const key = button.dataset.filter;
      button.setAttribute('aria-pressed', key === active);
      button.querySelector('span').textContent = counts[key] || 0;
    }
    clear.hidden = !query.value;
    document.querySelector('kbd').hidden = !clear.hidden;
    empty.hidden = visible > 0;
    document.querySelector('#status').textContent = '找到 ' + visible + ' 个原型';
  }

  for (const button of filters) {
    button.append(document.createElement('span'));
    button.onclick = () => {
      active = button.dataset.filter;
      update();
    };
  }
  for (const button of views) {
    button.onclick = () => {
      projects.dataset.layout = button.dataset.view;
      for (const other of views) other.setAttribute('aria-pressed', other === button);
    };
  }
  query.addEventListener('input', update);
  clear.onclick = () => {
    query.value = '';
    update();
    query.focus();
  };
  document.querySelector('#reset').onclick = () => {
    active = 'all';
    clear.click();
    filters[0].focus();
  };
  document.addEventListener('keydown', event => {
    if (event.isComposing || event.metaKey || event.altKey || event.ctrlKey) return;
    if (event.key === '/' && event.target !== query) {
      event.preventDefault();
      query.select();
    }
    if (event.key === 'Escape' && event.target === query) clear.click();
  });
  window.addEventListener('pageshow', update);
  update();
  document.querySelector('.search').hidden = false;
  document.querySelector('.toolbar').hidden = false;
})();
