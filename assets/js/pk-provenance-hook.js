// Record pages: the Parameters table picks what <dbs-provenance> shows.
// The page builder (pharmacolib.docs.build._provenance_panel) emits a hidden marker before the
// table, <div class="pk-prov-rows" data-keys="k1 k2 …">, one key per body row ('-' for a row
// without provenance), and a folded <details class="pk-provenance"> holding the component
// after it. Here each keyed row becomes selectable: selecting it opens the panel on that
// parameter and records ?param=<key> in the route, so the link reopens it.
(function () {
  'use strict';

  function routeParam() {
    var q = (location.hash.split('?')[1] || '');
    var m = q.match(/(?:^|&)param=([^&]*)/);
    return m ? decodeURIComponent(m[1]) : '';
  }

  function withParam(key) {
    var parts = location.hash.split('?');
    var q = (parts[1] || '').split('&').filter(function (kv) { return kv && kv.indexOf('param=') !== 0; });
    if (key) q.push('param=' + encodeURIComponent(key));
    return parts[0] + (q.length ? '?' + q.join('&') : '');
  }

  function nextTable(marker) {
    for (var n = marker.nextElementSibling; n; n = n.nextElementSibling) {
      if (n.tagName === 'TABLE') return n;
      var t = n.querySelector && n.querySelector('table');
      if (t) return t;
      if (n.classList && n.classList.contains('pk-provenance')) return null;
    }
    return null;
  }

  function wire(marker) {
    if (marker.dataset.wired) return;
    marker.dataset.wired = '1';
    var keys = (marker.dataset.keys || '').split(' ');
    var table = nextTable(marker);
    var panel = marker.parentNode && marker.parentNode.querySelector('details.pk-provenance');
    var prov = panel && panel.querySelector('dbs-provenance');
    if (!table || !prov) return;
    var rows = Array.prototype.slice.call((table.tBodies[0] || table).rows);

    function show(key, scroll) {
      prov.setAttribute('param', key);
      panel.open = true;
      rows.forEach(function (row, i) { row.classList.toggle('pk-prov-on', keys[i] === key); });
      if (scroll) panel.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    rows.forEach(function (row, i) {
      var key = keys[i];
      if (!key || key === '-') return;
      row.classList.add('pk-prov-row');
      row.tabIndex = 0;
      row.title = 'Show where this value came from';
      function pick() {
        show(key, false);
        if (history.replaceState) history.replaceState(history.state, '', withParam(key));
      }
      row.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;
        pick();
      });
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
      });
    });

    // A selection made inside the component (it has no list on record pages, but stays in sync).
    prov.addEventListener('provenance-select', function (e) { show(e.detail.key, false); });

    var wanted = routeParam();
    if (wanted && keys.indexOf(wanted) >= 0) show(wanted, true);
  }

  (window.$docsify.plugins = window.$docsify.plugins || []).push(function (hook) {
    hook.doneEach(function () {
      document.querySelectorAll('.pk-prov-rows').forEach(wire);
    });
  });
})();
