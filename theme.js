(() => {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let override;
  try { override = localStorage.getItem('portfolio-theme'); } catch {}
  function apply() {
    const dark = override ? override === 'dark' : media.matches;
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('theme');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }
  apply();
  media.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('theme').addEventListener('click', () => {
      override = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('portfolio-theme', override); } catch {}
      apply();
    });
  });
})();
