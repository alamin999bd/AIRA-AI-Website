/**
 * AIRA AI — Neural visuals
 * ----------------------------------------------------------------------------
 * Zero-dependency SVG renderers for the hero orb, the dedicated Neural Core
 * brain and the subtle hero starfield. Everything is procedurally drawn with
 * plain SVG nodes (vector, crisp on every screen) that are animated with
 * requestAnimationFrame — no images, no libraries, no network requests.
 *
 * Why SVG instead of <canvas>: every WebView and browser paints SVG reliably
 * (including power-saving and reduced-hardware modes), it stays sharp at any
 * pixel density and it can never leave a blank hero behind.
 *
 * Public API (window.AiraNeural):
 *   setActive(index)   highlight one of the 8 agent nodes (0–7)
 *   setPaused(bool)    pause or resume all motion
 *   isPaused()         current pause state
 *   refresh()          re-measure + rebuild after layout changes
 */
(function () {
  "use strict";

  var heroCanvas = document.getElementById("hero-neural");
  var brainCanvas = document.getElementById("brain-neural");
  var stageEl = document.getElementById("brain-stage");
  var starsCanvas = document.getElementById("hero-stars");
  var stageNodes = stageEl ? Array.prototype.slice.call(stageEl.querySelectorAll(".agent-node")) : [];

  var motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var paused = !!(motionQuery && motionQuery.matches);
  var activeAgent = 0;

  var PALETTE = ["#5bdcff", "#8ee9ff", "#3f9bff", "#d9f8ff", "#3fe0ff", "#6aa8ff"];
  var SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- helpers ---------- */
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function seededRandom(seed) {
    var s = seed >>> 0;
    return function () {
      s += 0x6d2b79f5;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function fibonacciSphere(i, n) {
    var golden = Math.PI * (3 - Math.sqrt(5));
    var y = 1 - ((i + 0.5) / n) * 2;
    var r = Math.sqrt(Math.max(0, 1 - y * y));
    var theta = golden * i;
    return [Math.cos(theta) * r, y, Math.sin(theta) * r];
  }

  function $ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
    else fn();
  }

  function svgEl(name, attrs) {
    var el = document.createElementNS(SVG_NS, name);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) el.setAttribute(k, attrs[k]);
      }
    }
    return el;
  }

  function clearEl(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function f(n) { return Math.round(n * 100) / 100; }
  function o(n) { return clamp(n, 0, 1).toFixed(3); }

  function makeRadial(id, stops) {
    var g = svgEl("radialGradient", { id: id, cx: "50%", cy: "50%", r: "50%" });
    for (var i = 0; i < stops.length; i++) {
      g.appendChild(svgEl("stop", { offset: stops[i][0], "stop-color": stops[i][1], "stop-opacity": stops[i][2] }));
    }
    return g;
  }

  /* ======================================================================
     Base scene: SVG surface, ResizeObserver, visibility pause, rAF loop
     ====================================================================== */
  function Scene(canvas, options) {
    this.options = options || {};
    var mobilePerf = window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
    // Keep SVG animation lighter on entry-level phones.
    this.frameMs = mobilePerf ? Math.max(this.options.frameMs || 32, 76) : (this.options.frameMs || 32);
    this.width = 0;
    this.height = 0;
    this.visible = true;
    this.running = false;
    this.raf = 0;
    this.lastDraw = -1e9;
    this.startedAt = (window.performance && performance.now) ? performance.now() : Date.now();
    this._boundLoop = this._loop.bind(this);
    this._onResize = this.resize.bind(this);

    // Replace the (decorative) canvas with an SVG surface that inherits its class.
    var svg = svgEl("svg", {
      "class": (canvas.getAttribute("class") || "") + " neural-svg",
      "aria-hidden": "true",
      "focusable": "false",
      "preserveAspectRatio": "none"
    });
    canvas.parentNode.insertBefore(svg, canvas.nextSibling);
    canvas.hidden = true;
    this.svg = svg;
    this.canvas = svg;
    this._init();
  }

  Scene.prototype.now = function () {
    return (((window.performance && performance.now) ? performance.now() : Date.now()) - this.startedAt) / 1000;
  };

  Scene.prototype._init = function () {
    var self = this;
    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(function () { self.resize(); });
      this._ro.observe(this.svg);
    }
    window.addEventListener("resize", this._onResize, { passive: true });
    window.addEventListener("orientationchange", this._onResize, { passive: true });
    if (typeof IntersectionObserver !== "undefined") {
      this._io = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        self.visible = !!(entry && entry.isIntersecting);
        self._syncRun();
      }, { rootMargin: "120px 0px", threshold: 0.01 });
      this._io.observe(this.svg);
    }
    document.addEventListener("visibilitychange", function () { self._syncRun(); });
    this.resize();
    this._syncRun();
  };

  Scene.prototype.resize = function () {
    var rect = this.svg.getBoundingClientRect();
    var w = Math.round(rect.width);
    var h = Math.round(rect.height);
    if (!w || !h) return;
    if (w === this.width && h === this.height) {
      if (this.onResize) this.onResize(w, h);
      return;
    }
    this.width = w;
    this.height = h;
    this.svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    if (this.build) this.build(w, h);
    if (this.onResize) this.onResize(w, h);
    this.lastDraw = -1e9;
    if (paused) this.drawOnce();
  };

  Scene.prototype._syncRun = function () {
    var shouldRun = this.visible && !paused && !document.hidden && this.width > 0 && this.height > 0;
    if (shouldRun && !this.running) {
      this.running = true;
      this.lastDraw = -1e9;
      this.raf = window.requestAnimationFrame(this._boundLoop);
    } else if (!shouldRun && this.running) {
      this.running = false;
      window.cancelAnimationFrame(this.raf);
    }
  };

  Scene.prototype._loop = function (ts) {
    if (!this.running) return;
    this.raf = window.requestAnimationFrame(this._boundLoop);
    if (ts - this.lastDraw < this.frameMs - 2) return;
    this.lastDraw = ts;
    this.draw(this.now(), ts);
  };

  Scene.prototype.drawOnce = function () {
    if (!this.width || !this.height || !this.draw) return;
    this.draw(this.now(), 0);
  };

  Scene.prototype.pause = function (value) {
    this._syncRun();
    if (value) {
      this.running = false;
      window.cancelAnimationFrame(this.raf);
      this.drawOnce();
    } else {
      this._syncRun();
    }
  };

  Scene.prototype.destroy = function () {
    this.running = false;
    window.cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this._onResize);
  };

  /* ======================================================================
     Hero starfield
     ====================================================================== */
  function StarsScene(canvas) {
    this.stars = [];
    Scene.call(this, canvas, { frameMs: 40 });
  }
  StarsScene.prototype = Object.create(Scene.prototype);
  StarsScene.prototype.constructor = StarsScene;

  StarsScene.prototype.build = function (w, h) {
    var svg = this.svg;
    clearEl(svg);
    var defs = svgEl("defs");
    defs.appendChild(makeRadial("aira-stars-glow", [
      ["0", "#78e1ff", "0.6"],
      ["1", "#78e1ff", "0"]
    ]));
    svg.appendChild(defs);

    var layer = svgEl("g");
    svg.appendChild(layer);

    var count = Math.round(clamp((w * h) / 16000, 30, 96));
    var rnd = seededRandom(77);
    this.stars = [];
    for (var i = 0; i < count; i++) {
      var s = {
        x: rnd() * w,
        y: rnd() * h * 0.92,
        r: 0.5 + rnd() * 1.35,
        phase: rnd() * Math.PI * 2,
        speed: 0.5 + rnd() * 1.1,
        drift: 0.06 + rnd() * 0.16,
        tone: rnd() > 0.68 ? "#8befff" : (rnd() > 0.5 ? "#5f9bff" : "#dff5ff"),
        glow: rnd() > 0.74
      };
      if (s.glow) {
        s.glowEl = svgEl("circle", { cx: 0, cy: 0, r: f(s.r * 5.5), fill: "url(#aira-stars-glow)", opacity: "0" });
        layer.appendChild(s.glowEl);
      }
      s.el = svgEl("circle", { cx: 0, cy: 0, r: f(s.r), fill: s.tone, opacity: "0" });
      layer.appendChild(s.el);
      this.stars.push(s);
    }
  };

  StarsScene.prototype.draw = function (t) {
    var w = this.width;
    for (var i = 0; i < this.stars.length; i++) {
      var s = this.stars[i];
      var x = (s.x + t * s.drift * 6) % w;
      var y = s.y + Math.sin(t * 0.22 + s.phase) * 5;
      var a = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      s.el.setAttribute("cx", f(x));
      s.el.setAttribute("cy", f(y));
      s.el.setAttribute("opacity", o(a));
      if (s.glowEl) {
        s.glowEl.setAttribute("cx", f(x));
        s.glowEl.setAttribute("cy", f(y));
        s.glowEl.setAttribute("opacity", o(a * 0.55));
      }
    }
  };

  /* ======================================================================
     Shared 3D helpers
     ====================================================================== */
  function rotateY(p, a) {
    var c = Math.cos(a), s = Math.sin(a);
    return { x: p.x * c + p.z * s, y: p.y, z: -p.x * s + p.z * c };
  }
  function rotateX(p, a) {
    var c = Math.cos(a), s = Math.sin(a);
    return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
  }
  function project(p, cx, cy, scale, fov) {
    var persp = fov / (fov + p.z);
    return { x: cx + p.x * scale * persp, y: cy - p.y * scale * persp, z: p.z, persp: persp };
  }

  /* ======================================================================
     Hero neural orb
     ====================================================================== */
  function OrbScene(canvas) {
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.sphere = [];
    this.inner = [];
    this.rings = [];
    this.edges = [];
    this.pulses = [];
    this._bindPointer();
    Scene.call(this, canvas, { frameMs: 32 });
  }
  OrbScene.prototype = Object.create(Scene.prototype);
  OrbScene.prototype.constructor = OrbScene;

  OrbScene.prototype._bindPointer = function () {
    var self = this;
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var rect = self.canvas.getBoundingClientRect();
      if (!rect.width) return;
      var nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
      var ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
      self.pointer.tx = clamp(nx, -1, 1) * 0.55;
      self.pointer.ty = clamp(ny, -1, 1) * 0.42;
    }, { passive: true });
    document.addEventListener("pointerleave", function () { self.pointer.tx = 0; self.pointer.ty = 0; });
  };

  OrbScene.prototype.build = function (w, h) {
    var compact = w < 440;
    var sphereCount = compact ? 120 : 190;
    var innerCount = compact ? 36 : 54;
    var ringCount = compact ? 18 : 26;
    var rnd = seededRandom(2025);
    var i, j;

    this.sphere = [];
    for (i = 0; i < sphereCount; i++) {
      var fp = fibonacciSphere(i, sphereCount);
      var jitter = 0.94 + rnd() * 0.1;
      this.sphere.push({
        x: fp[0] * jitter, y: fp[1] * jitter, z: fp[2] * jitter,
        size: 0.9 + rnd() * 1.5,
        phase: rnd() * Math.PI * 2,
        speed: 0.7 + rnd() * 1.6,
        color: PALETTE[Math.floor(rnd() * PALETTE.length)],
        bright: rnd() > 0.8
      });
    }
    this.inner = [];
    for (i = 0; i < innerCount; i++) {
      var u = fibonacciSphere(i, innerCount);
      var rad = 0.18 + rnd() * 0.5;
      this.inner.push({
        x: u[0] * rad, y: u[1] * rad, z: u[2] * rad,
        size: 0.75 + rnd() * 1.1,
        phase: rnd() * Math.PI * 2,
        speed: 0.8 + rnd() * 1.4,
        color: rnd() > 0.5 ? "#3fe0ff" : "#5c9dff"
      });
    }

    // Three tilted rings of orbiting particles
    this.rings = [];
    var ringSpecs = [
      { r: 1.26, tiltX: 1.2, tiltZ: -0.38, spin: 0.2 },
      { r: 1.16, tiltX: 1.15, tiltZ: 0.62, spin: -0.16 },
      { r: 1.36, tiltX: 1.34, tiltZ: 0.06, spin: 0.1 }
    ];
    for (i = 0; i < ringSpecs.length; i++) {
      var spec = ringSpecs[i];
      var pts = [];
      var n = ringCount - (i === 2 ? 4 : 0);
      for (j = 0; j < n; j++) {
        var ang = (j / n) * Math.PI * 2;
        var p0 = { x: Math.cos(ang) * spec.r, y: 0, z: Math.sin(ang) * spec.r };
        var p1 = rotateX(p0, spec.tiltX);
        var p2 = {
          x: p1.x * Math.cos(spec.tiltZ) - p1.y * Math.sin(spec.tiltZ),
          y: p1.x * Math.sin(spec.tiltZ) + p1.y * Math.cos(spec.tiltZ),
          z: p1.z
        };
        pts.push({
          x: p2.x, y: p2.y, z: p2.z,
          size: 0.8 + rnd() * 1.2,
          color: i === 0 ? "#8befff" : (i === 1 ? "#5bdcff" : "#4f96ff"),
          leading: j === 0
        });
      }
      this.rings.push({ pts: pts, spin: spec.spin, phase: i * 1.3 });
    }

    // Nearest-neighbour edges on the sphere (computed once per size)
    this.edges = [];
    var seen = {};
    for (i = 0; i < this.sphere.length; i++) {
      var best = -1, bestD = 1e9, second = -1, secondD = 1e9;
      var a = this.sphere[i];
      for (j = 0; j < this.sphere.length; j++) {
        if (i === j) continue;
        var b = this.sphere[j];
        var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
        var d = dx * dx + dy * dy + dz * dz;
        if (d < bestD) { second = best; secondD = bestD; best = j; bestD = d; }
        else if (d < secondD) { second = j; secondD = d; }
      }
      var candidates = [best];
      if ((i % 3 === 0) && second >= 0 && secondD < 0.16) candidates.push(second);
      for (j = 0; j < candidates.length; j++) {
        var k = candidates[j];
        if (k < 0) continue;
        var key = i < k ? i + "-" + k : k + "-" + i;
        if (!seen[key]) { seen[key] = true; this.edges.push([i, k]); }
      }
    }

    // Travelling pulses along a handful of edges
    this.pulses = [];
    for (i = 0; i < 7 && this.edges.length; i++) {
      var pick = this.edges[Math.floor(rnd() * this.edges.length)];
      this.pulses.push({ edge: pick, phase: rnd(), speed: 0.22 + rnd() * 0.3, reverse: rnd() > 0.5 });
    }

    /* ---------- DOM ---------- */
    var svg = this.svg;
    clearEl(svg);
    var defs = svgEl("defs");
    defs.appendChild(makeRadial("aira-orb-glow", [
      ["0", "#3fe0ff", "0.24"],
      ["0.42", "#2f7dff", "0.12"],
      ["1", "#2f7dff", "0"]
    ]));
    defs.appendChild(makeRadial("aira-core-glow", [
      ["0", "#f0feff", "0.95"],
      ["0.3", "#6ee8ff", "0.6"],
      ["1", "#3fe0ff", "0"]
    ]));
    defs.appendChild(makeRadial("aira-pulse-glow", [
      ["0", "#dcfcff", "0.9"],
      ["0.35", "#3fe0ff", "0.45"],
      ["1", "#3fe0ff", "0"]
    ]));
    svg.appendChild(defs);

    // Ambient glow
    this.ambientEl = svgEl("circle", { cx: w / 2, cy: h * 0.5, r: Math.min(w, h) * 0.46, fill: "url(#aira-orb-glow)", opacity: "1" });
    svg.appendChild(this.ambientEl);

    // Orbit outlines
    var ringLineLayer = svgEl("g", { fill: "none", stroke: "#6ecdff", "stroke-opacity": "0.17", "stroke-width": "1" });
    svg.appendChild(ringLineLayer);
    this.ringLineEls = [];
    for (i = 0; i < this.rings.length; i++) {
      var rl = svgEl("path", { d: "", "stroke-linejoin": "round" });
      ringLineLayer.appendChild(rl);
      this.ringLineEls.push(rl);
    }

    // Edges
    var edgeLayer = svgEl("g", { stroke: "#5cbeff", "stroke-linecap": "round" });
    svg.appendChild(edgeLayer);
    this.edgeEls = [];
    for (i = 0; i < this.edges.length; i++) {
      var ln = svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 0, "stroke-width": "0.8", opacity: "0" });
      edgeLayer.appendChild(ln);
      this.edgeEls.push(ln);
    }

    // Sphere nodes (+ soft halo for the brightest ones)
    var sphereLayer = svgEl("g");
    svg.appendChild(sphereLayer);
    this.sphereEls = [];
    for (i = 0; i < this.sphere.length; i++) {
      var q = this.sphere[i];
      var halo = null;
      if (q.bright) {
        halo = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: q.color, opacity: "0" });
        sphereLayer.appendChild(halo);
      }
      var dot = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: q.color, opacity: "0" });
      sphereLayer.appendChild(dot);
      this.sphereEls.push({ el: dot, halo: halo });
    }

    // Inner micro-core particles
    var innerLayer = svgEl("g");
    svg.appendChild(innerLayer);
    this.innerEls = [];
    for (i = 0; i < this.inner.length; i++) {
      var idot = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: this.inner[i].color, opacity: "0" });
      innerLayer.appendChild(idot);
      this.innerEls.push(idot);
    }

    // Ring particles
    var ringDotLayer = svgEl("g");
    svg.appendChild(ringDotLayer);
    this.ringDotEls = [];
    for (i = 0; i < this.rings.length; i++) {
      var arr = [];
      for (j = 0; j < this.rings[i].pts.length; j++) {
        var rp = this.rings[i].pts[j];
        var rd = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: rp.leading ? "#e2fcff" : rp.color, opacity: "0" });
        ringDotLayer.appendChild(rd);
        arr.push(rd);
      }
      this.ringDotEls.push(arr);
    }

    // Travelling pulses
    var pulseLayer = svgEl("g");
    svg.appendChild(pulseLayer);
    this.pulseEls = [];
    for (i = 0; i < this.pulses.length; i++) {
      var hc = svgEl("circle", { cx: 0, cy: 0, r: 11, fill: "url(#aira-pulse-glow)", opacity: "0" });
      var cc = svgEl("circle", { cx: 0, cy: 0, r: 1.8, fill: "#f2feff", opacity: "0" });
      pulseLayer.appendChild(hc);
      pulseLayer.appendChild(cc);
      this.pulseEls.push({ halo: hc, core: cc });
    }

    // Core star
    var coreLayer = svgEl("g");
    svg.appendChild(coreLayer);
    this.coreGlowEl = svgEl("circle", { cx: w / 2, cy: h * 0.5, r: 34, fill: "url(#aira-core-glow)", opacity: "0.95" });
    this.coreStarEl = svgEl("circle", { cx: w / 2, cy: h * 0.5, r: 2.8, fill: "#ffffff", opacity: "1" });
    coreLayer.appendChild(this.coreGlowEl);
    coreLayer.appendChild(this.coreStarEl);

    // Reusable projection buffers
    this._px = new Float64Array(this.sphere.length);
    this._py = new Float64Array(this.sphere.length);
    this._pz = new Float64Array(this.sphere.length);
    this._pp = new Float64Array(this.sphere.length);
  };

  OrbScene.prototype.draw = function (t) {
    if (!this.sphere.length) return;
    var w = this.width, h = this.height;
    var pointer = this.pointer;
    pointer.x += (pointer.tx - pointer.x) * 0.04;
    pointer.y += (pointer.ty - pointer.y) * 0.04;

    var cx = w / 2, cy = h * 0.5;
    var scale = Math.min(w, h) * 0.285;
    var rotY = t * 0.22 + pointer.x;
    var rotX = -0.34 + Math.sin(t * 0.16) * 0.12 + pointer.y;
    var fov = 2.7;

    // Ambient glow breathing
    this.ambientEl.setAttribute("opacity", o(0.84 + 0.16 * Math.sin(t * 1.2)));

    var i, j, p, q;
    var px = this._px, py = this._py, pz = this._pz, pp = this._pp;

    for (i = 0; i < this.sphere.length; i++) {
      p = rotateX(rotateY(this.sphere[i], rotY), rotX);
      var persp = fov / (fov + p.z);
      px[i] = cx + p.x * scale * persp;
      py[i] = cy - p.y * scale * persp;
      pz[i] = p.z;
      pp[i] = persp;
    }

    // Synapse edges
    for (i = 0; i < this.edges.length; i++) {
      var e = this.edges[i];
      var el = this.edgeEls[i];
      var za = pz[e[0]], zb = pz[e[1]];
      if (za > 0.45 && zb > 0.45) { el.setAttribute("opacity", "0"); continue; }
      var front = clamp(1 - (za + zb) * 0.5, 0, 1);
      el.setAttribute("x1", f(px[e[0]])); el.setAttribute("y1", f(py[e[0]]));
      el.setAttribute("x2", f(px[e[1]])); el.setAttribute("y2", f(py[e[1]]));
      el.setAttribute("opacity", o(0.1 + front * 0.42));
      el.setAttribute("stroke-width", f(0.7 + front * 0.45));
    }

    // Sphere nodes
    for (i = 0; i < this.sphere.length; i++) {
      q = this.sphere[i];
      var se = this.sphereEls[i];
      if (pz[i] > 0.35) {
        se.el.setAttribute("opacity", "0");
        if (se.halo) se.halo.setAttribute("opacity", "0");
        continue;
      }
      var frontness = clamp(1 - (pz[i] + 1) * 0.5, 0, 1);
      var twinkle = 0.72 + 0.28 * Math.sin(t * q.speed + q.phase);
      var radius = q.size * pp[i] * (0.62 + frontness * 0.55);
      se.el.setAttribute("cx", f(px[i]));
      se.el.setAttribute("cy", f(py[i]));
      se.el.setAttribute("r", f(radius));
      se.el.setAttribute("opacity", o((0.2 + frontness * 0.72) * twinkle));
      if (se.halo) {
        se.halo.setAttribute("cx", f(px[i]));
        se.halo.setAttribute("cy", f(py[i]));
        se.halo.setAttribute("r", f(radius * 3.2));
        se.halo.setAttribute("opacity", o(0.1 + frontness * 0.2));
      }
    }

    // Inner micro-core particles
    for (i = 0; i < this.inner.length; i++) {
      var src = this.inner[i];
      var ip = rotateX(rotateY(src, rotY * 1.6), rotX);
      var ie = this.innerEls[i];
      if (ip.z > 0.3) { ie.setAttribute("opacity", "0"); continue; }
      var ipersp = fov / (fov + ip.z);
      var ia = 0.18 + (0.5 + 0.5 * Math.sin(t * src.speed + src.phase)) * 0.42;
      ie.setAttribute("cx", f(cx + ip.x * scale * ipersp));
      ie.setAttribute("cy", f(cy - ip.y * scale * ipersp));
      ie.setAttribute("r", f(src.size * ipersp * 0.95));
      ie.setAttribute("opacity", o(ia));
    }

    // Orbit rings + their particles
    for (i = 0; i < this.rings.length; i++) {
      var ring = this.rings[i];
      var d = "";
      var tmp = [];
      for (j = 0; j < ring.pts.length; j++) {
        var rp = rotateX(rotateY(ring.pts[j], rotY * 1.15 + ring.phase + t * ring.spin), rotX);
        var rpp = fov / (fov + rp.z);
        var rx = cx + rp.x * scale * rpp, ry = cy - rp.y * scale * rpp;
        d += (j === 0 ? "M" : "L") + f(rx) + " " + f(ry);
        tmp.push({ x: rx, y: ry, z: rp.z, persp: rpp, src: ring.pts[j] });
      }
      this.ringLineEls[i].setAttribute("d", d + "Z");
      for (j = 0; j < tmp.length; j++) {
        var tq = tmp[j];
        var rde = this.ringDotEls[i][j];
        if (tq.z > 0.28) { rde.setAttribute("opacity", "0"); continue; }
        var rf = clamp(1 - (tq.z + 0.4) * 0.8, 0, 1);
        rde.setAttribute("cx", f(tq.x));
        rde.setAttribute("cy", f(tq.y));
        rde.setAttribute("r", f(tq.src.size * tq.persp * (tq.src.leading ? 1.7 : 1)));
        rde.setAttribute("opacity", o(0.3 + rf * 0.65));
      }
    }

    // Travelling signal pulses along edges
    for (i = 0; i < this.pulses.length; i++) {
      var pulse = this.pulses[i];
      var pe = this.pulseEls[i];
      var ia2 = pulse.edge[0], ib2 = pulse.edge[1];
      if (pz[ia2] > 0.42 || pz[ib2] > 0.42) {
        pe.halo.setAttribute("opacity", "0"); pe.core.setAttribute("opacity", "0");
        continue;
      }
      var u2 = (t * pulse.speed + pulse.phase) % 1;
      if (pulse.reverse) u2 = 1 - u2;
      var ux = px[ia2] + (px[ib2] - px[ia2]) * u2;
      var uy = py[ia2] + (py[ib2] - py[ia2]) * u2;
      pe.halo.setAttribute("cx", f(ux)); pe.halo.setAttribute("cy", f(uy)); pe.halo.setAttribute("opacity", "1");
      pe.core.setAttribute("cx", f(ux)); pe.core.setAttribute("cy", f(uy)); pe.core.setAttribute("opacity", "1");
    }

    // Bright core star
    var corePulse = 0.5 + 0.5 * Math.sin(t * 1.6);
    this.coreGlowEl.setAttribute("r", f(28 + corePulse * 9));
    this.coreGlowEl.setAttribute("opacity", o(0.8 + corePulse * 0.2));
    this.coreStarEl.setAttribute("r", f(2.4 + corePulse * 0.7));
  };

  /* ======================================================================
     Neural Core brain
     ====================================================================== */
  function BrainScene(canvas) {
    this.pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    this.points = [];
    this.edges = [];
    this.pulses = [];
    this.targets = null;
    this._build();
    this._bindPointer();
    Scene.call(this, canvas, { frameMs: 34 });
  }
  BrainScene.prototype = Object.create(Scene.prototype);
  BrainScene.prototype.constructor = BrainScene;

  BrainScene.prototype._build = function () {
    var rnd = seededRandom(8067);
    var pts = [];
    var lobes = 124, cere = 20, stem = 10;
    var total = (lobes * 2) + (cere * 2) + stem;
    var i, j, side;

    function addPoint(x, y, z, kind, baseSize) {
      // Vertical shift so the full shape (brain + stem) sits balanced on the core.
      pts.push({
        x: x, y: y + 0.06, z: z,
        kind: kind,
        size: baseSize * (0.75 + rnd() * 0.95),
        phase: rnd() * Math.PI * 2,
        speed: 0.6 + rnd() * 1.7,
        color: PALETTE[Math.floor(rnd() * PALETTE.length)],
        bright: rnd() > 0.84
      });
    }

    // Two cerebral hemispheres
    for (side = -1; side <= 1; side += 2) {
      for (i = 0; i < lobes; i++) {
        var fp = fibonacciSphere(i + (side > 0 ? 0.37 : 0), lobes);
        var px = fp[0], py = fp[1], pz = fp[2];
        var x = side * 0.19 + px * 0.36;
        var ix = side * x;
        // Flatten the inner face to create the longitudinal fissure
        if (ix < 0.055) ix = 0.055 + (0.055 - ix) * 0.32;
        x = side * ix;
        var y = py * 0.46;
        // Flatten and tuck the lower temporal area
        if (y < -0.2) y = -0.2 + (y + 0.2) * 0.7;
        // Gentle cortical folds
        var fold = Math.sin(x * 9 + y * 7 + side) * 0.012 + Math.cos(pz * 8 - y * 5) * 0.01;
        x += fold * Math.cos(pz * 2.1);
        y += fold;
        var z = pz * 0.42 - 0.025 + Math.cos(x * 4) * 0.015;
        addPoint(x, y, z, "lobe", 1.35);
      }

      // Cerebellum — two smaller lobes low at the back
      for (i = 0; i < cere; i++) {
        var c = fibonacciSphere(i + 0.5, cere);
        addPoint(
          side * (0.165 + c[0] * 0.165),
          -0.335 + c[1] * 0.105,
          -0.26 + c[2] * 0.15,
          "cere",
          1.25
        );
      }
    }

    // Brain stem
    for (i = 0; i < stem; i++) {
      var s = fibonacciSphere(i + 0.25, stem);
      addPoint(s[0] * 0.055, -0.46 + s[1] * 0.15, -0.14 + s[2] * 0.065, "stem", 1.15);
    }
    this.points = pts;
    this.totalPoints = total;

    // Precompute k-nearest edges inside each kind
    this.edges = [];
    var seen = {};
    for (i = 0; i < pts.length; i++) {
      var a = pts[i];
      var best = -1, bestD = 1e9, second = -1, secondD = 1e9;
      for (j = 0; j < pts.length; j++) {
        if (i === j) continue;
        var b = pts[j];
        if (b.kind !== a.kind) continue;
        var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;
        var d = dx * dx + dy * dy + dz * dz;
        if (d < bestD) { second = best; secondD = bestD; best = j; bestD = d; }
        else if (d < secondD) { second = j; secondD = d; }
      }
      var list = [best];
      if (i % 4 === 0 && second >= 0 && secondD < 0.06) list.push(second);
      for (j = 0; j < list.length; j++) {
        var k = list[j];
        if (k < 0) continue;
        var key = i < k ? i + "-" + k : k + "-" + i;
        if (!seen[key]) { seen[key] = true; this.edges.push([i, k]); }
      }
    }

    // Synapse pulses
    this.pulses = [];
    for (i = 0; i < 12 && this.edges.length; i++) {
      var pick = this.edges[Math.floor(rnd() * this.edges.length)];
      this.pulses.push({ edge: pick, phase: rnd(), speed: 0.18 + rnd() * 0.26 });
    }
  };

  BrainScene.prototype._bindPointer = function () {
    var self = this;
    if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;
    window.addEventListener("pointermove", function (e) {
      self.pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      self.pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    document.addEventListener("pointerleave", function () { self.pointer.tx = 0; self.pointer.ty = 0; });
  };

  BrainScene.prototype._measureTargets = function () {
    if (!stageEl || !stageNodes.length) { this.targets = null; return; }
    var first = stageNodes[0];
    if (window.getComputedStyle(first).position !== "absolute") { this.targets = null; return; }
    var sr = stageEl.getBoundingClientRect();
    var targets = [];
    for (var i = 0; i < stageNodes.length; i++) {
      var r = stageNodes[i].getBoundingClientRect();
      targets.push({ x: r.left + r.width / 2 - sr.left, y: r.top + r.height / 2 - sr.top });
    }
    this.targets = targets;
  };

  BrainScene.prototype.build = function (w, h) {
    var svg = this.svg;
    clearEl(svg);
    var i, j;
    var defs = svgEl("defs");
    defs.appendChild(makeRadial("aira-brain-glow", [
      ["0", "#3fe0ff", "0.22"],
      ["0.46", "#2f7dff", "0.1"],
      ["1", "#2f7dff", "0"]
    ]));
    defs.appendChild(makeRadial("aira-brain-core", [
      ["0", "#a0f0ff", "0.55"],
      ["1", "#3fe0ff", "0"]
    ]));
    defs.appendChild(makeRadial("aira-brain-pulse", [
      ["0", "#ebfdff", "0.9"],
      ["0.4", "#3fe0ff", "0.42"],
      ["1", "#3fe0ff", "0"]
    ]));
    svg.appendChild(defs);

    // Core atmosphere
    this.ambientEl = svgEl("circle", { cx: w / 2, cy: h * 0.492, r: 100, fill: "url(#aira-brain-glow)", opacity: "1" });
    svg.appendChild(this.ambientEl);

    // Slowly rotating orbital ellipses
    this.orbitEls = [];
    var orbitSpecs = [
      { rx: 1.65, ry: 0.56, stroke: "#5cc8ff", "stroke-opacity": "0.16", dash: "3 8" },
      { rx: 1.35, ry: 0.72, stroke: "#5ca0ff", "stroke-opacity": "0.13", dash: "" }
    ];
    for (i = 0; i < orbitSpecs.length; i++) {
      var os = orbitSpecs[i];
      var oe = svgEl("ellipse", {
        cx: 0, cy: 0, rx: 0, ry: 0, fill: "none", stroke: os.stroke,
        "stroke-opacity": os["stroke-opacity"], "stroke-width": "1"
      });
      if (os.dash) oe.setAttribute("stroke-dasharray", os.dash);
      svg.appendChild(oe);
      this.orbitEls.push(oe);
    }

    // Agent beams (only used on the desktop stage layout)
    this.beamLayer = svgEl("g");
    svg.appendChild(this.beamLayer);
    this.beamEls = [];
    for (i = 0; i < 8; i++) {
      var path = svgEl("path", { d: "", fill: "none", "stroke-linecap": "round", opacity: "0.22", "stroke-width": "0.9" });
      var haloA = svgEl("circle", { cx: 0, cy: 0, r: 6, fill: "url(#aira-brain-pulse)", opacity: "0" });
      var haloB = svgEl("circle", { cx: 0, cy: 0, r: 6, fill: "url(#aira-brain-pulse)", opacity: "0" });
      var ringEl = svgEl("circle", { cx: 0, cy: 0, r: 10, fill: "none", stroke: "#5cbeff", "stroke-opacity": "0.16", "stroke-width": "0.8" });
      this.beamLayer.appendChild(path);
      this.beamLayer.appendChild(ringEl);
      this.beamLayer.appendChild(haloA);
      this.beamLayer.appendChild(haloB);
      this.beamEls.push({ path: path, haloA: haloA, haloB: haloB, ring: ringEl });
    }

    // Neural edges
    var edgeLayer = svgEl("g", { stroke: "#56b0ff", "stroke-linecap": "round" });
    svg.appendChild(edgeLayer);
    this.edgeEls = [];
    for (i = 0; i < this.edges.length; i++) {
      var ln = svgEl("line", { x1: 0, y1: 0, x2: 0, y2: 0, "stroke-width": "0.7", opacity: "0" });
      edgeLayer.appendChild(ln);
      this.edgeEls.push(ln);
    }

    // Points (+ halo for bright ones)
    var pointLayer = svgEl("g");
    svg.appendChild(pointLayer);
    this.pointEls = [];
    for (i = 0; i < this.points.length; i++) {
      var q = this.points[i];
      var halo = null;
      if (q.bright) {
        halo = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: q.color, opacity: "0" });
        pointLayer.appendChild(halo);
      }
      var dot = svgEl("circle", { cx: 0, cy: 0, r: 0, fill: q.color, opacity: "0" });
      pointLayer.appendChild(dot);
      this.pointEls.push({ el: dot, halo: halo });
    }

    // Travelling synapse pulses
    var pulseLayer = svgEl("g");
    svg.appendChild(pulseLayer);
    this.pulseEls = [];
    for (i = 0; i < this.pulses.length; i++) {
      var pc = svgEl("circle", { cx: 0, cy: 0, r: 8, fill: "url(#aira-brain-pulse)", opacity: "0" });
      pulseLayer.appendChild(pc);
      this.pulseEls.push(pc);
    }

    // Expanding core rings
    var ringLayer = svgEl("g", { fill: "none", stroke: "#5cdcff", "stroke-width": "1" });
    svg.appendChild(ringLayer);
    this.expandEls = [];
    for (i = 0; i < 2; i++) {
      var er = svgEl("circle", { cx: 0, cy: 0, r: 0, opacity: "0" });
      ringLayer.appendChild(er);
      this.expandEls.push(er);
    }

    // Core glow behind the HTML badge
    this.coreGlowEl = svgEl("circle", { cx: w / 2, cy: h * 0.492, r: 46, fill: "url(#aira-brain-core)", opacity: "0.9" });
    svg.appendChild(this.coreGlowEl);

    // Reusable projection buffers
    this._px = new Float64Array(this.points.length);
    this._py = new Float64Array(this.points.length);
    this._pz = new Float64Array(this.points.length);
    this._pp = new Float64Array(this.points.length);
  };

  BrainScene.prototype.onResize = function (w, h) {
    this._measureTargets();
  };

  BrainScene.prototype.draw = function (t) {
    if (!this.points.length || !this._px) return;
    var w = this.width, h = this.height;
    var pointer = this.pointer;
    pointer.x += (pointer.tx - pointer.x) * 0.035;
    pointer.y += (pointer.ty - pointer.y) * 0.035;

    var compact = w < 520;
    var targets = this.targets;
    var mobileLayout = !targets;
    var cx = w / 2;
    var cy = h * 0.492;
    var scale = compact ? Math.min(w * 0.46, h * 0.46) : Math.min(w * 0.42, h * 0.4);
    var fov = 2.9;

    var rotY = Math.sin(t * 0.11) * 0.52 + 0.18 + pointer.x * 0.26;
    var rotX = -0.2 + Math.sin(t * 0.07 + 0.8) * 0.07 + pointer.y * 0.14;

    // Core atmosphere
    var coreR = scale * 0.82;
    this.ambientEl.setAttribute("cx", f(cx));
    this.ambientEl.setAttribute("cy", f(cy));
    this.ambientEl.setAttribute("r", f(coreR));
    this.ambientEl.setAttribute("opacity", o(0.86 + 0.14 * Math.sin(t * 1.1)));

    // Orbital ellipses
    var orbitAngles = [-0.42 + Math.sin(t * 0.08) * 0.08, 0.55 + Math.sin(t * 0.08 + 1) * 0.08];
    for (var r = 0; r < 2; r++) {
      var oe = this.orbitEls[r];
      oe.setAttribute("cx", f(cx));
      oe.setAttribute("cy", f(cy));
      oe.setAttribute("rx", f(scale * (r === 0 ? 1.65 : 1.35)));
      oe.setAttribute("ry", f(scale * (r === 0 ? 0.56 : 0.72)));
      oe.setAttribute("transform", "rotate(" + f(orbitAngles[r] * 180 / Math.PI) + " " + f(cx) + " " + f(cy) + ")");
    }

    // Agent beams (desktop stage layout only)
    this.beamLayer.setAttribute("display", targets ? "inline" : "none");
    if (targets) {
      for (var b = 0; b < targets.length && b < 8; b++) {
        var tg = targets[b];
        var be = this.beamEls[b];
        var active = b === activeAgent;
        var dx = tg.x - cx, dy = tg.y - cy;
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var bend = (b % 2 === 0 ? 1 : -1) * (10 + (b % 3) * 5) * (len / 260);
        var mx = (cx + tg.x) / 2 - (dy / len) * bend;
        var my = (cy + tg.y) / 2 + (dx / len) * bend;

        be.path.setAttribute("d", "M" + f(cx) + " " + f(cy) + "Q" + f(mx) + " " + f(my) + " " + f(tg.x) + " " + f(tg.y));
        be.path.setAttribute("stroke", active ? "#a9f2ff" : "#5cc8ff");
        be.path.setAttribute("stroke-opacity", active ? "0.82" : "0.24");
        be.path.setAttribute("stroke-width", active ? "1.6" : "0.9");

        // Two pulses travel along the active beam, one along the others.
        for (var k = 0; k < 2; k++) {
          var he = k === 0 ? be.haloA : be.haloB;
          if (k === 1 && !active) { he.setAttribute("opacity", "0"); continue; }
          var u = (t * (active ? 0.42 : 0.26) + b * 0.13 + k * 0.5) % 1;
          var qx = (1 - u) * (1 - u) * cx + 2 * (1 - u) * u * mx + u * u * tg.x;
          var qy = (1 - u) * (1 - u) * cy + 2 * (1 - u) * u * my + u * u * tg.y;
          var pa = (0.35 + 0.65 * Math.sin(u * Math.PI)) * (active ? 1 : 0.55);
          he.setAttribute("cx", f(qx));
          he.setAttribute("cy", f(qy));
          he.setAttribute("r", active ? "10" : "7");
          he.setAttribute("opacity", o(pa));
        }

        // Endpoint ring around the agent node
        be.ring.setAttribute("cx", f(tg.x));
        be.ring.setAttribute("cy", f(tg.y));
        be.ring.setAttribute("r", active ? "17" : "11");
        be.ring.setAttribute("stroke", active ? "#a9f2ff" : "#5cbeff");
        be.ring.setAttribute("stroke-opacity", active ? "0.7" : "0.18");
        be.ring.setAttribute("stroke-width", active ? "1.4" : "0.8");
      }
    }

    // Project brain points
    var i, j, p, src;
    var px = this._px, py = this._py, pz = this._pz, pp = this._pp;
    for (i = 0; i < this.points.length; i++) {
      src = this.points[i];
      p = rotateX(rotateY(src, rotY), rotX);
      var persp = fov / (fov + p.z);
      px[i] = cx + p.x * scale * persp;
      py[i] = cy - p.y * scale * persp;
      pz[i] = p.z;
      pp[i] = persp;
    }

    // Neural edges
    for (i = 0; i < this.edges.length; i++) {
      var e = this.edges[i];
      var el = this.edgeEls[i];
      var front = clamp(1 - (pz[e[0]] + pz[e[1]]) * 0.5, 0, 1);
      if (front < 0.2) { el.setAttribute("opacity", "0"); continue; }
      el.setAttribute("x1", f(px[e[0]])); el.setAttribute("y1", f(py[e[0]]));
      el.setAttribute("x2", f(px[e[1]])); el.setAttribute("y2", f(py[e[1]]));
      el.setAttribute("opacity", o(0.08 + front * 0.3));
      el.setAttribute("stroke-width", f(0.55 + front * 0.4));
    }

    // Points
    for (i = 0; i < this.points.length; i++) {
      src = this.points[i];
      var pe = this.pointEls[i];
      var frontness = clamp(1 - (pz[i] + 0.7) * 0.82, 0, 1);
      var twinkle = 0.74 + 0.26 * Math.sin(t * src.speed + src.phase);
      var radius = Math.max(0.5, src.size * pp[i] * (0.55 + frontness * 0.62));
      pe.el.setAttribute("cx", f(px[i]));
      pe.el.setAttribute("cy", f(py[i]));
      pe.el.setAttribute("r", f(radius));
      pe.el.setAttribute("opacity", o((0.14 + frontness * 0.78) * twinkle));
      if (pe.halo) {
        pe.halo.setAttribute("cx", f(px[i]));
        pe.halo.setAttribute("cy", f(py[i]));
        pe.halo.setAttribute("r", f(radius * 3.4));
        pe.halo.setAttribute("opacity", o(0.08 + frontness * 0.22));
      }
    }

    // Travelling synapse pulses
    for (i = 0; i < this.pulses.length; i++) {
      var pulse = this.pulses[i];
      var ea = pulse.edge[0], eb = pulse.edge[1];
      var pce = this.pulseEls[i];
      if (pz[ea] > 0.32 || pz[eb] > 0.32) { pce.setAttribute("opacity", "0"); continue; }
      var u2 = (t * pulse.speed + pulse.phase) % 1;
      var ux = px[ea] + (px[eb] - px[ea]) * u2;
      var uy = py[ea] + (py[eb] - py[ea]) * u2;
      var fade = Math.sin(u2 * Math.PI);
      pce.setAttribute("cx", f(ux));
      pce.setAttribute("cy", f(uy));
      pce.setAttribute("r", mobileLayout ? "8" : "10");
      pce.setAttribute("opacity", o(0.25 + fade * 0.75));
    }

    // Expanding core rings
    for (var ring = 0; ring < 2; ring++) {
      var prog = (t * 0.22 + ring * 0.5) % 1;
      var re = this.expandEls[ring];
      re.setAttribute("cx", f(cx));
      re.setAttribute("cy", f(cy));
      re.setAttribute("r", f(scale * (0.2 + prog * 0.95)));
      re.setAttribute("opacity", o((1 - prog) * 0.34));
    }

    // Core glow behind the HTML badge
    var corePulse = 0.5 + 0.5 * Math.sin(t * 1.5);
    this.coreGlowEl.setAttribute("cx", f(cx));
    this.coreGlowEl.setAttribute("cy", f(cy));
    this.coreGlowEl.setAttribute("r", f(46 + corePulse * 8));
    this.coreGlowEl.setAttribute("opacity", o(0.78 + corePulse * 0.22));
  };

  /* ======================================================================
     Boot
     ====================================================================== */
  var scenes = [];
  var starsScene, orbScene, brainScene;

  $ready(function () {
    try {
      var mobilePerf = window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
      // Skip the decorative starfield on small screens.
      if (starsCanvas && !mobilePerf) { starsScene = new StarsScene(starsCanvas); scenes.push(starsScene); }
      if (heroCanvas) { orbScene = new OrbScene(heroCanvas); scenes.push(orbScene); }
      // Defer the large Neural Core SVG graph until it approaches the viewport.
      function mountBrain() {
        if (!brainCanvas || brainScene) return;
        try {
          brainScene = new BrainScene(brainCanvas);
          scenes.push(brainScene);
          if (paused) brainScene.drawOnce();
        } catch (err) {
          if (window.console && console.warn) console.warn("AIRA Neural Core unavailable:", err);
        }
      }
      if (brainCanvas && "IntersectionObserver" in window) {
        var brainLoader = new IntersectionObserver(function (entries) {
          if (entries.some(function (entry) { return entry.isIntersecting; })) {
            brainLoader.disconnect();
            mountBrain();
          }
        }, { rootMargin: "220px 0px", threshold: 0.01 });
        brainLoader.observe(brainCanvas);
      } else if (brainCanvas) {
        mountBrain();
      }
    } catch (err) {
      // Visuals are decorative; never let a rendering issue break the page.
      if (window.console && console.warn) console.warn("AIRA Neural visuals unavailable:", err);
    }
    if (motionQuery) {
      var onChange = function (e) {
        if (!window.AiraNeural || !window.AiraNeural._userOverride) {
          paused = !!e.matches;
          if (window.AiraNeural) window.AiraNeural.onSystemChange(paused);
        }
      };
      if (motionQuery.addEventListener) motionQuery.addEventListener("change", onChange);
      else if (motionQuery.addListener) motionQuery.addListener(onChange);
    }
  });

  window.AiraNeural = {
    _userOverride: false,
    _listeners: [],
    setPaused: function (value) {
      paused = !!value;
      this._userOverride = true;
      for (var i = 0; i < scenes.length; i++) scenes[i].pause(paused);
      return paused;
    },
    isPaused: function () { return paused; },
    setActive: function (index) {
      activeAgent = clamp(parseInt(index, 10) || 0, 0, 7);
      if (paused && brainScene) brainScene.drawOnce();
    },
    getActive: function () { return activeAgent; },
    refresh: function () {
      // Force a full re-measure and rebuild (layout or fonts changed).
      for (var i = 0; i < scenes.length; i++) {
        scenes[i].width = 0;
        scenes[i].height = 0;
        scenes[i].resize();
      }
    },
    onSystemChange: function (isPaused) {
      for (var i = 0; i < this._listeners.length; i++) this._listeners[i](isPaused);
    },
    reduceMotionQuery: motionQuery
  };
})();
