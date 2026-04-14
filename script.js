import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// Scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050814);

// Camera
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(5, 5, 6);
camera.lookAt(0, 0, 0);

// Main renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Label renderer
const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0';
labelRenderer.domElement.style.left = '0';
labelRenderer.domElement.style.pointerEvents = 'none';
document.body.appendChild(labelRenderer.domElement);

// Orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Grid and axes
const gridHelper = new THREE.GridHelper(12, 24, 0x00ffff, 0x334466);
scene.add(gridHelper);

const axesHelper = new THREE.AxesHelper(3);
scene.add(axesHelper);

// Cool object: Icosahedron crystal
const geometry = new THREE.IcosahedronGeometry(1.2, 0);
const material = new THREE.MeshStandardMaterial({
  color: 0x6ef7ff,
  roughness: 0.2,
  metalness: 0.8,
  emissive: 0x113344
});

const object = new THREE.Mesh(geometry, material);
object.position.set(0, 0, 0);
object.castShadow = true;
scene.add(object);

// Wireframe overlay
const wireframe = new THREE.LineSegments(
  new THREE.EdgesGeometry(geometry),
  new THREE.LineBasicMaterial({ color: 0xff4fd8 })
);
object.add(wireframe);

// Origin sphere
const originSphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.08, 16, 16),
  new THREE.MeshStandardMaterial({
    color: 0xff5555,
    emissive: 0x441111
  })
);
scene.add(originSphere);

// Origin label
const originDiv = document.createElement('div');
originDiv.textContent = 'Origin (0,0,0)';
originDiv.style.color = '#ffb3b3';
originDiv.style.fontSize = '14px';
originDiv.style.fontWeight = 'bold';
originDiv.style.textShadow = '0 0 8px black';

const originLabel = new CSS2DObject(originDiv);
originLabel.position.set(0, -0.5, 0);
scene.add(originLabel);

// Lights
const ambientLight = new THREE.AmbientLight(0x445577, 0.8);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(3, 5, 4);
directionalLight.castShadow = true;
scene.add(directionalLight);

const pinkLight = new THREE.PointLight(0xff4fd8, 0.8);
pinkLight.position.set(-3, 2, -2);
scene.add(pinkLight);

const blueLight = new THREE.PointLight(0x00e5ff, 0.9);
blueLight.position.set(2, 3, 2);
scene.add(blueLight);

// Rotation step
const ROTATION_STEP = 0.12;

// Keyboard controls
window.addEventListener('keydown', (event) => {
  const key = event.key;

  switch (key) {
    case 'x':
      object.rotateX(+ROTATION_STEP);
      break;
    case 'X':
      object.rotateX(-ROTATION_STEP);
      break;
    case 'y':
      object.rotateY(+ROTATION_STEP);
      break;
    case 'Y':
      object.rotateY(-ROTATION_STEP);
      break;
    case 'z':
      object.rotateZ(+ROTATION_STEP);
      break;
    case 'Z':
      object.rotateZ(-ROTATION_STEP);
      break;
    default:
      return;
  }
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener('resize', onWindowResize);

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
}