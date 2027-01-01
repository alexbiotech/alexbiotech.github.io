(() => {
  const figure = document.querySelector('.sample-figure');
  const controls = figure.querySelector('.sample-control');
  const rows = Array.from(figure.querySelectorAll('tbody tr'));
  const output = controls.querySelector('output');
  const chinese = document.documentElement.lang.startsWith('zh');
  const language = document.querySelector('.language-switch');

  function recount() {
    const required = Number(controls.querySelector('input:checked').value);
    let complete = 0;
    for (const row of rows) {
      const cells = Array.from(row.querySelectorAll('td'));
      const paired = cells.slice(0, required).every(cell => cell.querySelectorAll('a').length === 2);
      row.classList.toggle('is-complete', paired);
      if (paired) complete++;
    }
    figure.classList.toggle('tumor-only', required === 1);
    output.textContent = chinese ? complete + ' 组配对' : complete + ' complete sets';
    if (language) language.search = required === 1 ? '?scope=tumor' : '';
  }

  function restore() {
    const tumorOnly = new URL(location.href).searchParams.get('scope') === 'tumor';
    controls.querySelector(tumorOnly ? '[value="1"]' : '[value="3"]').checked = true;
    recount();
  }

  controls.addEventListener('change', () => {
    const url = new URL(location.href);
    if (controls.querySelector('[value="1"]').checked) url.searchParams.set('scope', 'tumor');
    else url.searchParams.delete('scope');
    history.replaceState(null, '', url);
    recount();
  });
  window.addEventListener('pageshow', restore);
  window.addEventListener('popstate', restore);
  restore();
  controls.hidden = false;
})();
