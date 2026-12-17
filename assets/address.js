// Address check on the home page: compares the host name only, on the visitor's device.
(function () {
  var i = document.getElementById('addr'), o = document.getElementById('addr-out'), b = document.getElementById('addr-go');
  if (!i) return;
  var SITE = { 'xtreamgate.com': 'the main website', 'xtreamcube.shop': 'guides and tools', 'xtreamcube.github.io': 'this site', 'xtreamgate.github.io': 'setup cards for each device' };
  var MOVED = ['xtreamcube.online', 'xtreamcube.xyz'];
  var PROFILE = { 'github.com': 'xtreamcube|xtreamgate', 'youtube.com': '@xtreamcube', 'x.com': 'xtreamcube_com', 'instagram.com': 'xtreamcube', 'medium.com': '@xtreamcube' };
  function verdict(v) {
    var u; v = v.trim(); if (!v) return ['', 'Type or paste a website address.'];
    try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(v) ? v : 'https://' + v); } catch (e) { return ['', 'This does not look like a website address.']; }
    var h = u.hostname.toLowerCase().replace(/\.$/, '').replace(/^www\./, '');
    if (!/\.[a-z0-9-]{2,}$/.test(h)) return ['', 'This does not look like a website address.'];
    if (SITE[h]) return ['yes', 'Yes, ' + h + ' is ours: ' + SITE[h] + '.'];
    if (MOVED.indexOf(h) >= 0) return ['yes', 'Yes, this is our old address. It sends you to xtreamgate.com.'];
    if (h === 'xtreamcube.com') return ['no', 'This address is no longer in use. Go to xtreamgate.com.'];
    if (PROFILE[h]) return PROFILE[h].split('|').indexOf((u.pathname.split('/')[1] || '').toLowerCase()) >= 0 ? ['yes', 'Yes, this is our official profile.'] : ['no', 'This is not one of our profiles. The links at the bottom of this page are.'];
    return ['no', h + ' is not an official XtreamCube or XtreamGate address.' + (/(^|\.)xn--/.test(h) ? ' It uses look-alike letters.' : '') + ' Go to xtreamgate.com.'];
  }
  function run() { var r = verdict(i.value); o.textContent = r[1]; o.className = 'addr-out ' + r[0]; }
  b.onclick = run; i.onkeydown = function (e) { if (e.key === 'Enter') run(); };
  window.__addressVerdict = verdict;
})();
