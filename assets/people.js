(() => {
  'use strict';
  const page = document.querySelector('.people-page');
  if (!page) return;
  const list = page.querySelector('.people-list');
  const people = Array.from(list.querySelectorAll('.person'));
  const headings = Array.from(list.querySelectorAll('[data-category-heading]'));
  const headingByCategory = new Map(headings.map(heading => [heading.dataset.categoryHeading, heading]));
  const fields = headings.map(heading => heading.dataset.categoryHeading);
  const ranks = new Map(people.map(person => [person, JSON.parse(person.dataset.influenceRanks)]));
  const form = page.querySelector('.people-toolbar');
  const search = page.querySelector('#people-search');
  const sort = form.elements.namedItem('people-sort');
  const recent = page.querySelector('#people-recent');
  const result = page.querySelector('#people-count');
  const empty = page.querySelector('.people-empty');
  const buttons = Array.from(page.querySelectorAll('[data-category-filter]'));
  const resets = Array.from(page.querySelectorAll('[data-reset-people]'));
  const languageSwitch = document.querySelector('.language-switch');
  const otherLanguage = new URL(languageSwitch.href);
  const chinese = document.documentElement.lang.startsWith('zh');
  const normalize = value => value.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—-]+/gu, ' ').trim();
  const searchable = new Map(people.map(person => [person, normalize(person.id + ' ' + person.dataset.search)]));
  const localDate = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  const today = new Date();
  const cutoff = new Date(today);
  cutoff.setDate(cutoff.getDate() - 89);
  const firstDate = localDate(cutoff);
  const lastDate = localDate(today);
  let category = 'all';
  let hashUpdate = 0;

  function updateLanguageSwitch() {
    otherLanguage.search = location.search;
    otherLanguage.hash = location.hash;
    languageSwitch.href = otherLanguage.href;
  }

  function setPersonHash(id) {
    const url = new URL(location.href);
    url.hash = id;
    if (url.href !== location.href) history.replaceState(null, '', url);
    updateLanguageSwitch();
  }

  function applyFilter(writeUrl = true) {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    const influenceOrder = (a, b) => {
      const fieldA = category === 'all' ? a.dataset.primaryCategory : category;
      const fieldB = category === 'all' ? b.dataset.primaryCategory : category;
      return fields.indexOf(fieldA) - fields.indexOf(fieldB)
        || (ranks.get(a)[fieldA] ?? Infinity) - (ranks.get(b)[fieldB] ?? Infinity)
        || Number(a.dataset.order) - Number(b.dataset.order);
    };
    const ordered = [...people].sort((a, b) => sort.value === 'recent'
      ? b.dataset.latest.localeCompare(a.dataset.latest) || influenceOrder(a, b)
      : influenceOrder(a, b));
    const fragment = document.createDocumentFragment();
    headings.forEach(heading => { heading.hidden = true; fragment.append(heading); });
    const shownGroups = new Set();
    let count = 0;
    ordered.forEach(person => {
      const visible = (category === 'all' || person.dataset.categories.split(' ').includes(category))
        && (!recent.checked || (person.dataset.latest >= firstDate && person.dataset.latest <= lastDate))
        && words.every(word => searchable.get(person).includes(word));
      person.hidden = !visible;
      if (visible) {
        count += 1;
        const field = category === 'all' ? person.dataset.primaryCategory : category;
        if (sort.value === 'default' && !shownGroups.has(field)) {
          const heading = headingByCategory.get(field);
          heading.hidden = false;
          fragment.append(heading);
          shownGroups.add(field);
        }
      }
      fragment.append(person);
    });
    list.append(fragment);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.categoryFilter === category)));
    result.textContent = count === people.length ? (chinese ? `${count} 人` : `${count} people`) : (chinese ? `${count} / ${people.length} 人` : `${count} of ${people.length} people`);
    empty.hidden = count > 0;
    const active = Boolean(search.value || category !== 'all' || recent.checked || sort.value !== 'default');
    resets.forEach(button => { button.disabled = !active; });
    if (writeUrl) {
      const url = new URL(location.href);
      url.hash = '';
      [['q', search.value.trim()], ['category', category === 'all' ? '' : category],
        ['recent', recent.checked ? '1' : ''], ['sort', sort.value === 'recent' ? 'recent' : '']]
        .forEach(([key, value]) => value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
      if (url.href !== location.href) history.replaceState(null, '', url);
    }
    updateLanguageSwitch();
  }

  function reset() {
    search.value = '';
    category = 'all';
    recent.checked = false;
    sort.value = 'default';
    applyFilter();
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') || '';
    const requested = params.get('category');
    category = buttons.some(button => button.dataset.categoryFilter === requested) ? requested : 'all';
    recent.checked = params.get('recent') === '1';
    sort.value = params.get('sort') === 'recent' ? 'recent' : 'default';
    applyFilter(false);
  }

  function openLinkedPerson() {
    const person = people.find(item => item.id === location.hash.slice(1));
    if (!person) return;
    if (person.hidden) reset();
    person.open = true;
    setPersonHash(person.id);
    person.scrollIntoView({ block: 'start' });
  }

  form.hidden = false;
  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', () => applyFilter());
  page.querySelectorAll('[name="people-sort"]').forEach(option => option.addEventListener('change', () => applyFilter()));
  recent.addEventListener('change', () => applyFilter());
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.categoryFilter;
    applyFilter();
  }));
  resets.forEach(button => button.addEventListener('click', () => {
    reset();
    search.focus();
  }));
  people.forEach(person => person.addEventListener('toggle', () => {
    cancelAnimationFrame(hashUpdate);
    hashUpdate = requestAnimationFrame(() => {
      if (person.open && !person.hidden) setPersonHash(person.id);
      else if (location.hash.slice(1) === person.id) setPersonHash('');
    });
  }));
  window.addEventListener('popstate', () => { restore(); openLinkedPerson(); });
  window.addEventListener('hashchange', () => { openLinkedPerson(); updateLanguageSwitch(); });
  restore();
  openLinkedPerson();
})();
