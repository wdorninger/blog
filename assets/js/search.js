// Client-side search over /search.json (built by Jekyll). No dependencies.
// Every query word must match (prefix match); title and tag hits rank above body hits.
(function () {
  var script = document.currentScript;
  var input = document.getElementById('search-input');
  var status = document.getElementById('search-status');
  var list = document.getElementById('search-results');
  if (!input || !list) return;

  var docs = null;
  var WEIGHTS = { t: 12, k: 6, d: 4, s: 2, c: 1 };

  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  function esc(s) {
    return s.replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  // strip_html leaves entities (&amp; &#8217; …) in the index text
  var NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  function decode(s) {
    return (s || '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, function (m, e) {
      if (e[0] === '#') return String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1));
      return NAMED[e.toLowerCase()];
    });
  }
  function reEsc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function terms(q) { return norm(q).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; }); }

  function countHits(text, re, cap) {
    var n = 0; re.lastIndex = 0;
    while (re.exec(text) && n < cap) n++;
    return n;
  }

  function score(doc, res) {
    var total = 0;
    for (var i = 0; i < res.length; i++) {
      var termScore = 0;
      for (var f in WEIGHTS) {
        var hits = countHits(doc._n[f], res[i], f === 'c' ? 10 : 3);
        termScore += hits * WEIGHTS[f];
      }
      if (!termScore) return 0;        // every word must match somewhere
      total += termScore;
    }
    if (doc._n.t.indexOf(res.phrase) !== -1) total += 20;   // whole query in the title
    return total;
  }

  function snippet(doc, ws) {
    var text = doc.c, low = doc._n.c, at = -1;
    for (var i = 0; i < ws.length && at < 0; i++) {
      var m = new RegExp('\\b' + reEsc(ws[i])).exec(low);
      if (m) at = m.index;
    }
    if (at < 0) return highlight(doc.d || text.slice(0, 200), ws);
    var start = Math.max(0, at - 80), end = Math.min(text.length, at + 160);
    return (start ? '… ' : '') + highlight(text.slice(start, end), ws) + (end < text.length ? ' …' : '');
  }

  function highlight(s, ws) {
    if (!ws.length) return esc(s);
    var re = new RegExp('\\b(' + ws.map(reEsc).join('|') + ')', 'g');
    // match on the accent-folded raw text (same length for precomposed accents), escape each piece
    var folded = norm(s), result = '', last = 0, m;
    if (folded.length !== s.length) folded = s.toLowerCase();
    while ((m = re.exec(folded))) {
      result += esc(s.slice(last, m.index)) + '<mark>' + esc(s.slice(m.index, m.index + m[0].length)) + '</mark>';
      last = m.index + m[0].length;
    }
    return result + esc(s.slice(last));
  }

  function run() {
    var q = input.value.trim();
    var url = new URL(location.href);
    if (q) url.searchParams.set('q', q); else url.searchParams.delete('q');
    history.replaceState(null, '', url);

    list.innerHTML = '';
    var ws = terms(q);
    if (!ws.length) { status.textContent = docs ? docs.length + ' pages indexed.' : ''; return; }

    var res = ws.map(function (w) { return new RegExp('\\b' + reEsc(w), 'g'); });
    res.phrase = norm(q);
    var hits = [];
    for (var i = 0; i < docs.length; i++) {
      var s = score(docs[i], res);
      if (s) hits.push({ doc: docs[i], s: s });
    }
    hits.sort(function (a, b) { return b.s - a.s; });

    status.textContent = hits.length ? hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + q + '”'
                                     : 'No results for “' + q + '”. Try fewer or shorter words.';
    var html = '';
    hits.slice(0, 50).forEach(function (h) {
      var d = h.doc;
      html += '<li><div class="eyebrow">' + esc(d.s) + '</div>' +
              '<a class="search-title" href="' + esc(d.u) + '">' + highlight(d.t, ws) + '</a>' +
              '<p>' + snippet(d, ws) + '</p></li>';
    });
    list.innerHTML = html;
  }

  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 120); });

  status.textContent = 'Loading index…';
  fetch(script.dataset.index)
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      docs = data;
      docs.forEach(function (d) {
        d.t = decode(d.t); d.d = decode(d.d); d.c = decode(d.c);
        d._n = { t: norm(d.t), k: norm(d.k), d: norm(d.d), s: norm(d.s), c: norm(d.c) };
      });
      input.value = new URL(location.href).searchParams.get('q') || input.value;
      run();
      input.focus();
    })
    .catch(function () { status.textContent = 'Could not load the search index.'; });
})();
