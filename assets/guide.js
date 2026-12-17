(function () {
  'use strict';
  var T = window.M3UToolkit, $ = function (id) { return document.getElementById(id); };
  var LABEL = { ok: 'Guide works', outdated: 'Programmes are over', empty: 'No programmes', unknown: 'ID not in the guide', 'no-id': 'No ID' };
  var ORDER = ['unknown', 'no-id', 'empty', 'outdated', 'ok'], MAX = 300;
  var list = null, guide = null, report = null, show = '';
  function say(t, err) { $('msg').textContent = t; $('msg').className = 'msg' + (err ? ' err' : ''); }
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function n(x) { return x.toLocaleString('en'); }
  function many(x, w) { return n(x) + ' ' + w + (x === 1 ? '' : 's'); }
  function day(t) { return new Date(t).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }

  async function readGuide(file) {
    var head = new Uint8Array(await file.slice(0, 2).arrayBuffer()), stream = file.stream(), done = 0, shown = 0;
    if (head[0] === 0x1f && head[1] === 0x8b) {
      if (!window.DecompressionStream) throw new Error('This browser cannot open .gz files. Unzip the guide first, then open the .xml file');
      stream = stream.pipeThrough(new DecompressionStream('gzip'));
    }
    var r = T.xmltvReader(), dec = new TextDecoder(), reader = stream.getReader();
    for (;;) {
      var part = await reader.read(); if (part.done) break;
      r.push(dec.decode(part.value, { stream: true })); done += part.value.length;
      if (done - shown > 5e6) { shown = done; say('Reading the guide: ' + Math.round(done / 1e6) + ' MB'); await new Promise(function (ok) { setTimeout(ok); }); }
    }
    return r.end();
  }
  function open(i, name, text) { $('n' + i).textContent = name + ' · ' + text; $('d' + i).classList.add('done'); }

  function setPlaylist(text, name) {
    var p = T.parse(text);
    if (!p.entries.length || (p.entries.length === 1 && !/#EXT/i.test(text))) return say('No channels found in this playlist. If you saved a link, open the link in your browser to download the list itself.', true);
    list = p; open(1, name, (p.entries.length === 1 ? '1 entry' : n(p.entries.length) + ' entries')); check();
  }
  function setGuide(g, name) {
    if (!g.channels.size) return say('No channels found in this guide. It should be an XMLTV file that starts with <tv>.', true);
    guide = g; open(2, name, many(g.channels.size, 'channel') + ', ' + many(g.programmes, 'programme')); check();
  }
  function check() {
    if (!list || !guide) return say(list ? 'Now open the guide.' : 'Now open the playlist.');
    report = T.checkEpg(list, guide);
    if (!report.live) { $('out').hidden = true; return say('This playlist has no live channels, only films or episodes. They have no TV guide.', true); }
    var c = report.counts, bad = report.live - c.ok;
    show = ORDER.filter(function (k) { return k !== 'ok' && c[k]; })[0] || 'ok';
    $('verdict').textContent = bad ? n(c.ok) + ' of ' + n(report.live) + ' live channels have a working guide.' : 'All ' + n(report.live) + ' live channels have a working guide.';
    $('meter').textContent = '';
    ['ok', 'outdated', 'empty', 'unknown', 'no-id'].forEach(function (k) { if (c[k]) { var s = el('span', null, 'k-' + k); s.style.flexGrow = c[k]; $('meter').appendChild(s); } });
    $('filters').textContent = '';
    ORDER.forEach(function (k) {
      if (!c[k]) return;
      var b = el('button', null, 'k-' + k); b.dataset.k = k; b.appendChild(el('i')); b.appendChild(el('span', LABEL[k])); b.appendChild(el('b', n(c[k])));
      b.onclick = function () { show = k; rows(); }; $('filters').appendChild(b);
    });
    var covers = isNaN(guide.first) ? '' : ' The guide covers ' + day(guide.first) + ' to ' + day(guide.last) + ', in your time zone.';
    say((report.vod ? n(report.vod) + ' films or episodes were left out.' : '') + covers);
    $('save').hidden = !report.fixable;
    $('fix').textContent = report.fixable ? n(report.fixable) + (report.fixable === 1 ? ' channel gets' : ' channels get') + ' a new ID. Your original file does not change.' : bad ? 'No clear match by name, so there is nothing to fix automatically.' : '';
    $('out').hidden = false; rows();
  }
  function rows() {
    [].forEach.call($('filters').children, function (b) { b.setAttribute('aria-pressed', b.dataset.k === show); });
    var all = report.rows.filter(function (r) { return r.status === show; }), body = $('rows'); body.textContent = '';
    all.sort(function (a, b) { return !!b.suggestion - !!a.suggestion; });
    all.slice(0, MAX).forEach(function (r) {
      var tr = el('tr'), id = r.entry.attrs['tvg-id'], c1 = el('td', r.entry.title), c2 = el('td'), c3 = el('td', LABEL[r.status]);
      c2.appendChild(id ? el('code', id) : el('span', 'none', 'dim'));
      if (r.status === 'outdated') c3.appendChild(el('div', 'Last programme ended ' + day(guide.channels.get(id).last), 'dim'));
      if (r.suggestion) { var d = el('div', 'Use '); d.appendChild(el('code', r.suggestion)); c3.appendChild(d); }
      tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3); body.appendChild(tr);
    });
    $('more').textContent = all.length > MAX ? 'Showing the first ' + MAX + ' of ' + n(all.length) + '.' : '';
  }
  function pick(i, fn) {
    $('b' + i).onclick = function () { $('f' + i).click(); };
    $('f' + i).onchange = function () { var f = this.files[0]; this.value = ''; if (f) fn(f); };
    var d = $('d' + i);
    d.ondragover = function (e) { e.preventDefault(); d.classList.add('over'); };
    d.ondragleave = function () { d.classList.remove('over'); };
    d.ondrop = function (e) { e.preventDefault(); d.classList.remove('over'); if (e.dataTransfer.files[0]) fn(e.dataTransfer.files[0]); };
  }
  pick(1, async function (f) { try { say('Reading the playlist'); setPlaylist(await f.text(), f.name); } catch (e) { say('This file could not be read.', true); } });
  pick(2, async function (f) { try { say('Reading the guide'); setGuide(await readGuide(f), f.name); } catch (e) { say(/gz files/.test(e.message) ? e.message + '.' : 'This guide could not be read. The file may be incomplete: download it again.', true); } });
  $('save').onclick = function () {
    var a = el('a'); a.href = URL.createObjectURL(new Blob([T.stringify(T.applyEpgSuggestions(list, report))], { type: 'audio/x-mpegurl' }));
    a.download = 'playlist-with-guide.m3u'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  };
  $('demo').onclick = function () {
    var H = 36e5, now = Math.floor(Date.now() / H) * H;
    var t = function (h) { return new Date(now + h * H).toISOString().replace(/[-:T]/g, '').slice(0, 14) + ' +0000'; };
    var ch = function (id, name, from) { return '<channel id="' + id + '"><display-name>' + name + '</display-name></channel>' + (from == null ? '' : [0, 1, 2].map(function (i) { return '<programme start="' + t(from + i) + '" stop="' + t(from + i + 1) + '" channel="' + id + '"><title>Programme</title></programme>'; }).join('')); };
    var ln = function (id, name) { return '#EXTINF:-1' + (id ? ' tvg-id="' + id + '"' : '') + ' group-title="Demo",' + name + '\nhttp://example.com/live/' + name.replace(/\W+/g, '-') + '.ts\n'; };
    list = guide = null;
    setGuide(T.parseXmltv('<tv>' + ch('demo.news', 'Demo News', 0) + ch('DemoSport.tv', 'Demo Sport', 0) + ch('demo.film', 'Demo Film', 0) + ch('demo.music', 'Demo Music', -72) + ch('demo.kids', 'Demo Kids') + '</tv>'), 'demo-guide.xml');
    setPlaylist('#EXTM3U\n' + ln('demo.news', 'Demo News') + ln('demo.sport.uk', 'Demo Sport HD') + ln('', 'UK: Demo Film') + ln('demo.music', 'Demo Music') + ln('demo.kids', 'Demo Kids') + ln('demo.local', 'Demo Local'), 'demo-playlist.m3u');
  };
})();
