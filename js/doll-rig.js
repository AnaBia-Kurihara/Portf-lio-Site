/* =========================================================
   DollRig — dá vida à boneca 2D com WebGL
   A imagem é deformada em tempo real (sem modelo 3D):
   - a cabeça gira/inclina na direção do olhar
   - o rosto se desloca mais que o contorno (ilusão de 3D)
   - as íris deslizam dentro dos olhos
   - piscadas: as pálpebras "fecham" puxando a pele sobre o olho
   Coordenadas em pixels da imagem original (543 × 1825).
   ========================================================= */
(function () {
  const VERT = `
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
      gl_Position = vec4(aPos, 0.0, 1.0);
    }`;

  const FRAG = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTex;
    uniform vec2 uSize;
    uniform vec2 uHeadLook;
    uniform vec2 uEyeLook;
    uniform float uBlink;
    uniform float uDebug;
    uniform vec4 uHead;   // centro x, y, raio x, y
    uniform vec4 uFace;
    uniform vec2 uNeck;   // pivô da inclinação
    uniform vec4 uEyeL;   // centro x, y, raio x, y (abertura do olho)
    uniform vec4 uEyeR;
    uniform vec4 uAmp;    // cabeça px, rosto px, íris px, inclinação rad
    uniform vec2 uSkin;   // ponto de pele usado nas pálpebras

    vec2 rot(vec2 p, vec2 c, float a) {
      p -= c;
      float s = sin(a), co = cos(a);
      return c + vec2(co * p.x - s * p.y, s * p.x + co * p.y);
    }

    // íris acompanha o olhar (só dentro do olho)
    vec2 eye(vec2 q, vec4 E, inout float mark) {
      vec2 e = (q - E.xy) / E.zw;
      float d = length(e);
      float w = 1.0 - smoothstep(0.35, 1.05, d);
      mark = max(mark, 1.0 - smoothstep(0.0, 0.08, abs(d - 1.0)));
      return q - uEyeLook * uAmp.z * w;
    }

    // pálpebra: desce cobrindo o olho com a pele e leva a linha dos cílios
    // retorna x = cobertura de pele, y = linha dos cílios
    vec2 lid(vec2 q, vec4 E) {
      vec2 e = (q - E.xy) / (E.zw * vec2(1.18, 1.3));
      if (uBlink < 0.01 || abs(e.x) > 1.05) return vec2(0.0);
      float arc = sqrt(max(0.0, 1.0 - min(1.0, e.x * e.x)));
      float top = -arc * 1.05;
      float lidY = mix(top, arc * 0.8, uBlink);
      float edge = 1.0 - smoothstep(0.82, 1.02, length(e));
      float cover = edge * (1.0 - smoothstep(lidY - 0.06, lidY + 0.06, e.y)) * smoothstep(0.0, 0.25, uBlink);
      float lash = (1.0 - smoothstep(0.0, 0.11, abs(e.y - lidY) * 0.7)) * smoothstep(0.15, 0.5, uBlink) * arc;
      return vec2(cover, lash);
    }

    void main() {
      vec2 p = vUv * uSize;

      float dh = length((p - uHead.xy) / uHead.zw);
      float wH = 1.0 - smoothstep(0.7, 1.3, dh);
      wH *= 1.0 - smoothstep(uNeck.y - 30.0, uNeck.y + 50.0, p.y);
      float df = length((p - uFace.xy) / uFace.zw);
      float wF = 1.0 - smoothstep(0.25, 1.0, df);

      vec2 q = rot(p, uNeck, -uHeadLook.x * uAmp.w * wH);
      q -= uHeadLook * uAmp.x * wH;
      q -= uHeadLook * uAmp.y * wF;

      // pálpebras (calculadas antes do movimento da íris)
      vec2 lL = lid(q, uEyeL), lR = lid(q, uEyeR);
      vec2 qL = q, qR = q;

      float mark = 0.0;
      q = eye(q, uEyeL, mark);
      q = eye(q, uEyeR, mark);

      vec4 col = texture2D(uTex, q / uSize);

      // pele: amostrada logo acima de cada olho (entre olho e sobrancelha)
      vec4 skin = texture2D(uTex, uSkin / uSize);
      vec4 skinL = skin * (0.93 + 0.05 * smoothstep(uEyeL.y - uEyeL.w * 1.3, uEyeL.y + uEyeL.w, qL.y));
      vec4 skinR = skin * (0.93 + 0.05 * smoothstep(uEyeR.y - uEyeR.w * 1.3, uEyeR.y + uEyeR.w, qR.y));
      skinL.a = skin.a; skinR.a = skin.a;
      col = mix(col, skinL, lL.x);
      col = mix(col, skinR, lR.x);
      vec4 lashC = vec4(0.17, 0.1, 0.08, 1.0) * col.a;
      col = mix(col, lashC, max(lL.y, lR.y) * 0.9);
      if (uDebug > 0.5) {
        col.rgb = mix(col.rgb, vec3(0.0, 1.0, 0.3), wH * 0.25 * col.a);
        col.rgb = mix(col.rgb, vec3(1.0, 0.0, 0.6), wF * 0.25 * col.a);
        col = mix(col, vec4(1.0, 1.0, 0.0, 1.0), mark);
      }
      gl_FragColor = col;
    }`;

  function DollRig(canvas, src, rig) {
    this.canvas = canvas;
    this.rig = rig;
    this.ready = false;
    this.debug = /[?&]rig=debug/.test(location.search);
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { this.failed = true; return; }
    this.gl = gl;

    const sh = (type, code) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    try {
      const prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog);
      this.prog = prog;
    } catch (e) {
      console.warn("DollRig:", e);
      this.failed = true;
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(this.prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.u = {};
    ["uTex", "uSize", "uHeadLook", "uEyeLook", "uBlink", "uDebug", "uHead", "uFace", "uNeck", "uEyeL", "uEyeR", "uAmp", "uSkin"].forEach(
      (n) => (this.u[n] = gl.getUniformLocation(this.prog, n))
    );

    const img = new Image();
    img.onload = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.w = img.naturalWidth;
      this.h = img.naturalHeight;
      const scale = Math.min(2, (window.devicePixelRatio || 1) * 1.25);
      canvas.width = Math.round(this.w * scale);
      canvas.height = Math.round(this.h * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      this.ready = true;
      this.onready && this.onready();
    };
    img.src = src;
  }

  DollRig.prototype.render = function (s) {
    if (!this.ready) return;
    const gl = this.gl, u = this.u, r = this.rig;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1i(u.uTex, 0);
    gl.uniform2f(u.uSize, this.w, this.h);
    gl.uniform2f(u.uHeadLook, s.head[0], s.head[1]);
    gl.uniform2f(u.uEyeLook, s.eye[0], s.eye[1]);
    gl.uniform1f(u.uBlink, s.blink);
    gl.uniform1f(u.uDebug, this.debug ? 1 : 0);
    gl.uniform4fv(u.uHead, r.head);
    gl.uniform4fv(u.uFace, r.face);
    gl.uniform2fv(u.uNeck, r.neck);
    gl.uniform4fv(u.uEyeL, r.eyeL);
    gl.uniform4fv(u.uEyeR, r.eyeR);
    gl.uniform4fv(u.uAmp, r.amp);
    gl.uniform2fv(u.uSkin, r.skin);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  window.DollRig = DollRig;
})();
