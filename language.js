const languageSwitch = document.querySelector('.language-switch');
const preferenceKey = 'site-language';

function readLanguage() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

// Only the unqualified home page follows the stored preference.
// Shared links to individual pages always open in their advertised language.
if (window.location.pathname === '/' && readLanguage() === 'en') {
  window.location.replace('/en/' + window.location.search + window.location.hash);
}

languageSwitch?.querySelectorAll('a[hreflang]').forEach((link) => {
  // Retain the section when switching from an anchored link to the home page.
  link.hash = window.location.hash;
  window.addEventListener('hashchange', () => {
    link.hash = window.location.hash;
  });

  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try {
      localStorage.setItem(preferenceKey, link.hreflang);
    } catch {
      // The language links still work when storage is unavailable.
    }
  });
});
