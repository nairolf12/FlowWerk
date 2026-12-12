/* flowWerk – gemeinsame Interaktions-Bausteine
   1. Federn (Apple-Modell: Dämpfung + Ansprechzeit), unterbrechbar, mit Schwung-Übergabe
   2. Mobilmenü als ziehbares Sheet
   3. Fenster wachsen aus dem Auslöser, schrumpfen dorthin zurück, lassen sich wegwischen
   4. FAQ-Antworten öffnen mit Feder, jederzeit umkehrbar
   Ersetzt die einfachen om()/cm() der Seiten. Ohne dieses Skript funktioniert alles weiter, nur ohne Bewegung. */
(function(){
'use strict';

var RM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
function reduce(){ return RM.matches; }

/* iOS zeigt :active nur, wenn irgendein touchstart-Listener existiert */
document.addEventListener('touchstart', function(){}, {passive:true});

/* ================= Feder ================= */
/* response = Ansprechzeit in s, damping = Dämpfungsverhältnis (1 = kein Überschwingen) */
function Spring(x, onFrame, eps){
  this.x = x; this.v = 0; this.t = x; this.k = 0; this.c = 0;
  this.raf = 0; this.last = 0; this.eps = eps || .5; this.onFrame = onFrame; this.done = null;
}
Spring.prototype.to = function(t, o){
  o = o || {};
  var r = o.response || .38, z = o.damping == null ? 1 : o.damping;
  this.t = t;
  this.k = Math.pow(2 * Math.PI / r, 2);
  this.c = 4 * Math.PI * z / r;
  if(o.velocity != null) this.v = o.velocity;
  this.done = o.done || null;
  if(!this.raf){
    var s = this; this.last = 0;
    this.raf = requestAnimationFrame(function f(ts){ s.step(ts, f); });
  }
};
Spring.prototype.step = function(ts, f){
  var dt = this.last ? Math.min((ts - this.last) / 1000, .1) : 1 / 60;
  this.last = ts;
  var n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  for(var i = 0; i < n; i++){
    var a = -this.k * (this.x - this.t) - this.c * this.v;
    this.v += a * h; this.x += this.v * h;
  }
  if(Math.abs(this.x - this.t) < this.eps && Math.abs(this.v) < this.eps * 10){
    this.x = this.t; this.v = 0; this.raf = 0;
    this.onFrame(this.x);
    var d = this.done; this.done = null; if(d) d();
    return;
  }
  this.onFrame(this.x);
  this.raf = requestAnimationFrame(f);
};
Spring.prototype.stop = function(){ if(this.raf) cancelAnimationFrame(this.raf); this.raf = 0; this.done = null; };

/* Geschwindigkeit aus den letzten 100 ms Bewegung (px/s) */
function Tracker(){ this.h = []; }
Tracker.prototype.add = function(y){
  var t = performance.now(); this.h.push([t, y]);
  while(this.h.length > 2 && t - this.h[0][0] > 100) this.h.shift();
};
Tracker.prototype.vel = function(){
  var h = this.h; if(h.length < 2) return 0;
  var a = h[0], b = h[h.length - 1], dt = b[0] - a[0];
  return dt > 0 ? (b[1] - a[1]) / dt * 1000 : 0;
};
/* Wohin würde der Schwung tragen? (Apples Projektion, Verzögerung .998) */
function project(v){ return (v / 1000) * .998 / (1 - .998); }
/* Gummiband: je weiter über die Grenze, desto weniger folgt es */
function rubber(o, d){ var c = .55; return (o * d * c) / (d + c * Math.abs(o)); }

/* ================= Hilfen ================= */
var locks = 0;
function lock(){ if(locks++ === 0) document.body.style.overflow = 'hidden'; }
function unlock(){ if(locks > 0 && --locks === 0) document.body.style.overflow = ''; }

function focusables(root){
  return [].slice.call(root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'))
    .filter(function(e){ return e.getClientRects().length; });
}
function trap(e, root){
  var f = focusables(root); if(!f.length) return;
  var a = f[0], z = f[f.length - 1], cur = document.activeElement;
  if(e.shiftKey && (cur === a || !root.contains(cur))){ e.preventDefault(); z.focus(); }
  else if(!e.shiftKey && (cur === z || !root.contains(cur))){ e.preventDefault(); a.focus(); }
}
function focusQuiet(el){ if(!el || !el.focus) return; try{ el.focus({preventScroll:true}); }catch(_){ el.focus(); } }

/* ================= 2. Mobilmenü als Sheet ================= */
var sheetApi = null;
function initSheet(){
  var nav = document.getElementById('nav'); if(!nav) return;
  var links = nav.querySelector('.nav-links'), navi = nav.querySelector('.nav-i');
  if(!links || !navi) return;
  var cta = nav.querySelector('.nav-cta,.nav-pill');

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'fu-menu';
  btn.setAttribute('aria-label', 'Menü öffnen');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'fu-sheet');
  btn.innerHTML = '<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 2h16M1 10h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  navi.appendChild(btn);

  var scrim = document.createElement('div'); scrim.className = 'fu-scrim';
  var sheet = document.createElement('div');
  sheet.className = 'fu-sheet'; sheet.id = 'fu-sheet';
  sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Menü');
  var html = '<div class="fu-grab" aria-hidden="true"><span></span></div><ul class="fu-sheet-list">';
  [].forEach.call(links.querySelectorAll('a'), function(a){
    html += '<li><a href="' + a.getAttribute('href') + '"' + (a.getAttribute('aria-current') ? ' aria-current="page"' : '') + '>' + a.textContent + '</a></li>';
  });
  html += '</ul>';
  if(cta) html += '<a class="fu-sheet-cta' + (cta.classList.contains('nav-pill') ? ' blue' : '') + '" href="' + cta.getAttribute('href') + '">' + cta.innerHTML + '</a>';
  sheet.innerHTML = html;
  sheet.inert = true;
  document.body.appendChild(scrim); document.body.appendChild(sheet);

  var H = 400, isOpen = false, dragging = false;
  function measure(){ H = sheet.offsetHeight + 16; }
  function render(y){
    var ty = y < 0 ? -rubber(-y, H) : y;
    if(reduce() && !dragging){ sheet.style.transform = 'none'; sheet.style.opacity = Math.max(0, Math.min(1, 1 - y / H)); }
    else { sheet.style.transform = 'translate3d(0,' + ty + 'px,0)'; sheet.style.opacity = ''; }
    scrim.style.opacity = Math.max(0, Math.min(1, 1 - y / H));
  }
  var sp = new Spring(9999, render, 2);
  function show(v){ sheet.style.visibility = scrim.style.visibility = v ? 'visible' : 'hidden'; }

  function open(){
    if(isOpen) return;
    isOpen = true; show(true); sheet.inert = false; measure();
    if(!sp.raf && sp.x > H) sp.x = H;
    sp.to(0, {response: reduce() ? .25 : .38, damping: 1});
    lock(); btn.setAttribute('aria-expanded', 'true');
    focusQuiet(sheet.querySelector('a'));
  }
  function close(v, keepFocus){
    if(!isOpen) return;
    isOpen = false; measure();
    sp.to(H, {response: reduce() ? .22 : .34, damping: 1, velocity: v || 0, done: function(){ show(false); sheet.inert = true; }});
    unlock(); btn.setAttribute('aria-expanded', 'false');
    if(!keepFocus && sheet.contains(document.activeElement)) focusQuiet(btn);
  }

  btn.addEventListener('click', function(){ isOpen ? close() : open(); });
  scrim.addEventListener('click', function(){ close(); });

  /* Ziehen: folgt dem Finger 1:1, oben Gummiband, beim Loslassen entscheidet der Schwung */
  var y0 = 0, base = 0, pid = null, moved = false, tr = new Tracker();
  sheet.addEventListener('pointerdown', function(e){
    if(!isOpen || (e.pointerType === 'mouse' && e.button !== 0)) return;
    pid = e.pointerId; y0 = e.clientY; moved = false; dragging = false;
  });
  sheet.addEventListener('pointermove', function(e){
    if(e.pointerId !== pid) return;
    if(!dragging){
      if(Math.abs(e.clientY - y0) < 6) return;
      dragging = moved = true; sp.stop(); base = sp.x; tr.h = [];
      try{ sheet.setPointerCapture(pid); }catch(_){}
    }
    var y = base + (e.clientY - y0);
    sp.x = y; render(y); tr.add(y);
  });
  function release(e){
    if(e.pointerId !== pid) return;
    pid = null;
    if(!dragging) return;
    dragging = false; tr.add(sp.x);
    var v = tr.vel();
    if(sp.x + project(v) > H * .35) close(v);
    else sp.to(0, {response: .3, damping: Math.abs(v) > 300 ? .8 : 1, velocity: v});
  }
  sheet.addEventListener('pointerup', release);
  sheet.addEventListener('pointercancel', release);
  /* Nach dem Ziehen keinen Link auslösen */
  sheet.addEventListener('click', function(e){
    if(moved){ e.preventDefault(); e.stopPropagation(); moved = false; return; }
    var a = e.target.closest('a'); if(!a) return;
    var href = a.getAttribute('href') || '';
    close(0, true);
    if(href.charAt(0) === '#'){
      var t = document.querySelector(href);
      if(t){ e.preventDefault(); t.scrollIntoView({behavior: reduce() ? 'auto' : 'smooth', block: 'start'}); }
    }
  }, true);

  /* Wird das Fenster breit genug für die normale Navigation, schließt das Sheet */
  if(window.matchMedia){
    var wide = matchMedia('(min-width: 861px)');
    var onWide = function(){ if(wide.matches && isOpen) close(0, true); };
    if(wide.addEventListener) wide.addEventListener('change', onWide); else if(wide.addListener) wide.addListener(onWide);
  }

  sheetApi = { isOpen: function(){ return isOpen; }, close: close, el: sheet };
}

/* ================= 3. Fenster ================= */
var stack = [], lastTrig = null, lastTrigAt = 0;
document.addEventListener('click', function(e){
  var t = e.target.closest && e.target.closest('button,a,[onclick]');
  if(t){ lastTrig = t; lastTrigAt = performance.now(); }
}, true);

function modalState(ov){
  if(ov._fu) return ov._fu;
  var s = { ov: ov, md: ov.querySelector('.modal') || ov.firstElementChild, open: false, ret: null, s0: .92 };
  s.ps = new Spring(0, function(){ renderModal(s); }, .004);   /* Fortschritt 0…1 */
  s.ys = new Spring(0, function(){ renderModal(s); }, 2);     /* Wisch-Versatz in px */
  ov.classList.add('fu');
  attachSwipe(s);
  ov._fu = s;
  return s;
}
function renderModal(s){
  var p = Math.max(0, Math.min(1, s.ps.x)), y = s.ys.x, H = window.innerHeight;
  var away = y > 0 ? Math.max(0, 1 - y / (H * .9)) : 1;
  s.ov.style.opacity = p * away;
  var md = s.md;
  var ty = y < 0 ? -rubber(-y, H) : y;
  if(reduce()){
    md.style.transform = ty ? 'translate3d(0,' + ty + 'px,0)' : '';
    md.style.filter = ''; md.style.opacity = '';
    return;
  }
  var sc = s.s0 + (1 - s.s0) * p;
  md.style.transform = 'translate3d(0,' + ty + 'px,0) scale(' + sc.toFixed(4) + ')';
  /* Material entsteht: Unschärfe und Größe kommen gemeinsam */
  md.style.filter = p < .98 ? 'blur(' + ((1 - p) * 10).toFixed(2) + 'px)' : '';
  md.style.opacity = Math.min(1, p * 1.6);
}
function setOrigin(s, trig){
  var md = s.md;
  md.style.transform = 'none'; md.style.filter = '';
  var r = md.getBoundingClientRect();
  var t = trig && trig.getClientRects().length ? trig.getBoundingClientRect() : null;
  var onScreen = t && t.bottom > 0 && t.top < window.innerHeight;
  if(onScreen){
    md.style.transformOrigin = (t.left + t.width / 2 - r.left) + 'px ' + (t.top + t.height / 2 - r.top) + 'px';
    s.s0 = .2;
  } else {
    md.style.transformOrigin = '50% 50%';
    s.s0 = .92;
  }
}
function om(id){
  var ov = document.getElementById(id); if(!ov) return;
  var s = modalState(ov);
  var trig = (lastTrig && performance.now() - lastTrigAt < 800 && !ov.contains(lastTrig)) ? lastTrig : null;
  lastTrig = null;
  if(s.open) return;
  s.open = true; stack.push(s); lock();
  s.ret = trig || document.activeElement;
  ov.classList.add('show', 'open');
  if(s.ps.x <= .002 && !s.ps.raf){ s.ys.stop(); s.ys.x = 0; setOrigin(s, trig); }
  if(s.ys.x !== 0) s.ys.to(0, {response: .35, damping: 1});
  renderModal(s);
  s.ps.to(1, {response: reduce() ? .25 : .42, damping: 1});
  /* Ein Bild später: Kinder mit 'transition: all' werden erst dann sichtbar und fokussierbar */
  var target = s.md.querySelector('.mcl') || focusables(s.md)[0];
  focusQuiet(target);
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ if(s.open && !s.md.contains(document.activeElement)) focusQuiet(target); }); });
}
function cm(id, o){
  var ov = document.getElementById(id); if(!ov) return;
  var s = modalState(ov);
  if(!s.open) return;
  s.open = false;
  var i = stack.indexOf(s); if(i > -1) stack.splice(i, 1);
  unlock();
  var done = function(){
    if(s.open) return;
    s.ps.stop(); s.ys.stop(); s.ps.x = 0; s.ps.v = 0; s.ys.x = 0; s.ys.v = 0;
    ov.classList.remove('show', 'open');
    ov.style.opacity = '';
    s.md.style.transform = ''; s.md.style.filter = ''; s.md.style.opacity = '';
  };
  if(o && o.swipe){
    /* Weggewischt: verlässt den Bildschirm in Wischrichtung, mit dem Schwung des Fingers */
    s.ys.to(window.innerHeight * 1.05, {response: .32, damping: 1, velocity: o.v, done: done});
  } else {
    /* Geschlossen: schrumpft zurück in den Auslöser – derselbe Weg wie beim Öffnen */
    s.ps.to(0, {response: reduce() ? .22 : .34, damping: 1, done: done});
  }
  if(s.ret && document.contains(s.ret) && (ov.contains(document.activeElement) || document.activeElement === document.body)) focusQuiet(s.ret);
}
function attachSwipe(s){
  var ov = s.ov, md = s.md, sx = 0, sy = 0, base = 0, cand = false, drag = false, tr = new Tracker();
  function atTop(){ return md.scrollTop <= 0 && ov.scrollTop <= 0; }
  ov.addEventListener('touchstart', function(e){
    drag = false;
    cand = s.open && e.touches.length === 1 && md.contains(e.target) && atTop();
    if(cand){ sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
  }, {passive: true});
  ov.addEventListener('touchmove', function(e){
    if(!cand) return;
    var t = e.touches[0], dy = t.clientY - sy, dx = t.clientX - sx;
    if(!drag){
      if(Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
      if(dy > 0 && dy > Math.abs(dx) && atTop()){ drag = true; s.ys.stop(); base = s.ys.x; tr.h = []; }
      else { cand = false; return; }
    }
    e.preventDefault();
    var y = base + (t.clientY - sy);
    s.ys.x = y; renderModal(s); tr.add(y);
  }, {passive: false});
  function end(){
    cand = false;
    if(!drag) return;
    drag = false; tr.add(s.ys.x);
    var v = tr.vel(), y = s.ys.x;
    if(y + project(v) > Math.min(md.offsetHeight * .35, 220)) cm(ov.id, {swipe: true, v: v});
    else s.ys.to(0, {response: .32, damping: Math.abs(v) > 300 ? .8 : 1, velocity: v});
  }
  ov.addEventListener('touchend', end);
  ov.addEventListener('touchcancel', end);
}

/* Escape schließt nur die oberste Ebene; Tab bleibt im offenen Fenster */
window.addEventListener('keydown', function(e){
  var top = stack[stack.length - 1];
  var sheetOpen = sheetApi && sheetApi.isOpen();
  if(e.key === 'Escape'){
    if(top){ e.stopImmediatePropagation(); e.preventDefault(); cm(top.ov.id); }
    else if(sheetOpen){ e.stopImmediatePropagation(); sheetApi.close(); }
  } else if(e.key === 'Tab'){
    if(top) trap(e, top.md);
    else if(sheetOpen) trap(e, sheetApi.el);
  }
}, true);

/* Rechtstexte per Adresse öffnen (z. B. sumflow.html#impressum aus dem Changelog) */
var HASH = {'#impressum': 'ovi', '#agb': 'ova', '#widerruf': 'ovw', '#eula': 'oveula', '#datenschutzerklaerung': 'ovd'};
function fromHash(){
  var id = HASH[location.hash];
  if(id && document.getElementById(id) && document.getElementById(id).classList.contains('ov')) om(id);
}

/* ================= 4. FAQ mit Feder ================= */
function initFaq(){
  var list = document.getElementById('faqlist'); if(!list) return;
  list.classList.add('fu-faq');
  [].forEach.call(list.querySelectorAll('.fi.open .fa'), function(fa){ fa.style.height = 'auto'; });
  /* Läuft nach dem Klick-Handler der Seite, der .open umschaltet */
  list.addEventListener('click', function(e){
    var b = e.target.closest('.fq'); if(!b) return;
    var d = b.closest('.fi'), fa = d.querySelector('.fa'), inner = fa.firstElementChild;
    var open = d.classList.contains('open');
    var sp = fa._sp;
    if(!sp){ sp = fa._sp = new Spring(0, function(h){ fa.style.height = Math.max(0, h) + 'px'; }, .5); }
    if(!sp.raf){ sp.x = fa.getBoundingClientRect().height; sp.v = 0; }
    if(reduce()){
      sp.stop(); fa.style.height = open ? 'auto' : '0px';
      return;
    }
    sp.to(open ? inner.offsetHeight : 0, {response: .36, damping: 1, done: function(){
      if(d.classList.contains('open')) fa.style.height = 'auto';
    }});
  });
}

/* ================= Start ================= */
window.om = om;
window.cm = cm;
function start(){
  initSheet();
  initFaq();
  fromHash();
  window.addEventListener('hashchange', fromHash);
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
