/* =========================================================
   Boneca 3D do site inteiro (modelo e clipes: blender/boneca_animacoes.py)
   Cada seção tem um "palco" (elemento .palco-i). A boneca se ajusta ao palco
   da seção atual e anda até o próximo quando a pessoa rola a página.
   ========================================================= */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const ease = (x) => x * x * (3 - 2 * x);
const MAO = [[0.3, 0.27], [0.3, 0.2]]; // mão esquerda ao tocar as setas (frente, altura)
const CHAO = 0.04; // altura dos pés no modelo

async function create(container, url, { reduced = false, aoBeijar = null } = {}) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const canvas = document.createElement("canvas");
  canvas.className = "avatar-3d";
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5)); // acima disso a diferença não aparece, só pesa
  renderer.setScissorTest(true); // desenha só o retângulo em volta da boneca (ver o fim de update)
  renderer.toneMapping = THREE.NeutralToneMapping; // preserva as cores da roupa
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.35;
  const key = new THREE.DirectionalLight(0xfff0ea, 1.5); key.position.set(1.5, 3, 6);
  const rim = new THREE.DirectionalLight(0xf2a7bb, 0.9); rim.position.set(-3, 3, -4);
  scene.add(key, rim, new THREE.HemisphereLight(0xfff6f2, 0xb08a7c, 1.2));
  const camera = new THREE.OrthographicCamera(0, 1, 1, 0, -6000, 6000); // 1 unidade = 1 pixel
  camera.position.z = 10;

  const model = gltf.scene;
  model.rotation.y = -Math.PI / 2; // a frente da boneca é +X
  model.position.y = -CHAO;
  const giro = new THREE.Group(), palco = new THREE.Group();
  giro.add(model); palco.add(giro); scene.add(palco);
  palco.rotation.x = 0.1; // vista levemente de cima

  const get = (n) => model.getObjectByName(n);
  model.traverse((o) => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    if (o.isSkinnedMesh) { o.material.metalness = 0; o.material.side = THREE.DoubleSide; o.material.normalScale?.set(0.2, 0.2); }
  });
  // sombra redonda no chão
  const c2 = document.createElement("canvas"); c2.width = c2.height = 128;
  const g = c2.getContext("2d"), gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, "rgba(25,8,4,.5)"); gr.addColorStop(1, "rgba(25,8,4,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c2), transparent: true, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2; sombra.position.set(0, 0.002, 0.05); giro.add(sombra);

  const mastro = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.04, 12), new THREE.MeshBasicMaterial({ color: 0xf2a7bb, toneMapped: false }));
  mastro.position.y = 0.48; mastro.visible = false; giro.add(mastro);
  const cenario = ["Mesa", "Monitor", "Tela", "Cadeira"].map(get).filter(Boolean);
  const base = new Map(cenario.map((o) => [o, o.position.clone()])), escala = new Map(cenario.map((o) => [o, o.scale.clone()]));
  const tacaMesaObj = get("TrofeuMesa"), tacaMaoObj = get("TrofeuMao"), cadeira = get("Cadeira");
  [tacaMesaObj, tacaMaoObj].forEach((o) => o && o.traverse((m) => { if (m.material) { m.material.metalness = 0.2; m.material.roughness = 0.35; } }));
  const head = get("Head"), neck = get("NeckTwist01");
  const brilhos = ["Brilho_L", "Brilho_R", "Brilho2_L", "Brilho2_R"].map(get).filter(Boolean);
  const palpebras = ["Palpebra_L", "Palpebra_R"].map(get).filter(Boolean);

  // ---------- animações ----------
  const mixer = new THREE.AnimationMixer(model), A = {};
  gltf.animations.forEach((c) => (A[c.name] = mixer.clipAction(c)));
  let atual = "idle";
  A.idle.play(); mixer.update(0); model.updateMatrixWorld(true);
  function tocar(nome) {
    if (nome === atual || !A[nome]) return;
    A[nome].reset().setEffectiveWeight(1).play();
    // entrar e sair da caminhada é rápido; os outros gestos misturam com calma
    A[atual].crossFadeTo(A[nome], reduced ? 0.01 : nome === "andar" || atual === "andar" ? 0.18 : 0.35, false);
    A[nome].paused = false;
    atual = nome;
  }
  // eixos da tela vistos pelo osso da cabeça (para mover o brilho dos olhos)
  const qh = head.getWorldQuaternion(new THREE.Quaternion()).invert();
  const dir = new THREE.Vector3(1, 0, 0).applyQuaternion(qh), cima = new THREE.Vector3(0, 1, 0).applyQuaternion(qh);
  const casa = new Map(brilhos.map((o) => [o, o.position.clone()]));

  const qp = new THREE.Quaternion(), qw = new THREE.Quaternion(), qd = new THREE.Quaternion(), eu = new THREE.Euler(0, 0, 0, "YXZ");
  function virar(b, yaw, pitch) {
    b.parent.getWorldQuaternion(qp);
    qw.copy(qp).multiply(b.quaternion).premultiply(qd.setFromEuler(eu.set(pitch, yaw, 0)));
    b.quaternion.copy(qp.invert().multiply(qw));
  }

  const limpo = { head: head.quaternion.clone(), neck: neck.quaternion.clone() };
  let W = 0, H = 0;
  function resize() {
    W = container.clientWidth; H = container.clientHeight; // sem a barra de rolagem
    renderer.setSize(W, H, false);
    camera.left = 0; camera.right = W; camera.top = H; camera.bottom = 0; camera.updateProjectionMatrix();
  }
  resize(); addEventListener("resize", resize);
  // prepara de uma vez os materiais de tudo (mesa, troféus, mastro) para não engasgar quando aparecerem
  const escondidos = [...cenario, ...palpebras, tacaMesaObj, tacaMaoObj, mastro].filter((o) => o && !o.visible);
  escondidos.forEach((o) => (o.visible = true));
  renderer.compile(scene, camera);
  escondidos.forEach((o) => (o.visible = false));

  const pos = { x: null, y: 0, s: 1 };
  const T_DESFILE = 4.4;
  let desfileT = reduced || scrollY > innerHeight * 0.5 ? -1 : 0;
  let tocaT = -1, toques = 0, ladoArm = 1, desce = 0, noMastro = 0, beijoT = 0, yaw = 0, mesaK = 0, palcoEl = null, viagem = 0, gesto = null, gestoT = 0, chegada = 0, olhar = 1;

  function alvo(el, mobile, progresso) {
    const r = el.getBoundingClientRect(), modo = el.dataset.modo || "corpo";
    if (modo === "rosto" && !mobile) {
      const s = Math.min(r.height / 0.6, r.width / 0.5);
      return { x: r.left + r.width / 2, y: r.bottom + 0.42 * s, s };
    }
    if (modo === "mastro") {
      // escorrega pela linha do tempo: desce na tela conforme a página rola
      const s = mobile ? H * 0.2 : Math.min(H * 0.46, r.width / 0.5);
      const p = clamp((H * 0.5 - r.top) / Math.max(1, r.height - H * 0.1));
      const y = clamp(H * (0.52 + 0.4 * p), r.top + s * 1.02, r.bottom);
      desce = p;
      el.style.setProperty("--y", `${y - r.top - s * 0.5}px`); // trecho já percorrido
      return { x: r.left + r.width / 2, y, s };
    }
    if (modo === "setas") {
      // ao lado dos links: agachada, a mão cai bem em cima da seta
      const [a, b] = document.querySelectorAll("[data-seta]"), i = tocaT > 1.6 && tocaT < 3.2 ? 1 : 0;
      const s = mobile ? 236 : Math.min(H * 0.475, 460), f = (i ? b : a).getBoundingClientRect(), m = MAO[i];
      return { x: a.getBoundingClientRect().right - 8 + m[0] * s, y: f.top + f.height / 2 + m[1] * s, s };
    }
    if (modo === "mesa") {
      const s = Math.min(r.height / 1.12, r.width / 0.98);
      return { x: r.left + r.width / 2 - 0.16 * s, y: r.bottom - 0.05 * s, s };
    }
    const s = Math.min(r.height / 1.06, r.width / 0.56);
    if (modo === "armario") {
      // vai do lado até as portas (0–0.34), abre (0.36–0.7) e volta (0.74–1)
      const a = document.querySelector(".armario").getBoundingClientRect(), x0 = r.left + r.width / 2, x1 = a.left + a.width / 2;
      const ida = ease(clamp(progresso / 0.34)), volta = ease(clamp((progresso - 0.74) / 0.26));
      const y0 = r.bottom - 0.04 * s, y1 = mobile ? a.top + s * 1.3 : y0; // no celular ela desce até a frente das portas
      return { x: x0 + (x1 - x0) * (ida - volta), y: y0 + (y1 - y0) * (ida - volta), s };
    }
    return { x: r.left + r.width / 2, y: r.bottom - 0.04 * s, s };
  }

  return {
    cabeca: () => ({ x: pos.x ?? W / 2, y: pos.y - 0.72 * pos.s, r: 0.24 * pos.s }),
    toques: () => toques,
    reagir() { gesto = ["acenar", "comemorar", "beijo"][(Math.random() * 3) | 0]; gestoT = gesto === "acenar" ? 3.2 : 4; },
    update({ dt, look, eye, blink, el, progresso, mobile }) {
      if (!el) return;
      const t = alvo(el, mobile, progresso);
      if (el !== palcoEl) { if (palcoEl) viagem = 0.8; palcoEl = el; chegada = 0; gesto = null; tocaT = -1; toques = 0; }
      viagem = Math.max(0, viagem - dt);
      // desfile de entrada: vem do fundo da passarela até o lugar dela
      if (desfileT >= 0) {
        desfileT += dt;
        if (el.dataset.clipe !== "ola" || desfileT > T_DESFILE + 6.8) desfileT = -1;
        else if (desfileT < T_DESFILE) {
          const p = desfileT / T_DESFILE, e = p * p * (2 - p), f = 0.22 + 0.78 * e; // perspectiva: cresce cada vez mais rápido
          t.y -= (1 - f) / 0.78 * 0.44 * t.s; t.s *= f;
        }
        document.body.classList.toggle("desfilando", desfileT >= 0 && desfileT < T_DESFILE + 3.6);
      }
      const k = reduced || mobile || desfileT >= 0 || pos.x === null ? 1e3 : viagem > 0 ? 7.5 : 16; // 7.5: cruza a tela em ~0,4 s
      const dx = t.x - (pos.x ?? t.x);
      pos.x = damp(pos.x ?? t.x, t.x, k, dt); pos.y = damp(pos.y, t.y, k, dt); pos.s = damp(pos.s, t.s, k, dt);
      const andando = viagem > 0 && Math.abs(dx) > 30 && !reduced && !mobile;

      // ---------- qual movimento ----------
      const modo = el.dataset.modo || "corpo";
      let clipe = el.dataset.clipe || "idle", alvoYaw = parseFloat(el.dataset.giro || 0), tacaMao = false, tacaMesa = modo === "mesa", recuo = 0;
      if (!andando) chegada += dt;
      A.andar.timeScale = andando ? 1.8 : 1; // passos mais rápidos enquanto ela atravessa a tela
      if (andando) { clipe = "andar"; alvoYaw = Math.sign(dx) * 1.15; }
      else if (modo === "mastro") alvoYaw = 0.72 * Math.tanh(3 * Math.sin(desce * 13)); // gira em volta do mastro
      else if (modo === "armario" && progresso > 0.34 && progresso < 0.74) {
        // de costas para nós, puxando as portas
        clipe = "abrir"; alvoYaw = Math.PI * 0.86;
        tocar("abrir"); A.abrir.paused = true; A.abrir.time = 0.5 + clamp((progresso - 0.4) / 0.28) * 1.2;
      } else if (modo === "armario" && !mobile && progresso > 0.005 && progresso < 1) {
        // indo ou voltando: anda só enquanto a pessoa rola
        const andandoArm = Math.abs(dx) > 1.2;
        if (andandoArm) ladoArm = Math.sign(dx);
        clipe = andandoArm ? "andar" : "idle";
        alvoYaw = andandoArm ? ladoArm * 1.15 : 0.15;
      }
      else if (modo === "setas" && (tocaT >= 0 || progresso > 0) && tocaT < 4.1) {
        // fim do site: agacha e toca uma seta de cada vez
        tocaT = reduced ? 9 : tocaT < 0 ? 0 : tocaT + dt;
        clipe = "tocar"; alvoYaw = tocaT < 3.1 ? -1.15 : -0.1;
        tocar("tocar"); A.tocar.paused = true; A.tocar.time = Math.min(4.1, tocaT);
        toques = tocaT > 2.1 ? 2 : tocaT > 1 ? 1 : 0;
        chegada = 0;
      } else if (modo === "setas" && tocaT < 0) clipe = "idle";
      else if (modo === "mesa") {
        if (progresso < 0.4) clipe = "digitar";
        else {
          clipe = "levantar";
          const tempo = 1.6 + clamp((progresso - 0.4) / 0.5) * 3.2;
          tocar("levantar"); A.levantar.paused = true; A.levantar.time = tempo;
          tacaMao = tempo > 2.65; tacaMesa = !tacaMao;
          recuo = ease(clamp((tempo - 2.7) / 0.7));
        }
      } else if (gesto && (gestoT -= dt) > 0) clipe = gesto;
      else {
        gesto = null;
        if (clipe === "ola") {                                                    // capa: desfila (só na 1ª vez), posa, acena e respira
          const c = desfileT >= 0 ? desfileT - T_DESFILE : chegada;
          if (desfileT >= 0 && c < 0) clipe = "desfile";
          else if (desfileT >= 0 && c < 3.6) clipe = "pose";
          else clipe = c - (desfileT >= 0 ? 3.6 : 0) < 3.2 ? "acenar" : "idle";
        }
        if (clipe === "despedida") {                                              // contato: acena, manda beijo, descansa
          const c = chegada % 9;
          clipe = c < 3.2 ? "acenar" : c < 7.2 ? "beijo" : "idle";
        }
      }
      if (clipe === "comemorar") tacaMao = true;
      tocar(clipe);
      // o mixer não reescreve um osso cujo valor não mudou: devolve a pose limpa antes de animar
      head.quaternion.copy(limpo.head); neck.quaternion.copy(limpo.neck);
      mixer.update(reduced ? 0 : dt);
      const tb = atual === "beijo" ? A.beijo.time : 0;
      if (beijoT < 1.55 && tb >= 1.55 && aoBeijar) aoBeijar(pos.x + 0.07 * pos.s, pos.y - 0.62 * pos.s, pos.s);
      beijoT = tb;
      limpo.head.copy(head.quaternion); limpo.neck.copy(neck.quaternion);
      if (tacaMaoObj) tacaMaoObj.visible = tacaMao;
      if (tacaMesaObj) tacaMesaObj.visible = tacaMesa && mesaK > 0.5;

      // mesa sobe do chão quando ela chega
      mesaK = damp(mesaK, modo === "mesa" && !andando ? 1 : 0, reduced ? 1e3 : modo === "mesa" ? 10 : 16, dt);
      cenario.forEach((o) => {
        o.visible = mesaK > 0.03;
        o.position.copy(base.get(o)); o.scale.copy(escala.get(o)).multiplyScalar(Math.max(0.001, mesaK));
        o.position.y -= (1 - mesaK) * 0.15;
      });
      if (cadeira) cadeira.position.x = base.get(cadeira).x - 0.17 * recuo;

      // mastro: fica no eixo do giro e a boneca se agarra nele
      noMastro = damp(noMastro, modo === "mastro" && !andando ? 1 : 0, reduced ? 1e3 : 11, dt);
      model.position.z = -0.215 * noMastro;
      mastro.visible = noMastro > 0.6; sombra.visible = noMastro < 0.3;
      mastro.scale.set(2 / pos.s, 1, 2 / pos.s);

      // ---------- lugar e giro ----------
      yaw = damp(yaw, alvoYaw, reduced ? 1e3 : andando ? 12 : 8, dt);
      palco.position.set(pos.x, H - pos.y, 0); palco.scale.setScalar(pos.s);
      giro.rotation.y = yaw;
      model.updateMatrixWorld(true);

      // ---------- olhar e piscada ----------
      olhar = damp(olhar, andando || modo === "mesa" || atual === "desfile" || atual === "pose" ? 0.35 : 1, 5, dt);
      const ly = look.x * 0.75 * olhar, lp = look.y * 0.4 * olhar;
      virar(neck, ly * 0.35, lp * 0.35); neck.updateMatrixWorld(true);
      virar(head, ly * 0.65, lp * 0.65);
      const fechado = blink > 0.35;
      brilhos.forEach((o) => {
        o.visible = !fechado;
        o.position.copy(casa.get(o)).addScaledVector(dir, eye.x * 0.011).addScaledVector(cima, -eye.y * 0.009);
      });
      palpebras.forEach((o) => (o.visible = fechado));
      // o canvas cobre a tela toda, mas só a área da boneca (com folga para braços, cabelo, mesa e mastro) é limpa e desenhada
      const x0 = Math.max(0, Math.floor(pos.x - 1.05 * pos.s)), x1 = Math.min(W, Math.ceil(pos.x + 1.05 * pos.s));
      const y0 = Math.max(0, Math.floor(H - pos.y - 0.25 * pos.s)), y1 = Math.min(H, Math.ceil(H - pos.y + 1.45 * pos.s));
      if (x1 <= x0 || y1 <= y0) return; // fora da tela
      renderer.setScissor(x0, y0, x1 - x0, y1 - y0);
      renderer.render(scene, camera);
    },
  };
}
window.Avatar3D = { create };
window.dispatchEvent(new Event("avatar3d-ready"));
