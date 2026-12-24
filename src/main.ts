import {
  Engine, Scene, ArcRotateCamera, HemisphericLight, DirectionalLight,
  Vector3, MeshBuilder, StandardMaterial, Color3, Color4, Mesh
} from "@babylonjs/core";
import "@babylonjs/loaders";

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
      <button class="jump" id="jump" type="button">PULAR</button>
    </div>
    <div class="footer">PROTÓTIPO DE DESENVOLVIMENTO • SANTA RP</div>
  </main>
`;

const style = document.createElement("style");
style.textContent = `
  *{box-sizing:border-box}html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#101820;color:#fff;font-family:Arial,sans-serif}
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

// A simple bus terminal behind the station, reserved for the future bus job.
const terminal = MeshBuilder.CreateGround("bus-terminal", { width: 18, height: 12 }, scene);
terminal.position.set(-18, 0.04, -22);
terminal.material = sidewalkMat;
for (let i = 0; i < 3; i++) {
  const bay = MeshBuilder.CreateBox("bus-bay-line", { width: 0.12, height: 0.04, depth: 9 }, scene);
  bay.position.set(-24 + i * 6, 0.08, -22); bay.material = whiteMat;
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
    const speed = 5.2;
    const angle = camera.alpha;
    forward.set(Math.cos(angle), 0, -Math.sin(angle));
    right.set(-Math.sin(angle), 0, -Math.cos(angle));
    direction.set(0, 0, 0);
    direction.addInPlace(forward.scale(moveY));
    direction.addInPlace(right.scale(moveX));
    if (direction.lengthSquared() > 1) direction.normalize();
    if (direction.lengthSquared() > 0.001) {
      player.rotation.y = Math.atan2(direction.x, direction.z);
      player.moveWithCollisions(direction.scale(speed * dt));
    }
    verticalSpeed += gravity * dt;
    player.moveWithCollisions(new Vector3(0, verticalSpeed * dt, 0));
    if (player.position.y <= 0.92) {
      player.position.y = 0.92;
      verticalSpeed = 0;
      grounded = true;
    }
    player.position.x = Math.max(-35, Math.min(35, player.position.x));
    player.position.z = Math.max(-42, Math.min(42, player.position.z));
  }
});

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());
