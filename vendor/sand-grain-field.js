/* ==========================================================================
 * akhror.me V9 — Flowing Pixel / Sand-Grain & Bayer-Dithered Contour Shader
 * Original lightweight WebGL1 GLSL (MIT License, Copyright (c) 2026 akhror.me)
 * Zero dependencies, zero CDN, 100% file:// + strict CSP safe.
 * Features:
 *   - Multi-octave harmonic topographic flow-field waves
 *   - Crisp micro-pixel cell grid + deterministic quartz sand-grain sparkle
 *   - Bayer 4x4 ordered dithering for tactile technological texture
 *   - Smooth damped mouse + touch magnetic parting & ripple impulse
 *   - Auto-pause when hidden; static clean fallback under prefers-reduced-motion
 * ========================================================================== */
(function (global) {
  "use strict";

  var VERT =
    "attribute vec2 a_pos;" +
    "void main(){gl_Position=vec4(a_pos,0.0,1.0);}";

  var FRAG = [
    "precision highp float;",
    "uniform vec2 u_res;",
    "uniform float u_dpr;",
    "uniform float u_time;",
    "uniform vec2 u_mouse;",       // normalized [0..1], y-up
    "uniform float u_mouseAmt;",   // smooth 0..1 active presence
    "uniform vec3 u_click;",       // x, y normalized y-up; z = click age (s), <0 inactive
    "uniform vec3 u_bg;",
    "uniform vec3 u_mid;",
    "uniform vec3 u_hi;",
    "uniform float u_cellPx;",
    "uniform float u_strength;",

    "float hash21(vec2 p){",
    "  p = fract(p * vec2(123.34, 456.21));",
    "  p += dot(p, p + 45.32);",
    "  return fract(p.x * p.y);",
    "}",

    "float bayer4(vec2 cell){",
    "  int x = int(mod(cell.x, 4.0));",
    "  int y = int(mod(cell.y, 4.0));",
    "  int idx = x + y * 4;",
    "  float m = 0.0;",
    "  if(idx == 0) m = 0.0;  else if(idx == 1) m = 8.0;  else if(idx == 2) m = 2.0;  else if(idx == 3) m = 10.0;",
    "  else if(idx == 4) m = 12.0; else if(idx == 5) m = 4.0; else if(idx == 6) m = 14.0; else if(idx == 7) m = 6.0;",
    "  else if(idx == 8) m = 3.0;  else if(idx == 9) m = 11.0; else if(idx == 10) m = 1.0; else if(idx == 11) m = 9.0;",
    "  else if(idx == 12) m = 15.0; else if(idx == 13) m = 7.0; else if(idx == 14) m = 13.0; else m = 5.0;",
    "  return (m + 0.5) / 16.0;",
    "}",

    "float field(vec2 p, float t){",
    "  float w = 0.0;",
    "  w += sin(p.x * 2.4 + t * 0.28 + sin(p.y * 1.9 - t * 0.21) * 1.35);",
    "  w += 0.62 * sin((p.x * 1.7 - p.y * 2.6) - t * 0.24 + cos(p.x * 1.3 + t * 0.16) * 0.9);",
    "  w += 0.36 * cos((p.x * 4.3 + p.y * 3.1) + t * 0.34);",
    "  return w / 1.98;",
    "}",

    "void main(){",
    "  float cellSize = max(2.0, u_cellPx * u_dpr);",
    "  vec2 cell = floor(gl_FragCoord.xy / cellSize);",
    "  vec2 cellUv = (cell + 0.5) * cellSize / u_res;",
    "  vec2 local = fract(gl_FragCoord.xy / cellSize) - 0.5;",

    "  float asp = u_res.x / max(1.0, u_res.y);",
    "  vec2 p = vec2((cellUv.x - 0.5) * asp, cellUv.y - 0.5);",
    "  vec2 mPos = vec2((u_mouse.x - 0.5) * asp, u_mouse.y - 0.5);",
    "  vec2 toM = p - mPos;",
    "  float distM = length(toM);",

    // Smooth magnetic parting + swirl around pointer/touch
    "  float push = exp(-distM * distM * 18.0) * u_mouseAmt;",
    "  vec2 warpP = p - normalize(toM + vec2(1e-4)) * push * 0.095;",

    // Optional tactile click wave impulse
    "  float ring = 0.0;",
    "  if(u_click.z >= 0.0 && u_click.z < 2.4){",
    "    vec2 cPos = vec2((u_click.x - 0.5) * asp, u_click.y - 0.5);",
    "    float dC = length(p - cPos);",
    "    float front = u_click.z * 0.42;",
    "    ring = exp(-abs(dC - front) * 26.0) * exp(-u_click.z * 1.45);",
    "    warpP += normalize(p - cPos + vec2(1e-4)) * ring * 0.03;",
    "  }",

    "  float f = field(warpP * 2.25, u_time);",
    "  float fNorm = f * 0.5 + 0.5;",

    // Layered architectural topographic contour lines
    "  float contour = abs(fract(fNorm * 5.5 - u_time * 0.04) - 0.5);",
    "  float ridge = 1.0 - smoothstep(0.0, 0.22, contour);",

    // Flowing sand-grain micro-particles drifting diagonally
    "  vec2 driftCell = floor((gl_FragCoord.xy + vec2(u_time * 10.0, u_time * 4.5) * u_dpr) / cellSize);",
    "  float rnd = hash21(driftCell);",
    "  float grain = hash21(cell + floor(u_time * 2.0) * 0.13);",
    "  float sandMask = step(0.56, rnd) * (0.35 + 0.65 * ridge);",

    // Bayer 4x4 ordered dither band + magnetic pointer energize
    "  float threshold = bayer4(cell);",
    "  float density = clamp(ridge * 0.62 + fNorm * 0.20 + push * 0.48 + ring * 0.72, 0.0, 1.0);",
    "  float dither = smoothstep(threshold - 0.18, threshold + 0.18, density);",

    // Subtle crisp pixel dot shape inside each cell so it reads as hardware micro-sand
    "  float dotShape = 1.0 - smoothstep(0.30, 0.48, max(abs(local.x), abs(local.y)));",
    "  float speck = (dither * 0.62 + sandMask * 0.48) * dotShape;",

    // Extra delicate crystalline shimmer on energized ridge & pointer halo
    "  float glint = step(0.84, grain) * (ridge * 0.5 + push * 0.9 + ring * 0.9) * dotShape;",
    "  float shade = clamp((speck * 0.78 + glint * 0.65) * u_strength, 0.0, 1.0);",

    "  vec3 col = mix(u_bg, u_mid, shade);",
    "  col = mix(col, u_hi, clamp((push * 0.55 + ring * 0.65 + glint * 0.55) * shade * 1.4, 0.0, 1.0));",

    // Calm reading zone in center-left while outer field & pointer halo stay crisp
    "  float halo = clamp(push * 1.1 + ring * 1.2, 0.0, 1.0);",
    "  float edge = smoothstep(0.18, 0.72, length(p * vec2(0.95, 1.15)));",
    "  col = mix(u_bg, col, clamp(0.38 + 0.62 * edge + halo * 0.65, 0.0, 1.0));",

    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function hexToVec3(hex) {
    var s = String(hex || "#000000").replace("#", "");
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    return [
      parseInt(s.slice(0, 2), 16) / 255,
      parseInt(s.slice(2, 4), 16) / 255,
      parseInt(s.slice(4, 6), 16) / 255
    ];
  }

  function compile(gl, type, src) {
    var sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  global.createSandGrainField = function createSandGrainField(canvas, options) {
    options = options || {};
    var reduced = typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (options.respectReducedMotion !== false && reduced) {
      if (options.onUnsupported) options.onUnsupported("reduced-motion");
      return null;
    }

    var gl = null;
    try {
      gl = canvas.getContext("webgl", {
        antialias: false,
        alpha: false,
        premultipliedAlpha: false,
        powerPreference: "low-power"
      }) || canvas.getContext("experimental-webgl");
    } catch (e) {}
    if (!gl) {
      if (options.onUnsupported) options.onUnsupported("no-webgl");
      return null;
    }

    var vs = compile(gl, gl.VERTEX_SHADER, VERT);
    var fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    var names = ["res", "dpr", "time", "mouse", "mouseAmt", "click", "bg", "mid", "hi", "cellPx", "strength"];
    var u = {};
    for (var i = 0; i < names.length; i++) u[names[i]] = gl.getUniformLocation(prog, "u_" + names[i]);

    var dprCap = options.dprCap || 1.5;
    var curDpr = 1;
    var cellPx = options.cellPx || 3.2;
    var strength = typeof options.strength === "number" ? options.strength : 0.72;
    var palette = options.palette || { bg: "#ffffff", mid: "#cdd2dd", hi: "#9aa2b2" };

    function pushPalette() {
      gl.uniform3fv(u.bg, hexToVec3(palette.bg));
      gl.uniform3fv(u.mid, hexToVec3(palette.mid));
      gl.uniform3fv(u.hi, hexToVec3(palette.hi));
      gl.uniform1f(u.strength, strength);
      gl.uniform1f(u.cellPx, cellPx);
    }
    pushPalette();

    var sized = { w: -1, h: -1 };
    function syncSize() {
      curDpr = Math.min(Math.max(1, dprCap), window.devicePixelRatio || 1);
      var w = Math.max(1, Math.floor(canvas.clientWidth * curDpr));
      var h = Math.max(1, Math.floor(canvas.clientHeight * curDpr));
      if (w === sized.w && h === sized.h) return canvas.clientWidth > 0;
      sized = { w: w, h: h };
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      return canvas.clientWidth > 0;
    }

    var targetM = { x: 0.52, y: 0.56 };
    var smoothM = { x: 0.52, y: 0.56 };
    var mouseAmt = 0;
    var targetAmt = 0;
    var clickX = 0.5, clickY = 0.5, clickTime = -999;
    var clock = 0, last = performance.now(), raf = 0, running = false;

    function render(now) {
      if (!running) return;
      if (document.hidden) { running = false; return; }
      var dt = Math.min(0.08, Math.max(0.0, (now - last) / 1000));
      last = now;
      clock += dt;

      // Critically damped gentle pointer tracking
      var lerp = 1 - Math.exp(-dt * 8.0);
      smoothM.x += (targetM.x - smoothM.x) * lerp;
      smoothM.y += (targetM.y - smoothM.y) * lerp;
      mouseAmt += (targetAmt - mouseAmt) * (1 - Math.exp(-dt * 5.0));

      if (syncSize()) {
        gl.uniform2f(u.res, canvas.width, canvas.height);
        gl.uniform1f(u.dpr, curDpr);
        gl.uniform1f(u.time, clock);
        gl.uniform2f(u.mouse, smoothM.x, smoothM.y);
        gl.uniform1f(u.mouseAmt, mouseAmt);
        var cAge = clickTime < -100 ? -1.0 : (clock - clickTime);
        gl.uniform3f(u.click, clickX, clickY, cAge);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      raf = requestAnimationFrame(render);
    }

    function start() {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(render);
    }

    function stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
    }

    function pointerPos(ev) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      var cx = ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX;
      var cy = ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY;
      if (typeof cx !== "number" || typeof cy !== "number") return null;
      return {
        x: Math.max(0, Math.min(1, (cx - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, 1 - (cy - rect.top) / rect.height))
      };
    }

    function onMove(ev) {
      var p = pointerPos(ev);
      if (!p) return;
      targetM.x = p.x;
      targetM.y = p.y;
      targetAmt = 1;
      if (!running && !document.hidden) start();
    }

    function onDown(ev) {
      var p = pointerPos(ev);
      if (!p) return;
      targetM.x = p.x;
      targetM.y = p.y;
      targetAmt = 1;
      clickX = p.x;
      clickY = p.y;
      clickTime = clock;
      if (!running && !document.hidden) start();
    }

    function onLeave() { targetAmt = 0; }
    function onVis() { if (document.hidden) stop(); else start(); }
    function onResize() { sized = { w: -1, h: -1 }; }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("touchstart", onDown, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    // Seed gentle calm impulse so frame 1 is unmistakably alive
    clickX = 0.72;
    clickY = 0.56;
    clickTime = 0.2;
    start();

    return {
      pulse: function (nx, ny) {
        clickX = nx;
        clickY = 1 - ny;
        clickTime = clock;
        if (!running && !document.hidden) start();
      },
      setPalette: function (nextPal, nextStrength) {
        palette = nextPal;
        if (typeof nextStrength === "number") strength = nextStrength;
        pushPalette();
      },
      pause: stop,
      resume: start,
      destroy: function () {
        stop();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerleave", onLeave);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchstart", onDown);
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVis);
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
      }
    };
  };
})(window);
