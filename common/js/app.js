(function () {
  const root = document.getElementById('app-root');
  if (!root) return;

  const script = document.createElement('script');
  script.src = getBasePath() + 'js/ui/layout.js';

  script.onload = () => {
    if (!window.Layout) {
      console.error('Layout class topilmadi');
      return;
    }
    const layout = new window.Layout();
    layout.render();
  };

  document.body.appendChild(script);
})();

function getBasePath() {
  const p = location.pathname;
  if (p.includes('/pages/')) return '../../';
  return './';
}
