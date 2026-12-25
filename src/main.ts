import {
  Engine, Scene, ArcRotateCamera, HemisphericLight, DirectionalLight,
  Vector3, MeshBuilder, StandardMaterial, Color3, Color4, Mesh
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
  const body = MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
  body.position.set(x, h / 2 + 0.18, z);
  body.material = color;
  body.checkCollisions = true;
  const roof = MeshBuilder.CreateBox(name + "-roof", { width: w + 0.25, height: 0.3, depth: d + 0.25 }, scene);
  roof.position.set(x, h + 0.33, z); roof.material = roofMat; roof.checkCollisions = true;
  for (let floor = 0; floor < Math.max(1, Math.floor(h / 2.5)); floor++) {
    for (let side = -1; side <= 1; side += 2) {
      const window = MeshBuilder.CreateBox(name + "-window", { width: 0.85, height: 0.9, depth: 0.08 }, scene);
      window.position.set(x + side * w * 0.24, 1.5 + floor * 2.5, z - d / 2 - 0.045);
      window.material = darkMat;
    }
  }
}
makeBuilding("station", -18, -7, 12, 5, 15, buildingMats[1]);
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
player.position.set(0, 0.92, 5);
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
