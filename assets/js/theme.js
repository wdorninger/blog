// "/" focuses the search box (header box, or the box on the search page).
document.addEventListener('keydown', function (e) {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
  var t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  var box = document.getElementById('search-input') || document.querySelector('.site-search input');
  if (box) { e.preventDefault(); box.focus(); }
});

// Auto/Light/Dark switch (from ../ddb_style/index.html). The saved choice is applied inline in <head>.
(function () {
  var theme = document.getElementById('theme');
  if (!theme) return;
  theme.value = document.documentElement.dataset.theme || '';
  theme.addEventListener('change', function () {
    var v = theme.value;
    if (v) document.documentElement.dataset.theme = v; else delete document.documentElement.dataset.theme;
    try { v ? localStorage.setItem('ddb-theme', v) : localStorage.removeItem('ddb-theme'); } catch (e) {}
  });
})();
