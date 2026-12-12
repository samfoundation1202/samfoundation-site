/* Sam Foundation demo engine: scroll-scrubbed frame sequences.
   Markup:
   <section data-scrub-scene style="height:400vh">
     <div class="sticky">
       <canvas data-scrub data-src="/path/d/" data-count="136"
               data-src-m="/path/m/" data-count-m="136" data-ext="webp"
               data-from="0" data-to="1" data-fit="cover"></canvas>
     </div>
   </section>
   Frames are named 001.webp, 002.webp ... Scroll progress of the scene
   (0..1, mapped through data-from/data-to) picks the frame. Frames load
   coarse-to-fine (every 16th first) when the scene comes near, so the
   scene works right away and gets smoother while it loads. */
(function () {
  var mobileMq = matchMedia('(max-width:820px)');
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var scrubs = [];

  function pad(n) { return ('00' + n).slice(-3); }
  function clamp(v) { return Math.min(1, Math.max(0, v)); }
  function progress(el) {
    var r = el.getBoundingClientRect(), h = el.offsetHeight - innerHeight;
    return clamp(-r.top / (h || 1));
  }

  function Scrub(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d');
    this.scene = canvas.closest('[data-scrub-scene]') || canvas.parentNode;
    this.from = parseFloat(canvas.dataset.from || 0);
    this.to = parseFloat(canvas.dataset.to || 1);
    this.fit = canvas.dataset.fit || 'cover';
    this.posX = parseFloat(canvas.dataset.posX || 0.5);
    this.setSource();
    this.started = false;
    this.last = -1;
  }
  Scrub.prototype.setSource = function () {
    var d = this.c.dataset, m = mobileMq.matches && d.srcM;
    var src = m ? d.srcM : d.src;
    if (src === this.src) return;
    this.src = src;
    this.count = parseInt(m ? (d.countM || d.count) : d.count, 10);
    this.ext = d.ext || 'webp';
    this.frames = new Array(this.count);
    this.started = false;
  };
  Scrub.prototype.url = function (i) { return this.src + pad(i + 1) + '.' + this.ext; };
  Scrub.prototype.load = function () {
    if (this.started) return;
    this.started = true;
    var self = this, order = [], seen = {}, steps = [16, 8, 4, 2, 1];
    var src = this.src;
    order.push(0);
    seen[0] = 1;
    steps.forEach(function (s) {
      for (var i = 0; i < self.count; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); }
    });
    if (!seen[self.count - 1]) order.splice(1, 0, self.count - 1);
    var next = 0, active = 0, max = 6;
    function pump() {
      while (active < max && next < order.length) {
        (function (i) {
          active++;
          var img = new Image();
          img.decoding = 'async';
          img.onload = function () {
            active--;
            if (self.src !== src) return;
            self.frames[i] = img;
            self.draw(false);
            pump();
          };
          img.onerror = function () { active--; pump(); };
          img.src = self.url(i);
        })(order[next++]);
      }
    }
    pump();
  };
  Scrub.prototype.nearest = function (i) {
    if (this.frames[i]) return this.frames[i];
    for (var d = 1; d < this.count; d++) {
      if (this.frames[i - d]) return this.frames[i - d];
      if (this.frames[i + d]) return this.frames[i + d];
    }
    return null;
  };
  Scrub.prototype.size = function () {
    var dpr = Math.min(devicePixelRatio || 1, 2);
    var w = Math.round(this.c.clientWidth * dpr), h = Math.round(this.c.clientHeight * dpr);
    if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.last = -1; }
  };
  Scrub.prototype.draw = function (force) {
    var p = clamp((progress(this.scene) - this.from) / ((this.to - this.from) || 1));
    if (reduce) p = 0.6;
    var i = Math.round(p * (this.count - 1));
    var img = this.nearest(i);
    if (!img) return;
    if (!force && img === this.lastImg) return;
    this.lastImg = img;
    this.last = i;
    var cw = this.c.width, ch = this.c.height, iw = img.naturalWidth, ih = img.naturalHeight;
    var s = this.fit === 'contain' ? Math.min(cw / iw, ch / ih) : Math.max(cw / iw, ch / ih);
    var w = iw * s, h = ih * s;
    this.ctx.clearRect(0, 0, cw, ch);
    this.ctx.drawImage(img, (cw - w) * this.posX, (ch - h) / 2, w, h);
  };

  function init() {
    document.querySelectorAll('canvas[data-scrub]').forEach(function (c) { scrubs.push(new Scrub(c)); });
    if (!scrubs.length) return;
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        scrubs.forEach(function (s) { if (s.scene === e.target) s.load(); });
      });
    }, { rootMargin: '150% 0px' }) : null;
    scrubs.forEach(function (s) { s.size(); if (io) io.observe(s.scene); else s.load(); });
    var ticking = false;
    function frame() { ticking = false; scrubs.forEach(function (s) { if (s.started) s.draw(false); }); }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener('resize', function () {
      scrubs.forEach(function (s) {
        s.setSource();
        s.size();
        if (io) { io.unobserve(s.scene); io.observe(s.scene); } else s.load();
        s.draw(true);
      });
    });
    window.SFScrub = { progress: progress, list: scrubs };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
