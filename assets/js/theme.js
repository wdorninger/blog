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
