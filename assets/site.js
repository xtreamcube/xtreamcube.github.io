// Videos: load YouTube only after a click.
document.querySelectorAll('.vid').forEach(function (a) {
  a.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    var box = a.querySelector('.shot');
    e.preventDefault();
    if (box.classList.contains('on')) return;
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0';
    f.title = a.querySelector('h3').textContent;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.textContent = ''; box.appendChild(f); box.classList.add('on');
  });
});
// Articles: table of contents and scrollable tables.
document.querySelectorAll('.body table, .read table').forEach(function (t) {
  var d = document.createElement('div'); d.className = 'tbl'; d.tabIndex = 0;
  t.parentNode.insertBefore(d, t); d.appendChild(t);
});
(function () {
  var toc = document.querySelector('.toc'), hs = document.querySelectorAll('.body h2');
  if (!toc || hs.length < 3) return;
  var links = [];
  hs.forEach(function (h, i) {
    if (!h.id) h.id = 'part-' + (i + 1);
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent; li.appendChild(a);
    toc.querySelector('ol').appendChild(li); links.push(a);
  });
  toc.hidden = false; toc.parentNode.classList.add('has');
  var mark = function () {
    var n = 0; hs.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) n = i; });
    links.forEach(function (a, i) { a.classList.toggle('now', i === n); });
  };
  addEventListener('scroll', mark, { passive: true }); mark();
})();
// Articles: link to a section, copy a code block.
document.querySelectorAll('.body h2[id]').forEach(function (h) {
  if (!document.querySelector('.post .toc')) return;
  var a = document.createElement('a'); a.className = 'hlink'; a.href = '#' + h.id; a.textContent = '#'; a.setAttribute('aria-label', 'Link to this section'); h.appendChild(a);
});
document.querySelectorAll('.body pre').forEach(function (p) {
  var d = document.createElement('div'), b = document.createElement('button'); d.className = 'code'; b.className = 'copy'; b.textContent = 'Copy';
  p.parentNode.insertBefore(d, p); d.appendChild(p); d.appendChild(b);
  b.onclick = function () {
    var r = document.createRange(), s = getSelection(); r.selectNodeContents(p); s.removeAllRanges(); s.addRange(r);
    b.textContent = document.execCommand('copy') ? 'Copied' : 'Press Ctrl+C'; s.removeAllRanges(); setTimeout(function () { b.textContent = 'Copy'; }, 1800);
  };
});
