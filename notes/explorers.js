/* Progressive enhancement: without JavaScript every comparison stays readable. */
(() => {
  for (const explorer of document.querySelectorAll('[data-relation-explorer]')) {
    const controls = explorer.querySelector('.relation-controls');
    const buttons = [...controls.querySelectorAll('button[data-choice]')];
    const panes = [...explorer.querySelectorAll('[data-pane]')];
    const status = explorer.querySelector('.relation-status');
    const language = document.querySelector('.language-switch');
    const keys = new Set(['all', ...panes.map(pane => pane.dataset.pane)]);
    const readChoice = () => {
      const linked = panes.find(pane => '#' + pane.id === location.hash);
      if (linked) return linked.dataset.pane;
      const requested = new URL(window.location.href).searchParams.get('compare');
      return keys.has(requested) ? requested : panes[0].dataset.pane;
    };
    const show = (choice, announce = false) => {
      for (const pane of panes) pane.hidden = choice !== 'all' && pane.dataset.pane !== choice;
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
      if (language) {
        const target = new URL(language.href);
        if (new URLSearchParams(location.search).has('compare')) target.searchParams.set('compare', choice);
        else target.searchParams.delete('compare');
        target.hash = location.hash;
        language.href = target.href;
      }
      if (announce) status.textContent = buttons.find(button => button.dataset.choice === choice).textContent;
    };
    controls.hidden = false;
    show(readChoice());
    controls.addEventListener('click', event => {
      const button = event.target.closest('button[data-choice]');
      if (!button || !controls.contains(button)) return;
      const choice = button.dataset.choice;
      if (button.getAttribute('aria-pressed') === 'true') return;
      const url = new URL(window.location.href);
      if (url.hash.startsWith('#relation-')) url.hash = '';
      url.searchParams.set('compare', choice);
      window.history.pushState(null, '', url);
      show(choice, true);
    });
    window.addEventListener('popstate', () => show(readChoice(), true));
    window.addEventListener('hashchange', () => show(readChoice()));
    // Normal Tab navigation works; arrows also move among the related choices.
    controls.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
    });
  }
})();
