/**
 * Hero Background Shader
 * Renders an organic fiery red-orange (#fb4504) flowing smoke/aurora ribbon
 * over a deep black canvas, matching the Paper Shaders hero backdrop.
 */
(function initHeroShader() {
  const canvas = document.getElementById("hero-shader-canvas");
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance" });

  if (!gl) {
    renderFallback2D(canvas);
    return;
  }

  const vertexSource = `
    attribute vec2 a_position;
    varying vec2 v_uv;
    void main() {
      v_uv = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_resolution;
    uniform float u_time;

    // 2D Simplex-style hash & value noise
    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float value = 0.0;
      float amp = 0.52;
      mat2 rot = mat2(0.82, -0.57, 0.57, 0.82);
      for (int i = 0; i < 5; i++) {
        value += amp * noise(p);
        p = rot * p * 1.95;
        amp *= 0.5;
      }
      return value;
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_resolution.x / max(u_resolution.y, 1.0);
      vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

      float t = u_time * 0.14;

      // Low-frequency smooth fluid domain warp for silky atmospheric smoke
      vec2 q = vec2(
        fbm(p * 1.25 + vec2(t * 0.65, -t * 0.25)),
        fbm(p * 1.25 + vec2(3.7 - t * 0.35, 1.9 + t * 0.4))
      );

      vec2 r = vec2(
        fbm(p * 1.55 + 1.6 * q + vec2(1.4 + t * 0.25, 6.2 - t * 0.2)),
        fbm(p * 1.55 + 1.5 * q + vec2(8.1 - t * 0.22, 2.8 + t * 0.3))
      );

      float fluid = fbm(p * 1.15 + 1.35 * r + vec2(t * 0.15, 0.0));

      // Primary curved ribbon: sweeps gently from left edge across lower-mid, then curves up behind portrait
      float waveY = 0.32
        + 0.08 * sin(uv.x * 6.4 + t * 1.05 + 0.6)
        + 0.05 * cos(uv.x * 3.6 - t * 0.75)
        + smoothstep(0.42, 0.70, uv.x) * 0.22
        - smoothstep(0.66, 0.96, uv.x) * 0.25;

      float warpY = (r.y - 0.5) * 0.18 + (fluid - 0.5) * 0.14;
      float dist1 = abs((uv.y + warpY) - waveY);

      // Soft feathered ribbon core and wide dark-crimson halo
      float ribbonCore = exp(-pow(dist1 * 12.5, 2.0));
      float ribbonHalo = exp(-pow(dist1 * 4.6, 2.0));

      // Upward flame-like wisp curving behind glasses/cheek/chin (x ~ 0.52..0.68)
      vec2 plumeCenter = vec2(0.575 + (q.x - 0.5) * 0.07, 0.42 + (q.y - 0.5) * 0.10);
      vec2 plumeDelta = vec2((uv.x - plumeCenter.x) * 2.1, (uv.y - plumeCenter.y) * 0.78);
      float plumeMask = exp(-dot(plumeDelta, plumeDelta) * 16.0) * smoothstep(0.28, 0.80, fluid);

      // Subtle dark crimson bleed on the far right behind ear
      vec2 rightDelta = vec2((uv.x - 0.95) * 1.8, (uv.y - 0.45) * 1.3);
      float rightGlow = exp(-dot(rightDelta, rightDelta) * 14.0) * 0.35;

      // Darken top ~48% & bottom ~12% smoothly so white typography & portrait stay crisp
      float topFade = smoothstep(0.76, 0.42, uv.y + (r.x - 0.5) * 0.10);
      float bottomFade = smoothstep(0.03, 0.22, uv.y);

      float energy = (ribbonCore * 0.72 + ribbonHalo * 0.36 + plumeMask * 0.68 + rightGlow);
      energy *= topFade * bottomFade;
      energy *= mix(0.55, 1.22, fluid);

      // Deep cinematic dark-crimson to #fb4504 palette
      vec3 cBlack = vec3(0.004, 0.0, 0.0);
      vec3 cDeepRed = vec3(0.22, 0.02, 0.0);
      vec3 cCrimson = vec3(0.56, 0.085, 0.002);
      vec3 cAccent = vec3(0.92, 0.23, 0.012);

      vec3 col = cBlack;
      col = mix(col, cDeepRed, smoothstep(0.06, 0.32, energy));
      col = mix(col, cCrimson, smoothstep(0.28, 0.62, energy));
      col = mix(col, cAccent, smoothstep(0.56, 0.98, energy) * 0.88);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vs || !fs) {
    renderFallback2D(canvas);
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    renderFallback2D(canvas);
    return;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const resLoc = gl.getUniformLocation(program, "u_resolution");
  const timeLoc = gl.getUniformLocation(program, "u_time");

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  resize();
  window.addEventListener("resize", resize);

  const startTime = performance.now();
  function drawFrame(now) {
    const elapsed = (now - startTime) * 0.001;
    gl.uniform2f(resLoc, canvas.width, canvas.height);
    gl.uniform1f(timeLoc, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    if (!prefersReducedMotion) {
      requestAnimationFrame(drawFrame);
    }
  }

  requestAnimationFrame(drawFrame);
})();

function renderFallback2D(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function draw() {
    canvas.width = canvas.clientWidth || 1440;
    canvas.height = canvas.clientHeight || 900;
    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = "#010000";
    ctx.fillRect(0, 0, w, h);

    const g1 = ctx.createRadialGradient(w * 0.25, h * 0.68, w * 0.02, w * 0.28, h * 0.68, w * 0.38);
    g1.addColorStop(0, "rgba(251, 69, 4, 0.72)");
    g1.addColorStop(0.45, "rgba(145, 22, 0, 0.38)");
    g1.addColorStop(1, "rgba(1, 0, 0, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const g2 = ctx.createRadialGradient(w * 0.59, h * 0.55, w * 0.03, w * 0.59, h * 0.55, w * 0.3);
    g2.addColorStop(0, "rgba(251, 69, 4, 0.78)");
    g2.addColorStop(0.5, "rgba(120, 18, 0, 0.36)");
    g2.addColorStop(1, "rgba(1, 0, 0, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  }

  draw();
  window.addEventListener("resize", draw);
}
