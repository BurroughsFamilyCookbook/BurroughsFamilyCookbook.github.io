// Mobile top bar and slide-in menu, shared by every page.
// Load this right after <body> so the bar is there before the page is drawn.
// To change the menu, edit NAV_LINKS. Styles are under "MOBILE" in style.css.

// While a popup or the cover is open, keep keyboard and screen readers inside it.
// Pass the open element, or null to make the whole page usable again.
function keepFocusIn(element) {
  for (const child of document.body.children) child.inert = element !== null && child !== element;
}

(function () {
  const NAV_LINKS = [
    { label: 'Recipes', href: 'index.html' },
    { label: 'Open the Book', href: 'flipbook-view.html' },
    { label: 'Dedication', href: 'assets/BFC-Dedication.jpg', image: true },
    { label: 'Recognitions', href: 'assets/BFC-Recognitions.jpg', image: true },
    { label: 'Spiritual Quotes', href: 'assets/BFC-Spiritual-Quotes.jpg', image: true },
    { label: 'Submit a Recipe', href: 'volume-2-submit-recipe.html' }
  ];

  const root = document.documentElement;
  const page = location.pathname.split('/').pop() || 'index.html';

  const bar = document.createElement('div');
  bar.className = 'mobile-bar';
  bar.innerHTML = `
    <a class="mobile-bar-title" href="index.html">Burroughs Family Cookbook</a>
    <button type="button" class="menu-btn" aria-label="Open menu" aria-haspopup="dialog" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>`;

  // A native <dialog> keeps keyboard focus inside the menu and closes on Escape.
  const menu = document.createElement('dialog');
  menu.className = 'mobile-menu';
  menu.setAttribute('aria-label', 'Site menu');
  menu.innerHTML = `
    <div class="mobile-menu-panel">
      <button type="button" class="mobile-menu-close" aria-label="Close menu">✕</button>
      <nav>${NAV_LINKS.map(l =>
        `<a href="${l.href}"${l.image ? ' data-image' : ''}${l.href === page ? ' aria-current="page"' : ''}>${l.label}</a>`
      ).join('')}</nav>
    </div>`;

  document.body.prepend(bar, menu);
  root.classList.add('has-mobile-nav');

  const btn = bar.querySelector('.menu-btn');

  btn.addEventListener('click', () => {
    menu.showModal();
    root.classList.add('menu-open');
    btn.setAttribute('aria-expanded', 'true');
  });

  menu.addEventListener('close', () => {
    root.classList.remove('menu-open');
    btn.setAttribute('aria-expanded', 'false');
  });

  menu.addEventListener('click', e => {
    // A click on the dialog itself is a tap on the dimmed area beside the panel.
    if (e.target === menu || e.target.closest('.mobile-menu-close')) {
      menu.close();
      return;
    }
    const link = e.target.closest('a');
    if (!link) return;
    if (link.hasAttribute('data-image')) {
      menu.close();
      openImageModal(e, link.getAttribute('href'));
    } else if (link.hasAttribute('aria-current')) {
      e.preventDefault();
      menu.close();
      window.scrollTo(0, 0);
    }
  });

  // Rotating or resizing to the desktop layout hides the bar, so close the menu too.
  window.matchMedia('(min-width: 769px)').addEventListener('change', e => {
    if (e.matches && menu.open) menu.close();
  });
})();
