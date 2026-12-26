import {
  Engine, Scene, ArcRotateCamera, HemisphericLight, DirectionalLight,
  Vector3, MeshBuilder, StandardMaterial, DynamicTexture, Color3, Color4, Mesh
} from "@babylonjs/core";
import "@babylonjs/loaders";
import { SceneLoader } from "@babylonjs/core/Loading/sceneLoader";

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("Elemento #app não encontrado.");

root.innerHTML = `
  <main class="game">
    <canvas id="game-canvas" aria-label="Mundo 3D do Santa RP"></canvas>
    <header class="topbar"><div class="brand">SANTA <span>RP</span></div><div class="phase">PRÉ-ALFA</div></header>
    <section class="welcome" id="welcome">
      <p class="eyebrow">UMA CIDADE. MUITAS HISTÓRIAS.</p>
      <h1>Santa RP</h1>
      <p>Explore o primeiro protótipo da cidade.</p>
      <button id="play" type="button">ENTRAR NA CIDADE</button>
    </section>
    <div class="hud" id="hud" hidden>
      <div class="location">📍 Centro • Santa RP</div>
      <div class="hint" id="hint">Use o controle para caminhar</div>
      <div class="joystick" id="joystick"><div class="stick" id="stick"></div></div>
      
      <button class="jump icon-button" id="jump" type="button" aria-label="Pular"><img src="/icons/jump.svg" alt="" draggable="false"></button>
      <button class="run icon-button" id="run" type="button" aria-label="Correr"><img src="/icons/run.svg" alt="" draggable="false"></button>
      <button class="camera-btn icon-button" id="camera-btn" type="button" aria-label="Mudar câmera"><img src="/icons/camera.svg" alt="" draggable="false"></button>
      <button class="vehicle-enter icon-button" id="vehicle-enter" type="button" aria-label="Entrar ou sair do carro"><img src="/icons/car.svg" alt="" draggable="false"></button>
      <div class="vehicle-controls" id="vehicle-controls" hidden>
        <button class="accelerate" id="accelerate" type="button">ACELERAR</button>
        <button class="brake" id="brake" type="button">FREIO / RÉ</button>
      </div>
    </div>
    <div class="footer">PROTÓTIPO DE DESENVOLVIMENTO • SANTA RP</div>
  </main>
`;

const style = document.createElement("style");
style.textContent = `
  *{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}img,button{-webkit-user-drag:none;user-select:none;-webkit-user-select:none}html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#101820;color:#fff;font-family:Arial,sans-serif}
  .game{position:relative;width:100%;height:100%;overflow:hidden;background:#17251f}
  #game-canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;outline:none}
  .topbar{position:absolute;top:0;left:0;right:0;padding:calc(14px + env(safe-area-inset-top)) 17px 12px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(#08100ddd,transparent);pointer-events:none}
  .brand{font-size:21px;font-weight:1000;letter-spacing:2px;text-shadow:0 2px 8px #000}.brand span{color:#e4b84d}
  .phase{font-size:10px;font-weight:800;letter-spacing:1px;color:#f4d88b;border:1px solid #d5aa4b88;border-radius:20px;padding:6px 9px;background:#111a18aa}
  .welcome{position:absolute;left:50%;top:48%;transform:translate(-50%,-50%);width:min(88%,380px);text-align:center;padding:26px 20px;border:1px solid #ffffff25;border-radius:18px;background:#101a18d9;backdrop-filter:blur(9px);box-shadow:0 16px 50px #0007}
  .welcome h1{font-size:42px;line-height:1;margin:8px 0;color:#f4f1e8}.welcome p{color:#c2cec7;font-size:13px}.eyebrow{font-size:10px!important;letter-spacing:2px;color:#e4b84d!important;font-weight:800}
  button{border:0;cursor:pointer;font-weight:900;letter-spacing:1px}.welcome button{width:100%;margin-top:15px;padding:16px;border-radius:9px;background:#d5a43d;color:#17130a;font-size:14px}
  .hud[hidden]{display:none}.location{position:absolute;top:76px;left:14px;padding:9px 12px;border-radius:9px;background:#101a18c9;border:1px solid #ffffff25;font-size:12px;font-weight:700}
  .hint{position:absolute;top:76px;right:14px;padding:9px 12px;border-radius:9px;background:#101a18c9;color:#e5e8e4;font-size:11px}
  .joystick{position:absolute;left:22px;bottom:calc(28px + env(safe-area-inset-bottom));width:132px;height:132px;border-radius:50%;background:radial-gradient(circle,#ffffff12 0 43%,#10182099 44% 100%);border:2px solid #ffffff75;box-shadow:inset 0 0 0 8px #ffffff12,0 8px 24px #0008;backdrop-filter:blur(3px);touch-action:none;display:grid;place-items:center}
  .joystick:before{content:"";position:absolute;width:76px;height:76px;border-radius:50%;border:1px solid #ffffff35;box-shadow:inset 0 0 14px #0005;pointer-events:none}
  .stick{width:54px;height:54px;border-radius:50%;background:linear-gradient(145deg,#f4f5f2,#aeb8b7);border:2px solid #ffffffd9;box-shadow:0 4px 12px #0009,inset 0 -4px 8px #52605f55;pointer-events:none;will-change:transform}
  .jump{position:absolute;right:24px;bottom:calc(48px + env(safe-area-inset-bottom));width:76px;height:76px;border-radius:50%;background:#d5a43d;color:#17130a;border:3px solid #fff8;font-size:12px}
  .icon-button{display:grid;place-items:center;padding:10px}
  .icon-button img{width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none}
  .run.icon-button,.camera-btn.icon-button,.vehicle-enter.icon-button{width:58px;height:58px;border-radius:50%;padding:11px}
  .jump.icon-button{padding:15px}

  .run,.camera-btn,.vehicle-enter,.accelerate,.brake{position:absolute;border:2px solid #ffffffbb;color:#fff;background:#18231fdc;border-radius:14px;padding:12px 14px;font-size:10px;box-shadow:0 5px 16px #0008;touch-action:none}
  .run{left:28px;bottom:calc(170px + env(safe-area-inset-bottom))}
  .camera-btn{right:22px;top:128px}
  .vehicle-enter{right:22px;bottom:calc(140px + env(safe-area-inset-bottom));}
  .vehicle-controls[hidden]{display:none}
  .accelerate{right:24px;bottom:calc(45px + env(safe-area-inset-bottom));width:88px;height:72px;background:#247b49}
  .brake{right:122px;bottom:calc(45px + env(safe-area-inset-bottom));width:88px;height:72px;background:#9b3c32}
  .run.active{background:#d5a43d;color:#17130a}
  .footer{position:absolute;bottom:8px;left:0;right:0;text-align:center;color:#ffffff75;font-size:8px;letter-spacing:1.5px;pointer-events:none}
  @media(min-width:700px){.joystick{left:42px;bottom:42px;width:140px;height:140px}.jump{right:42px;bottom:58px}.location,.hint{top:86px}}
`;
document.head.append(style);

const canvas = document.querySelector<HTMLCanvasElement>("#game-canvas")!;
const engine = new Engine(canvas, true, { antialias: true, adaptToDeviceRatio: true, stencil: true });
const scene = new Scene(engine);
scene.clearColor = new Color4(0.55, 0.72, 0.79, 1);
scene.collisionsEnabled = true;

const camera = new ArcRotateCamera("third-person-camera", -Math.PI / 2, 1.12, 8, new Vector3(0, 1.4, 0), scene);
camera.lowerRadiusLimit = 5;
camera.upperRadiusLimit = 10;
camera.lowerBetaLimit = 0.75;
camera.upperBetaLimit = 1.35;
camera.panningSensibility = 0;
camera.wheelPrecision = 80;
camera.attachControl(canvas, true);

const ambient = new HemisphericLight("ambient", new Vector3(0, 1, 0), scene);
ambient.intensity = 0.78;
const sun = new DirectionalLight("sun", new Vector3(-0.5, -1, 0.35), scene);
sun.position = new Vector3(20, 35, -20);
sun.intensity = 0.75;

function material(name: string, color: Color3): StandardMaterial {
  const mat = new StandardMaterial(name, scene);
  mat.diffuseColor = color;
  mat.specularColor = new Color3(0.08, 0.08, 0.08);
  return mat;
}
const grassMat = material("grass", new Color3(0.28, 0.39, 0.27));
const roadMat = material("asphalt", new Color3(0.16, 0.18, 0.18));
const sidewalkMat = material("sidewalk", new Color3(0.55, 0.55, 0.49));
const whiteMat = material("road-markings", new Color3(0.88, 0.86, 0.76));
const buildingMats = [
  material("warm-building", new Color3(0.72, 0.57, 0.40)),
  material("cream-building", new Color3(0.78, 0.75, 0.63)),
  material("blue-building", new Color3(0.40, 0.56, 0.59)),
  material("brick-building", new Color3(0.56, 0.37, 0.29))
];
const darkMat = material("windows", new Color3(0.16, 0.27, 0.30));
const roofMat = material("roof", new Color3(0.28, 0.25, 0.22));

const ground = MeshBuilder.CreateGround("city-ground", { width: 100, height: 100 }, scene);
ground.material = grassMat;
ground.checkCollisions = true;

const road = MeshBuilder.CreateGround("main-road", { width: 16, height: 90 }, scene);
road.position.y = 0.025;
road.material = roadMat;
const sidewalkL = MeshBuilder.CreateBox("left-sidewalk", { width: 3, height: 0.18, depth: 90 }, scene);
sidewalkL.position.set(-9.5, 0.09, 0); sidewalkL.material = sidewalkMat; sidewalkL.checkCollisions = true;
const sidewalkR = sidewalkL.clone("right-sidewalk")!;
sidewalkR.position.x = 9.5;
for (let z = -40; z <= 40; z += 10) {
  const stripe = MeshBuilder.CreateBox("lane-marking", { width: 0.18, height: 0.035, depth: 4 }, scene);
  stripe.position.set(0, 0.055, z); stripe.material = whiteMat;
}

function makeBuilding(name: string, x: number, z: number, w: number, h: number, d: number, color: StandardMaterial) {
  // Fachadas urbanas com escala arquitetônica, vãos repetidos, molduras, sacadas e acabamento.
  const trim = material(name + "-facade-trim", new Color3(0.78, 0.74, 0.65));
  const frame = material(name + "-window-frame", new Color3(0.19, 0.22, 0.22));
  const balcony = material(name + "-balcony-metal", new Color3(0.25, 0.29, 0.28));
  const body = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
  body.position.set(x, h / 2 + 0.18, z);
  body.material = color;
  body.checkCollisions = true;

  const plinth = MeshBuilder.CreateBox(name + "-base-course", { width: w + 0.18, height: 0.42, depth: d + 0.18 }, scene);
  plinth.position.set(x, 0.39, z); plinth.material = trim; plinth.checkCollisions = true;
  const roof = MeshBuilder.CreateBox(name + "-roof-parapet", { width: w + 0.42, height: 0.38, depth: d + 0.42 }, scene);
  roof.position.set(x, h + 0.38, z); roof.material = roofMat; roof.checkCollisions = true;
  const cornice = MeshBuilder.CreateBox(name + "-roof-cornice", { width: w + 0.55, height: 0.16, depth: d + 0.55 }, scene);
  cornice.position.set(x, h + 0.16, z); cornice.material = trim;

  const floors = Math.max(1, Math.floor(h / 2.5));
  const columns = Math.max(2, Math.floor(w / 2.7));
  for (let floor = 0; floor < floors; floor++) {
    const y = 1.55 + floor * 2.5;
    for (let col = 0; col < columns; col++) {
      const wx = x - w * 0.36 + col * (w * 0.72 / Math.max(1, columns - 1));
      const window = MeshBuilder.CreateBox(name + "-glazed-window", { width: 1.02, height: 1.18, depth: 0.09 }, scene);
      window.position.set(wx, y, z - d / 2 - 0.055); window.material = darkMat;
      const top = MeshBuilder.CreateBox(name + "-window-header", { width: 1.16, height: 0.09, depth: 0.14 }, scene);
      top.position.set(wx, y + 0.64, z - d / 2 - 0.07); top.material = frame;
      const sill = MeshBuilder.CreateBox(name + "-window-sill", { width: 1.2, height: 0.12, depth: 0.2 }, scene);
      sill.position.set(wx, y - 0.65, z - d / 2 - 0.08); sill.material = trim;
      if (floor > 0 && col % 2 === 0) {
        const balconyDeck = MeshBuilder.CreateBox(name + "-balcony-deck", { width: 1.45, height: 0.12, depth: 0.62 }, scene);
        balconyDeck.position.set(wx, y - 0.72, z - d / 2 - 0.34); balconyDeck.material = trim;
        const rail = MeshBuilder.CreateBox(name + "-balcony-rail", { width: 1.42, height: 0.48, depth: 0.07 }, scene);
        rail.position.set(wx, y - 0.43, z - d / 2 - 0.62); rail.material = balcony;
      }
    }
  }
  // Faixas horizontais e pilares de canto dão leitura de prédio construído, não de bloco liso.
  for (const y of [0.72, 3.0, 5.5, h - 0.12]) {
    if (y < h) {
      const band = MeshBuilder.CreateBox(name + "-facade-band", { width: w + 0.12, height: 0.12, depth: d + 0.12 }, scene);
      band.position.set(x, y, z); band.material = trim;
    }
  }
  for (const side of [-1, 1]) {
    const corner = MeshBuilder.CreateBox(name + "-corner-pilaster", { width: 0.18, height: h, depth: 0.2 }, scene);
    corner.position.set(x + side * (w / 2 - 0.1), h / 2 + 0.18, z - d / 2 - 0.08);
    corner.material = trim;
  }
}

function createSpawnStation() {
  // Estação Santa RP — arquitetura urbana brasileira contemporânea, com fachada envidraçada,
  // marquise, área interna visível, bilheteria, catracas, bancos e sinalização.
  const stone = material("station-warm-concrete", new Color3(0.66, 0.65, 0.59));
  const stoneLight = material("station-light-stone", new Color3(0.78, 0.76, 0.69));
  const charcoal = material("station-charcoal-metal", new Color3(0.12, 0.16, 0.17));
  const metal = material("station-brushed-metal", new Color3(0.31, 0.35, 0.34));
  const glass = material("station-blue-glass", new Color3(0.16, 0.30, 0.34));
  glass.alpha = 0.48;
  glass.specularColor = new Color3(0.8, 0.88, 0.9);
  const floorMat = material("station-interior-floor", new Color3(0.48, 0.49, 0.46));
  const wood = material("station-wood-seats", new Color3(0.34, 0.22, 0.14));
  const gold = material("station-santa-gold", new Color3(0.78, 0.55, 0.20));
  const lampMat = material("station-canopy-emissive-lamp", new Color3(0.78, 0.55, 0.20));
  lampMat.emissiveColor = new Color3(0.38, 0.25, 0.08);
  const green = material("station-sign-green", new Color3(0.08, 0.28, 0.22));
  const plazaMat = material("station-plaza-paving", new Color3(0.48, 0.49, 0.45));
  const facadePanel = material("station-facade-panel", new Color3(0.72, 0.71, 0.66));
  const bronze = material("station-bronze-details", new Color3(0.43, 0.32, 0.19));
  const ceilingMat = material("station-ceiling", new Color3(0.30, 0.34, 0.33));
  const pavingDark = material("station-paving-joints", new Color3(0.36, 0.38, 0.36));

  const box = (name: string, w: number, h: number, d: number, x: number, y: number, z: number, mat: StandardMaterial, collision = false) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(x, y, z); m.material = mat; m.checkCollisions = collision; return m;
  };

  const plaza = MeshBuilder.CreateGround("station-arrival-plaza", { width: 22, height: 26 }, scene);
  plaza.position.set(-2.4, 0.055, -7); plaza.material = plazaMat; plaza.checkCollisions = true;

  // Piso e estrutura principal: laterais e fundo deixam a fachada frontal aberta e envidraçada.
  const floor = MeshBuilder.CreateGround("station-interior-floor", { width: 15.2, height: 17.2 }, scene);
  floor.position.set(-20, 0.12, -7); floor.material = floorMat; floor.checkCollisions = true;
  box("station-rear-wall", 0.42, 5.0, 17.2, -27.55, 2.65, -7, stone, true);
  box("station-left-side-wall", 15.2, 5.0, 0.42, -20, 2.65, -15.55, stone, true);
  box("station-right-side-wall", 15.2, 5.0, 0.42, -20, 2.65, 1.55, stone, true);
  box("station-roof-slab", 16.0, 0.48, 18.0, -20, 5.25, -7, charcoal, true);
  box("station-roof-front-edge", 0.34, 0.7, 18.2, -11.95, 5.0, -7, stoneLight);
  box("station-roof-rear-edge", 0.34, 0.7, 18.2, -28.05, 5.0, -7, stoneLight);

  // Fachada de vidro em módulos, com caixilhos metálicos e portas duplas centrais.
  for (const z of [-13.9, -10.8, -7.7, -4.6, -1.5]) {
    box("station-front-glass-panel", 0.13, 3.65, 2.85, -12.18, 2.25, z, glass);
    box("station-glass-frame", 0.18, 3.85, 0.12, -12.06, 2.25, z - 1.48, metal);
    box("station-glass-frame", 0.18, 3.85, 0.12, -12.06, 2.25, z + 1.48, metal);
  }
  box("station-front-top-beam", 0.42, 0.34, 17.9, -12.0, 4.22, -7, charcoal);
  box("station-front-base", 0.32, 0.26, 17.9, -12.0, 0.48, -7, charcoal);
  box("station-entry-door-left", 0.12, 2.65, 1.0, -12.0, 1.78, -7.55, glass);
  box("station-entry-door-right", 0.12, 2.65, 1.0, -12.0, 1.78, -6.45, glass);
  for (const z of [-7.02, -6.48]) box("station-door-handle", 0.08, 0.72, 0.055, -11.88, 1.78, z, gold);

  // Marquise de entrada com forro, iluminação e pilares.
  box("station-entry-canopy", 4.2, 0.34, 18.5, -10.35, 4.48, -7, charcoal);
  box("station-canopy-underside", 3.9, 0.08, 17.9, -10.35, 4.28, -7, stoneLight);
  for (const z of [-15.3, -7, 1.3]) {
    box("station-canopy-column", 0.34, 4.2, 0.34, -8.55, 2.2, z, metal, true);
    box("station-column-base", 0.58, 0.22, 0.58, -8.55, 0.22, z, charcoal);
  }
  for (const z of [-13.8, -10.2, -6.6, -3.0, 0.6]) {
    box("station-canopy-light", 0.48, 0.08, 0.34, -10.2, 4.22, z, lampMat);
  }

  // Painel principal e letreiro legível.
  box("station-sign-panel", 0.28, 1.05, 10.8, -12.0, 5.85, -7, green);
  const signTexture = new DynamicTexture("station-main-sign-texture", { width: 1200, height: 220 }, scene, false);
  signTexture.drawText("ESTAÇÃO SANTA RP", 55, 150, "bold 104px Arial", "#f5e5bd", "#123b30", true);
  const signMat = new StandardMaterial("station-main-sign-material", scene);
  signMat.diffuseTexture = signTexture; signMat.emissiveColor = new Color3(0.48, 0.38, 0.19); signMat.disableLighting = true;
  const signFace = MeshBuilder.CreatePlane("station-main-sign-face", { width: 10.2, height: 0.9 }, scene);
  signFace.position.set(-11.82, 5.85, -7); signFace.rotation.y = Math.PI / 2; signFace.material = signMat;

  // Segunda pele arquitetônica: molduras profundas, brises verticais e painéis de fachada.
  // Os elementos ficam concentrados na estrutura existente para manter o desempenho no celular.
  box("station-entry-portal-left", 0.48, 4.45, 0.42, -11.72, 2.35, -8.22, bronze);
  box("station-entry-portal-right", 0.48, 4.45, 0.42, -11.72, 2.35, -5.78, bronze);
  box("station-entry-portal-header", 0.5, 0.34, 2.9, -11.72, 4.48, -7, bronze);
  for (const z of [-15.0, -12.0, -9.0, -5.0, -2.0, 1.0]) {
    box("station-glass-mullion", 0.2, 3.82, 0.14, -12.0, 2.24, z, charcoal);
  }
  // Brises e frisos laterais quebram a aparência de paredes lisas.
  for (const x of [-26.9, -24.2, -21.5, -18.8, -16.1, -13.4]) {
    box("station-side-facade-fin", 0.12, 3.65, 0.22, x, 2.45, -15.28, bronze);
    box("station-side-facade-fin", 0.12, 3.65, 0.22, x, 2.45, 1.28, bronze);
  }
  for (const y of [1.0, 2.15, 3.3, 4.35]) {
    box("station-side-facade-joint", 15.1, 0.055, 0.08, -20, y, -15.29, facadePanel);
    box("station-side-facade-joint", 15.1, 0.055, 0.08, -20, y, 1.29, facadePanel);
  }
  // Forro interno com vigas aparentes e iluminação linear.
  box("station-interior-ceiling", 14.9, 0.12, 16.8, -20, 4.92, -7, ceilingMat);
  for (const z of [-14.0, -10.5, -7.0, -3.5, 0.0]) {
    box("station-ceiling-beam", 14.7, 0.18, 0.16, -20, 4.78, z, metal);
    box("station-linear-light", 11.8, 0.045, 0.12, -20, 4.66, z, lampMat);
  }
  // Painel de acabamento na frente da cobertura e pingadeira metálica.
  box("station-canopy-front-fascia", 0.42, 0.52, 18.65, -8.22, 4.48, -7, charcoal);
  box("station-canopy-bronze-inlay", 0.045, 0.12, 18.45, -7.99, 4.36, -7, bronze);
  // Paginação da praça: juntas discretas para dar escala e leitura ao piso.
  for (let x = -12; x <= 8; x += 4) {
    box("station-plaza-paving-joint", 0.035, 0.018, 24, x, 0.068, -7, pavingDark);
  }
  for (let z = -19; z <= 5; z += 4) {
    box("station-plaza-paving-joint", 22, 0.018, 0.035, -2.4, 0.069, z, pavingDark);
  }

  // Interior visível através dos vidros: bilheteria, catracas, bancos e painel de horários.
  box("station-ticket-counter", 0.85, 1.08, 4.2, -24.4, 0.72, -7, stoneLight);
  box("station-ticket-counter-top", 1.0, 0.12, 4.35, -24.25, 1.31, -7, charcoal);
  box("station-ticket-window", 0.12, 1.15, 3.6, -23.55, 2.35, -7, glass);
  for (const z of [-11.0, -8.3, -5.6, -2.9]) {
    box("station-turnstile-base", 1.25, 0.92, 0.22, -17.2, 0.58, z, metal);
    box("station-turnstile-arm", 1.25, 0.06, 0.07, -17.2, 1.08, z, gold);
  }
  for (const z of [-12.2, -7, -1.8]) {
    box("station-waiting-bench-seat", 2.8, 0.16, 0.62, -20.1, 0.62, z, wood);
    box("station-waiting-bench-back", 2.8, 0.72, 0.12, -20.1, 1.0, z - 0.25, wood);
    for (const x of [-21.2, -19.0]) box("station-bench-leg", 0.12, 0.58, 0.5, x, 0.32, z, metal);
  }
  box("station-information-screen", 0.16, 1.15, 2.8, -19.0, 3.15, -14.7, charcoal);
  const screenTexture = new DynamicTexture("station-information-texture", { width: 512, height: 220 }, scene, false);
  screenTexture.drawText("INFORMAÇÕES", 28, 85, "bold 42px Arial", "#f4d58a", "#17332d", true);
  screenTexture.drawText("EMBARQUE  •  HORÁRIOS", 28, 150, "bold 22px Arial", "#ffffff", "#17332d", true);
  const screenMat = new StandardMaterial("station-information-screen-material", scene);
  screenMat.diffuseTexture = screenTexture; screenMat.emissiveColor = new Color3(0.35, 0.42, 0.32); screenMat.disableLighting = true;
  const screenFace = MeshBuilder.CreatePlane("station-information-screen-face", { width: 2.55, height: 0.98 }, scene);
  screenFace.position.set(-18.88, 3.15, -14.6); screenFace.rotation.y = Math.PI / 2; screenFace.material = screenMat;

  // Piso tátil, calçada, jardins baixos, bancos externos e postes.
  const tactileMat = material("station-accessible-yellow", new Color3(0.88, 0.69, 0.27));
  box("station-tactile-guidance", 0.34, 0.035, 18.0, -4.1, 0.105, -7, tactileMat);
  for (const z of [-16.0, 2.0]) {
    box("station-planter", 1.55, 0.62, 3.2, -5.7, 0.36, z, stoneLight);
    const shrub = MeshBuilder.CreateSphere("station-landscape-shrub", { diameter: 1.35, segments: 16 }, scene);
    shrub.position.set(-5.7, 0.95, z); shrub.scaling.y = 0.62; shrub.material = grassMat;
    box("station-exterior-bench", 0.62, 0.15, 2.0, -2.9, 0.65, z, wood);
    for (const dz of [-0.72, 0.72]) box("station-exterior-bench-leg", 0.5, 0.58, 0.12, -2.9, 0.32, z + dz, metal);
  }
  for (const z of [-18.0, 4.0]) {
    const pole = MeshBuilder.CreateCylinder("station-plaza-light-pole", { height: 5.6, diameter: 0.12, tessellation: 16 }, scene);
    pole.position.set(1.0, 2.8, z); pole.material = charcoal;
    box("station-plaza-light-head", 0.72, 0.16, 0.38, 1.0, 5.55, z, gold);
  }
  for (let i = 0; i < 6; i++) {
    const stripe = box("station-crosswalk-stripe", 3.0, 0.04, 0.42, 2.0, 0.075, -10.5 + i * 1.25, whiteMat);
  }
}


// Lobby aberto Santa RP — praça urbana inspirada no conceito Plaza escolhido.
// O modelo original do Sketchfab ainda depende de download autenticado; esta versão
// constrói a área no Babylon.js sem afirmar que o GLB original foi importado.
function createOpenLobbyAndShops() {
  const paving = material("lobby-paving", new Color3(0.58, 0.58, 0.52));
  const pavingAlt = material("lobby-paving-alt", new Color3(0.49, 0.51, 0.48));
  const trim = material("lobby-trim", new Color3(0.82, 0.78, 0.67));
  const dark = material("shop-dark-metal", new Color3(0.16, 0.20, 0.20));
  const glass = material("shop-glass", new Color3(0.20, 0.36, 0.39));
  glass.alpha = 0.72;
  const green = material("lobby-planter-green", new Color3(0.22, 0.36, 0.23));
  const wood = material("lobby-bench-wood", new Color3(0.36, 0.24, 0.15));
  const gold = material("lobby-sign-gold", new Color3(0.78, 0.57, 0.22));
  const makeBox = (name: string, w: number, h: number, d: number, x: number, y: number, z: number, mat: StandardMaterial, collide = false) => {
    const m = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position.set(x, y, z); m.material = mat; m.checkCollisions = collide; return m;
  };

  // Praça principal aberta, sem portões nem edifício de entrada.
  const plaza = MeshBuilder.CreateGround("santa-open-lobby-plaza", { width: 31, height: 25 }, scene);
  plaza.position.set(0, 0.075, -7); plaza.material = paving; plaza.checkCollisions = true;
  for (let x = -13; x <= 13; x += 6.5) {
    const joint = MeshBuilder.CreateBox("lobby-paving-joint", { width: 0.035, height: 0.018, depth: 24 }, scene);
    joint.position.set(x, 0.09, -7); joint.material = pavingAlt;
  }
  for (let z = -18; z <= 4; z += 5.5) {
    const joint = MeshBuilder.CreateBox("lobby-paving-joint", { width: 30, height: 0.018, depth: 0.035 }, scene);
    joint.position.set(0, 0.091, z); joint.material = pavingAlt;
  }

  // Canteiros baixos, árvores simples e bancos para a praça não ficar vazia.
  for (const x of [-12.5, 12.5]) {
    for (const z of [-15.5, 1.5]) {
      makeBox("lobby-planter", 2.1, 0.55, 3.2, x, 0.35, z, trim, true);
      const bush = MeshBuilder.CreateSphere("lobby-shrub", { diameter: 1.65, segments: 12 }, scene);
      bush.position.set(x, 0.95, z); bush.scaling.y = 0.55; bush.material = green;
    }
  }
  for (const z of [-15, 1]) {
    makeBox("lobby-bench-seat", 2.5, 0.16, 0.55, -7.8, 0.62, z, wood);
    makeBox("lobby-bench-back", 2.5, 0.62, 0.13, -7.8, 0.96, z - 0.22, wood);
    for (const x of [-8.7, -6.9]) makeBox("lobby-bench-leg", 0.12, 0.58, 0.48, x, 0.32, z, dark);
  }

  // Comércio de rua em escala baixa: fachadas de roupas, lanchonete e lojas decorativas.
  function shop(name: string, x: number, z: number, sign: string, facade: StandardMaterial) {
    makeBox(name + "-building", 8.2, 4.4, 6.0, x, 2.2, z, facade, true);
    makeBox(name + "-roof", 8.55, 0.24, 6.35, x, 4.48, z, dark);
    makeBox(name + "-shopfront-glass", 0.12, 2.45, 5.0, x - 4.12, 1.75, z, glass);
    makeBox(name + "-door", 0.16, 2.25, 1.15, x - 4.2, 1.62, z, dark);
    makeBox(name + "-awning", 1.0, 0.22, 6.3, x - 4.55, 3.12, z, gold);
    makeBox(name + "-sign-panel", 0.16, 0.82, 5.2, x - 4.2, 3.85, z, dark);
    const tex = new DynamicTexture(name + "-sign-texture", { width: 768, height: 150 }, scene, false);
    tex.drawText(sign, 25, 105, "bold 62px Arial", "#f5e8c8", "#1c2928", true);
    const signMat = new StandardMaterial(name + "-sign-material", scene);
    signMat.diffuseTexture = tex; signMat.emissiveColor = new Color3(0.22, 0.18, 0.09); signMat.disableLighting = true;
    const face = MeshBuilder.CreatePlane(name + "-sign-face", { width: 4.9, height: 0.72 }, scene);
    face.position.set(x - 4.095, 3.85, z); face.rotation.y = Math.PI / 2; face.material = signMat;
    // Moldura e vitrines dão leitura de comércio sem criar interior pesado.
    makeBox(name + "-window-sill", 0.24, 0.14, 5.2, x - 4.18, 0.48, z, trim);
  }
  shop("clothing-store", 20, -5, "MODA", buildingMats[2]);
  shop("snack-bar", 20, 4, "LANCHONETE", buildingMats[0]);
  shop("decorative-store-a", 20, -14, "COMÉRCIO", buildingMats[1]);
  shop("decorative-store-b", 20, -23, "LOJA", buildingMats[3]);

  // Rua comercial e calçada conectadas à malha viária existente.
  const shopWalk = MeshBuilder.CreateGround("lobby-commercial-sidewalk", { width: 8, height: 34 }, scene);
  shopWalk.position.set(14.5, 0.065, -12); shopWalk.material = sidewalkMat; shopWalk.checkCollisions = true;
  const crossStreet = MeshBuilder.CreateGround("lobby-commercial-street", { width: 15, height: 34 }, scene);
  crossStreet.position.set(27, 0.035, -12); crossStreet.material = roadMat;
  for (let z = -27; z <= 3; z += 8) {
    const dash = MeshBuilder.CreateBox("commercial-road-marking", { width: 0.16, height: 0.035, depth: 3.2 }, scene);
    dash.position.set(27, 0.06, z); dash.material = whiteMat;
  }
}
createOpenLobbyAndShops();

createSpawnStation();

makeBuilding("market", 18, -12, 10, 4, 9, buildingMats[0]);
makeBuilding("residential-a", -19, 18, 9, 7, 10, buildingMats[2]);
makeBuilding("residential-b", 19, 17, 10, 6, 11, buildingMats[3]);
makeBuilding("clinic", -20, 37, 11, 5, 10, buildingMats[1]);
makeBuilding("apartments", 20, 38, 10, 10, 12, buildingMats[0]);

/*
 * Modelos 3D realistas externos em GLB (CC0 1.0).
 * O carregamento é feito uma vez por modelo; as cópias reutilizam a mesma geometria.
 * Se a conexão falhar, os prédios de geometria acima continuam visíveis como fallback.
 */
async function addGlbDistrict(
  url: string,
  modelName: string,
  placements: Array<{ x: number; z: number; scale: number }>
) {
  try {
    const parsed = new URL(url, window.location.href);
    const baseUrl = parsed.href.slice(0, parsed.href.lastIndexOf("/") + 1);
    const fileName = parsed.pathname.split("/").pop()!;
    const imported = await SceneLoader.ImportMeshAsync("", baseUrl, fileName, scene);
    const rootMesh = imported.meshes[0];
    if (!rootMesh) throw new Error("GLB sem malha raiz");

    rootMesh.name = modelName;
    rootMesh.position.set(placements[0].x, 0, placements[0].z);
    rootMesh.scaling.setAll(placements[0].scale);

    for (const mesh of imported.meshes) {
      if (mesh.getTotalVertices() > 0) mesh.checkCollisions = true;
    }

    for (let i = 1; i < placements.length; i++) {
      const copy = rootMesh.clone(modelName + "-copy-" + i, null, false);
      if (!copy) continue;
      copy.position.set(placements[i].x, 0, placements[i].z);
      copy.scaling.setAll(placements[i].scale);
      copy.checkCollisions = true;
    }
  } catch (error) {
    console.warn("Não foi possível carregar o modelo 3D " + modelName, error);
  }
}

// Centro: prédio urbano com fachadas texturizadas e equipamentos no telhado.
void addGlbDistrict(
  "/assets/models/predio_apartamentos.glb",
  "santa-realistic-city-building",
  [
    { x: -29, z: -30, scale: 5.2 },
    { x: 29, z: -30, scale: 5.2 },
    { x: -29, z: 10, scale: 5.2 }
  ]
);

// Bairro residencial: casas de dois andares com tijolo, telhado e janelas texturizadas.
void addGlbDistrict(
  "/assets/models/casa_media.glb",
  "santa-realistic-house",
  [
    { x: 29, z: 10, scale: 4.2 },
    { x: -29, z: 30, scale: 4.2 },
    { x: 29, z: 30, scale: 4.2 }
  ]
);

// Árvores de ipê-amarelo para dar identidade brasileira às ruas do centro.
void addGlbDistrict(
  "/assets/models/ipe_amarelo.glb",
  "santa-ipe-amarelo",
  [
    { x: -12, z: -34, scale: 1.4 },
    { x: 12, z: -34, scale: 1.4 },
    { x: -12, z: -4, scale: 1.4 },
    { x: 12, z: -4, scale: 1.4 },
    { x: -12, z: 26, scale: 1.4 },
    { x: 12, z: 26, scale: 1.4 }
  ]
);


// A simple bus terminal behind the station, reserved for the future bus job.
const terminal = MeshBuilder.CreateGround("bus-terminal", { width: 18, height: 12 }, scene);
terminal.position.set(-18, 0.04, -22);
terminal.material = sidewalkMat;
for (let i = 0; i < 3; i++) {
  const bay = MeshBuilder.CreateBox("bus-bay-line", { width: 0.12, height: 0.04, depth: 9 }, scene);
  bay.position.set(-24 + i * 6, 0.08, -22); bay.material = whiteMat;
}



// Terminal de ônibus Santa RP — primeira entrega executada pelo City Builder.
// A área fica atrás da estação e preserva os controles e a câmera existentes.
const terminalConcrete = material("terminal-concrete", new Color3(0.66, 0.67, 0.63));
const terminalMetal = material("terminal-metal", new Color3(0.17, 0.22, 0.23));
const terminalRoof = material("terminal-roof", new Color3(0.22, 0.27, 0.28));
const terminalGlass = material("terminal-glass", new Color3(0.23, 0.38, 0.39));
terminal.position.set(-18, 0.045, -22);
terminal.checkCollisions = true;

// Caminho acessível ligando o terminal à praça da estação.
const terminalWalk = MeshBuilder.CreateGround("terminal-station-walkway", { width: 6, height: 8 }, scene);
terminalWalk.position.set(-18, 0.052, -14);
terminalWalk.material = terminalConcrete;
terminalWalk.checkCollisions = true;

// Cobertura longa com pilares e painel de vidro contra chuva e vento.
const shelterRoof = MeshBuilder.CreateBox("terminal-shelter-roof", { width: 16, height: 0.32, depth: 4.8 }, scene);
shelterRoof.position.set(-18, 3.65, -22.2);
shelterRoof.material = terminalRoof;
for (const x of [-25.4, -18, -10.6]) {
  const post = MeshBuilder.CreateBox("terminal-shelter-post", { width: 0.24, height: 3.45, depth: 0.24 }, scene);
  post.position.set(x, 1.78, -20.2);
  post.material = terminalMetal;
  post.checkCollisions = true;
}
const backGlass = MeshBuilder.CreateBox("terminal-back-glass", { width: 15.2, height: 2.15, depth: 0.12 }, scene);
backGlass.position.set(-18, 1.95, -24.35);
backGlass.material = terminalGlass;
const fascia = MeshBuilder.CreateBox("terminal-sign-panel", { width: 10.5, height: 0.72, depth: 0.18 }, scene);
fascia.position.set(-18, 3.08, -19.72);
fascia.material = terminalMetal;
const terminalSignTexture = new DynamicTexture("terminal-sign-texture", { width: 1024, height: 160 }, scene, false);
terminalSignTexture.drawText("TERMINAL SANTA RP", 45, 108, "bold 76px Arial", "#f4d58a", "#172324", true);
const terminalSignMat = new StandardMaterial("terminal-sign-material", scene);
terminalSignMat.diffuseTexture = terminalSignTexture;
terminalSignMat.emissiveColor = new Color3(0.65, 0.52, 0.28);
terminalSignMat.disableLighting = true;
const terminalSignFace = MeshBuilder.CreatePlane("terminal-sign-face", { width: 9.8, height: 0.62 }, scene);
terminalSignFace.position.set(-18, 3.08, -19.61);
terminalSignFace.material = terminalSignMat;

// Bancos, lixeiras e identificação dos pontos de embarque.
for (let i = 0; i < 3; i++) {
  const x = -23 + i * 5;
  const seat = MeshBuilder.CreateBox("terminal-bench-seat", { width: 2.1, height: 0.16, depth: 0.48 }, scene);
  seat.position.set(x, 0.62, -23.5);
  seat.material = roofMat;
  for (const dx of [-0.82, 0.82]) {
    const leg = MeshBuilder.CreateBox("terminal-bench-leg", { width: 0.12, height: 0.58, depth: 0.12 }, scene);
    leg.position.set(x + dx, 0.31, -23.5);
    leg.material = terminalMetal;
  }
  const baySign = MeshBuilder.CreateBox("terminal-bay-sign", { width: 0.12, height: 1.25, depth: 0.72 }, scene);
  baySign.position.set(x, 1.8, -19.75);
  baySign.material = terminalMetal;
}
const bin = MeshBuilder.CreateCylinder("terminal-bin", { height: 0.85, diameter: 0.42, tessellation: 12 }, scene);
bin.position.set(-10.4, 0.47, -23.2);
bin.material = terminalMetal;

const carMat = material("car-paint", new Color3(0.72, 0.12, 0.09));
const tireMat = material("car-tires", new Color3(0.045, 0.05, 0.055));
const glassMat = material("car-glass", new Color3(0.12, 0.24, 0.29));
const car = MeshBuilder.CreateBox("santa-car-body", {width:2.05,height:0.62,depth:4.1}, scene);
car.position.set(4,0.55,10); car.material = carMat; car.isVisible = true;
const cabin = MeshBuilder.CreateBox("santa-car-cabin", {width:1.65,height:0.72,depth:2.05}, scene);
cabin.parent = car; cabin.position.set(0,0.62,-0.15); cabin.material = glassMat; cabin.isVisible = true;
const wheels: Mesh[] = [];
for (const x of [-1.02,1.02]) for (const z of [-1.3,1.3]) {
  const wheel = MeshBuilder.CreateCylinder("car-wheel",{diameter:0.72,height:0.24,tessellation:16},scene);
  wheel.parent = car; wheel.position.set(x,-0.12,z); wheel.rotation.z = Math.PI/2; wheel.material = tireMat; wheel.isVisible = true; wheels.push(wheel);
}
const player = MeshBuilder.CreateCapsule("player-character", { radius: 0.42, height: 1.8, subdivisions: 4 }, scene);
player.material = material("player-clothes", new Color3(0.12, 0.20, 0.27));
player.position.set(-4.2, 0.92, -7);
player.ellipsoid = new Vector3(0.42, 0.9, 0.42);
player.checkCollisions = true;
const head = MeshBuilder.CreateSphere("player-head", { diameter: 0.58, segments: 12 }, scene);
head.parent = player; head.position.y = 0.98;
head.material = material("player-skin", new Color3(0.68, 0.49, 0.36));
camera.lockedTarget = player;

const welcome = document.querySelector<HTMLElement>("#welcome")!;
const hud = document.querySelector<HTMLElement>("#hud")!;
document.querySelector<HTMLButtonElement>("#play")!.addEventListener("click", () => {
  welcome.style.display = "none";
  hud.hidden = false;
  document.querySelector("#hint")!.textContent = "Arraste o controle para caminhar";
});

let moveX = 0;
let moveY = 0;
let running = false;
let driving = false;
let throttle = 0;
let braking = 0;
let carSpeed = 0;
let cameraClose = false;
let verticalSpeed = 0;
let grounded = true;
const joystick = document.querySelector<HTMLElement>("#joystick")!;
const stick = document.querySelector<HTMLElement>("#stick")!;
let joystickPointer: number | null = null;
function updateJoystick(event: PointerEvent) {
  const rect = joystick.getBoundingClientRect();
  const dx = event.clientX - (rect.left + rect.width / 2);
  const dy = event.clientY - (rect.top + rect.height / 2);
  const max = rect.width * 0.34;
  const length = Math.hypot(dx, dy);
  const scale = length > max ? max / length : 1;
  const x = dx * scale;
  const y = dy * scale;
  moveX = x / max;
  moveY = -y / max;
  stick.style.transform = `translate(${x}px,${y}px)`;
}
joystick.addEventListener("pointerdown", event => {
  joystickPointer = event.pointerId;
  joystick.setPointerCapture(event.pointerId);
  updateJoystick(event);
});
joystick.addEventListener("pointermove", event => {
  if (event.pointerId === joystickPointer) updateJoystick(event);
});
function releaseJoystick(event: PointerEvent) {
  if (event.pointerId !== joystickPointer) return;
  joystickPointer = null; moveX = 0; moveY = 0; stick.style.transform = "translate(0,0)";
}
joystick.addEventListener("pointerup", releaseJoystick);
joystick.addEventListener("pointercancel", releaseJoystick);


const runButton = document.querySelector<HTMLButtonElement>("#run")!;
runButton.addEventListener("pointerdown", e => { e.preventDefault(); running = !running; runButton.classList.toggle("active", running); });
const enterButton = document.querySelector<HTMLButtonElement>("#vehicle-enter")!;
const vehicleControls = document.querySelector<HTMLElement>("#vehicle-controls")!;
enterButton.addEventListener("click", () => {
  if (!driving) {
    const distance = Vector3.Distance(player.position, car.position);
    if (distance > 7) { document.querySelector("#hint")!.textContent = "Chegue perto do carro para entrar"; return; }
    driving = true; player.isVisible = false; head.isVisible = false;
    camera.lockedTarget = car; vehicleControls.hidden = false; runButton.hidden = true;
    document.querySelector("#hint")!.textContent = "Use o joystick para virar e os pedais para dirigir";
    enterButton.setAttribute("aria-label", "Sair do carro");
  } else {
    driving = false; player.position.x = car.position.x + 2.4; player.position.z = car.position.z;
    player.isVisible = true; head.isVisible = true; camera.lockedTarget = player;
    vehicleControls.hidden = true; runButton.hidden = false; throttle = 0; braking = 0; carSpeed = 0;
    document.querySelector("#hint")!.textContent = "Use o controle para caminhar";
    enterButton.setAttribute("aria-label", "Entrar no carro");
  }
});
const cameraButton = document.querySelector<HTMLButtonElement>("#camera-btn")!;
cameraButton.addEventListener("click", () => {
  cameraClose = !cameraClose;
  camera.lowerRadiusLimit = cameraClose ? 3.2 : 5;
  camera.upperRadiusLimit = cameraClose ? 5.5 : 10;
  camera.radius = cameraClose ? 4.2 : 7.5;
});
function holdButton(id: string, set: (v:number)=>void) {
  const el = document.getElementById(id)!;
  const on = (e: Event) => { e.preventDefault(); set(1); };
  const off = () => set(0);
  el.addEventListener("pointerdown", on); el.addEventListener("pointerup", off);
  el.addEventListener("pointercancel", off); el.addEventListener("pointerleave", off);
}
holdButton("accelerate", v => throttle = v);
holdButton("brake", v => braking = v);

document.querySelector<HTMLButtonElement>("#jump")!.addEventListener("pointerdown", event => {
  event.preventDefault();
  if (grounded && !welcome.isConnected) { /* gameplay remains active after entering */ }
  if (grounded && hud.hidden === false) { verticalSpeed = 5.2; grounded = false; }
});

const forward = new Vector3();
const right = new Vector3();
const direction = new Vector3();
const gravity = -13;
scene.onBeforeRenderObservable.add(() => {
  const dt = Math.min(engine.getDeltaTime() / 1000, 0.05);
  if (!hud.hidden) {
    const speed = running ? 8.0 : 5.2;
    // Movimento a pé relativo à direção real da câmera.
    // A frente do joystick sempre acompanha para onde a câmera olha;
    // virar a câmera para a direita/esquerda não inverte o eixo horizontal.
    const angle = camera.alpha;
    forward.set(-Math.cos(angle), 0, -Math.sin(angle));
    right.set(-Math.sin(angle), 0, Math.cos(angle));
    direction.set(0, 0, 0);
    direction.addInPlace(forward.scale(moveY));
    direction.addInPlace(right.scale(moveX));
    if (direction.lengthSquared() > 1) direction.normalize();
    if (!driving && direction.lengthSquared() > 0.001) {
      player.rotation.y = Math.atan2(direction.x, direction.z);
      player.moveWithCollisions(direction.scale(speed * dt));
    }
    if (driving) {
      carSpeed += (throttle * 8 - braking * 11) * dt;
      carSpeed *= Math.pow(0.985, dt * 60);
      carSpeed = Math.max(-5, Math.min(13, carSpeed));
      car.rotation.y += moveX * Math.min(1, Math.abs(carSpeed) / 4) * 1.8 * dt * (carSpeed < 0 ? -1 : 1);
      car.position.x += Math.sin(car.rotation.y) * carSpeed * dt;
      car.position.z += Math.cos(car.rotation.y) * carSpeed * dt;
      car.position.x = Math.max(-35, Math.min(35, car.position.x));
      car.position.z = Math.max(-42, Math.min(42, car.position.z));
      wheels.forEach(w => w.rotation.x += carSpeed * dt * 1.5);
    }
    verticalSpeed += gravity * dt;
    if (!driving) player.moveWithCollisions(new Vector3(0, verticalSpeed * dt, 0));
    if (!driving && player.position.y <= 0.92) {
      player.position.y = 0.92;
      verticalSpeed = 0;
      grounded = true;
    }
    if (!driving) {
      player.position.x = Math.max(-35, Math.min(35, player.position.x));
      player.position.z = Math.max(-42, Math.min(42, player.position.z));
    }
  }
});

document.addEventListener("contextmenu", event => { if ((event.target as HTMLElement).closest(".hud")) event.preventDefault(); });
document.addEventListener("selectstart", event => { if ((event.target as HTMLElement).closest(".hud")) event.preventDefault(); });

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());
