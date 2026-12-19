(function () {
  'use strict';
  var T = window.M3UToolkit, $ = function (id) { return document.getElementById(id); };
  var DEMO = '#EXTM3U\n' + [['News', 'Demo News', 'n1'], ['News', 'Demo Weather', 'n2'], ['News', 'Demo News (copy)', 'n1'], ['Sports', 'Demo Sport', 's1'], ['Sports', 'Demo Sport 2', 's2'], ['Movies, Classics', 'Demo Movie', 'm1'], ['Music', 'Demo Radio', 'r1']]
    .map(function (d) { return '#EXTINF:-1 tvg-id="demo.' + d[2] + '" group-title="' + d[0] + '",' + d[1] + '\nhttp://example.com/live/' + d[2] + '.ts'; }).join('\n') + '\n#EXTINF:-1 group-title="Music",Broken entry\nno-address-here\n';
  var NONE = '(no group)', list = null, off = new Set(), timer;

  /* tabs */
  var tabs = [].slice.call(document.querySelectorAll('[role=tab]'));
  function pick(t) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; });
  }
  tabs.forEach(function (t, i) {
    t.onclick = function () { pick(t); };
    t.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { var n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); } };
  });

  /* playlist */
  function say(t, err) { $('msg').textContent = t; $('msg').className = 'msg' + (err ? ' err' : ''); }
  function result() {
    var e = list.entries.filter(function (x) { return !off.has(x.group || NONE); });
    return T.clean({ header: list.header, entries: e }, { dedupe: $('dd').checked, dropInvalid: $('bad').checked, sortBy: $('sort').value || null });
  }
  function count() {
    var n = result().entries.length;
    $('left').textContent = n + ' of ' + list.entries.length + ' entries will be saved.'; $('save').disabled = !n;
  }
  /* files that only look like a playlist */
  function notAList(text) {
    var t = text.replace(/^\uFEFF/, '').trim(), head = t.slice(0, 4000);
    if (/^\x1f|^PK\x03\x04/.test(t)) return 'This file is compressed. Extract it first, then open the file inside.';
    if (/^<(\?xml|tv[\s>])/i.test(t) && /<(tv|channel|programme)[\s>]/i.test(head)) return 'This is a TV guide file, not a playlist. Use the TV guide checker for it.';
    if (/^<(!doctype|html|head|body|\?xml)/i.test(t)) return 'This is a web page, not a playlist. Copy the link again, in full, and download the list once more.';
    if (/^[{\[]/.test(t)) return 'This is a reply from a server, not a playlist. Check the username, the password and the end date.';
    if (/#EXT-X-(TARGETDURATION|STREAM-INF)/.test(head) && !/group-title=|tvg-/.test(head)) return 'This is the index of one stream, not a channel list.';
    if (/^#EXTM3U[^\n]*$/.test(t)) return 'The first line is right, but the list is empty. Download it again, then ask support.';
    return '';
  }
  function load(text) {
    var no = notAList(text);
    if (no) { off.clear(); list = null; $('out').hidden = true; $('out').style.display = 'none'; say(no, true); return; }
    off.clear(); list = T.parse(text);
    if (!text.trim()) { $('out').hidden = true; $('out').style.display = 'none'; say('Paste a playlist, open a file or try the demo list.'); return; }
    if (!list.entries.length) { $('out').hidden = true; $('out').style.display = 'none'; say('No entries found. A playlist has #EXTINF lines, each followed by an address.', true); return; }
    if (list.entries.length === 1 && !/#EXT/i.test(text) && /^https?:\/\//i.test(text.trim())) {
      $('out').hidden = true; $('out').style.display = 'none'; say('That is a link, not the playlist itself. Open the link in your browser to download the file, then open that file here.', true); return;
    }
    var a = T.analyze(list), s = $('stats'); s.textContent = '';
    [['entries', a.entries], ['categories', a.groups], [a.duplicates === 1 ? 'duplicate' : 'duplicates', a.duplicates], ['without address', a.invalid], ['with guide ID', a.withEpgId], ['with logo', a.withLogo]].forEach(function (p) {
      var d = document.createElement('div'), b = document.createElement('b'); b.textContent = p[1]; d.appendChild(b); d.appendChild(document.createTextNode(p[0])); s.appendChild(d);
    });
    var g = $('groups'); g.textContent = '';
    Object.keys(a.perGroup).forEach(function (name) {
      var row = document.createElement('div'); row.className = 'g';
      var l = document.createElement('label'); l.className = 'chk'; l.title = name;
      var c = document.createElement('input'); c.type = 'checkbox'; c.checked = true;
      c.onchange = function () { if (c.checked) off.delete(name); else off.add(name); count(); };
      var sp = document.createElement('span'); sp.textContent = name; l.appendChild(c); l.appendChild(sp);
      var n = document.createElement('em'); n.textContent = a.perGroup[name]; row.appendChild(l); row.appendChild(n); g.appendChild(row);
    });
    $('out').hidden = false; $('out').style.display = 'grid'; say('Playlist read on your device.'); count();
  }
  $('src').oninput = function () { clearTimeout(timer); timer = setTimeout(function () { load($('src').value); }, 250); };
  $('open').onclick = function () { $('file').click(); };
  $('file').onchange = function () {
    var f = this.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { var t = String(r.result); $('src').value = t.length > 2e6 ? t.slice(0, 2e6) + '\n# … shortened on screen, the whole file is loaded' : t; load(t); if (!t.trim()) say('This file is empty. Download it again, then ask support.', true); };
    r.onerror = function () { say('This file could not be read.', true); }; r.readAsText(f); this.value = '';
  };
  $('demo').onclick = function () { $('src').value = DEMO; load(DEMO); };
  $('reset').onclick = function () { $('src').value = ''; load(''); };
  ['dd', 'bad', 'sort'].forEach(function (i) { $(i).onchange = count; });
  function setAll(v) { off.clear(); document.querySelectorAll('#groups .g').forEach(function (r) { r.querySelector('input').checked = v; if (!v) off.add(r.querySelector('label').title); }); count(); }
  $('all').onclick = function () { setAll(true); }; $('none').onclick = function () { setAll(false); };
  $('save').onclick = function () {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([T.stringify(result())], { type: 'audio/x-mpegurl' }));
    a.download = 'clean.m3u'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  };

  /* login -> links */
  function build() {
    var r = null; try { r = T.xtreamToUrls($('sv').value, $('us').value.trim(), $('pw').value.trim()); } catch (e) { /* incomplete */ }
    $('m3u').value = r ? r.m3u : ''; $('epg').value = r ? r.epg : '';
  }
  ['sv', 'us', 'pw'].forEach(function (i) { $(i).oninput = build; });
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var label = b.textContent;
    b.onclick = function () { var t = $(b.dataset.copy); if (!t.value) { b.textContent = 'Fill in the three fields first'; } else { t.select(); document.execCommand('copy'); b.textContent = 'Copied'; } setTimeout(function () { b.textContent = label; }, 1800); };
  });
  /* link -> login */
  $('lk').oninput = function () {
    var v = this.value.trim(), m = $('lmsg'), r = null; m.className = 'msg';
    if (v) { try { r = T.urlToXtream(v); m.textContent = 'Found. Type these three details into your player.'; } catch (e) { m.textContent = e.message + '.'; m.className = 'msg err'; } }
    else m.textContent = 'Paste a link that contains a username and a password.';
    $('o1').value = r ? r.server : ''; $('o2').value = r ? r.username : ''; $('o3').value = r ? r.password : '';
  };
})();
