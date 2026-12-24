import { Engine, Scene, ArcRotateCamera, HemisphericLight, Vector3, MeshBuilder, StandardMaterial, Color3 } from "@babylonjs/core";
import "@babylonjs/loaders";

const root = document.querySelector<HTMLDivElement>("#app");
if (!root) throw new Error("Elemento #app não encontrado.");

root.innerHTML = `
  <main class="start-screen">
    <div class="brand">SANTA <span>RP</span></div>
    <p class="subtitle">Uma cidade. Muitas histórias.</p>
    <button id="play" type="button">JOGAR</button>
    <p class="status" id="status">Pré-alfa • Desenvolvimento iniciado</p>
    <canvas id="game-canvas" aria-label="Mundo 3D do Santa RP"></canvas>
  </main>
`;

const style = document.createElement("style");
style.textContent = `
  * { box-sizing: border-box; }
  html, body, #app { margin: 0; width: 100%; min-height: 100%; background: #101413; color: #fff; font-family: Arial, sans-serif; }
  .start-screen { min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 28px 20px; position: relative; overflow: hidden; }
  .brand { font-size: clamp(42px, 12vw, 72px); font-weight: 900; letter-spacing: 5px; text-shadow: 0 4px 24px #000; }
  .brand span { color: #d5a33a; }
  .subtitle { color: #c7d0cb; margin: 8px 0 34px; letter-spacing: 1px; text-align: center; }
  button { width: min(280px, 85vw); border: 1px solid #e2b64d; border-radius: 8px; padding: 17px; background: #b98727; color: #17130a; font-size: 18px; font-weight: 900; letter-spacing: 2px; }
  button:active { transform: scale(.98); }
  .status { color: #aab5ae; font-size: 12px; margin-top: 22px; }
  #game-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; opacity: .55; }
`;
document.head.append(style);

const canvas = document.querySelector<HTMLCanvasElement>("#game-canvas")!;
const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
const scene = new Scene(engine);
scene.clearColor.set(0.055, 0.075, 0.065, 1);

const camera = new ArcRotateCamera("camera", -Math.PI / 2, 1.15, 18, new Vector3(0, 2, 0), scene);
camera.attachControl(canvas, true);
camera.lowerRadiusLimit = 10;
camera.upperRadiusLimit = 24;

const light = new HemisphericLight("ambient", new Vector3(0, 1, 0), scene);
light.intensity = 0.9;

const ground = MeshBuilder.CreateGround("ground", { width: 60, height: 60 }, scene);
const groundMat = new StandardMaterial("ground-material", scene);
groundMat.diffuseColor = new Color3(0.16, 0.22, 0.17);
ground.material = groundMat;

const plaza = MeshBuilder.CreateBox("plaza", { width: 8, height: 0.25, depth: 8 }, scene);
plaza.position.y = 0.12;
const plazaMat = new StandardMaterial("plaza-material", scene);
plazaMat.diffuseColor = new Color3(0.42, 0.40, 0.34);
plaza.material = plazaMat;

for (let i = 0; i < 8; i++) {
  const building = MeshBuilder.CreateBox(`building-${i}`, {
    width: 3 + (i % 3), height: 3 + (i % 4), depth: 3
  }, scene);
  const angle = (i / 8) * Math.PI * 2;
  building.position.set(Math.cos(angle) * 13, building.scaling.y * 0 + (3 + (i % 4)) / 2, Math.sin(angle) * 13);
  const mat = new StandardMaterial(`building-material-${i}`, scene);
  mat.diffuseColor = new Color3(0.32 + (i % 2) * 0.08, 0.34, 0.31);
  building.material = mat;
}

document.querySelector<HTMLButtonElement>("#play")!.addEventListener("click", () => {
  document.querySelector("#status")!.textContent = "Mundo de demonstração carregado. Próxima etapa: personagem e controles.";
  camera.alpha -= 0.25;
});

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());