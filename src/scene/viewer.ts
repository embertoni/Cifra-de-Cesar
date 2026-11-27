import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { rotationForShift, STEP } from '../cipher/caesar';
import { createDisc } from './disc';

export function createViewer(host: HTMLElement, onShift: (shift: number) => void, onUnavailable: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, .1, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableDamping = false;
  controls.enableZoom = false;
  controls.minPolarAngle = .6;
  controls.maxPolarAngle = Math.PI - .6;
  controls.minAzimuthAngle = -.65;
  controls.maxAzimuthAngle = .65;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8595a8, 2.8));
  const light = new THREE.DirectionalLight(0xffffff, 2.5);
  light.position.set(-4, 6, 10);
  scene.add(light);
  const disc = createDisc();
  scene.add(disc.group);
  const render = () => renderer.render(scene, camera);
  controls.addEventListener('change', render);

  let shift = 0;
  let wheelDelta = 0;
  let lastWheel = 0;
  let fitDistance = 13.5;
  let zoomScale = 1;

  function restore() {
    zoomScale = 1;
    controls.target.set(0, 0, 0);
    camera.position.set(0, -fitDistance * .18, fitDistance);
    controls.update();
    render();
  }

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    const aspect = width / Math.max(height, 1);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    const previousDistance = fitDistance;
    fitDistance = 4.55 / (Math.tan(THREE.MathUtils.degToRad(19.5)) * Math.min(aspect, 1));
    controls.minDistance = fitDistance * .7;
    controls.maxDistance = fitDistance * 1.8;
    camera.position.sub(controls.target).multiplyScalar(fitDistance / previousDistance).add(controls.target);
    renderer.setSize(width, height, false);
    controls.update();
    render();
  };
  const observer = new ResizeObserver(resize);
  restore();
  resize();
  observer.observe(host);

  // Accumulate high-resolution trackpad deltas without skipping dozens of letters
  // for a standard mouse notch. Scroll changes only the key, never camera zoom.
  canvas.addEventListener('wheel', (event) => {
    event.preventDefault();
    if (performance.now() - lastWheel > 180) wheelDelta = 0;
    lastWheel = performance.now();
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? host.clientHeight : 1);
    wheelDelta += Math.max(-40, Math.min(40, pixels));
    const steps = Math.trunc(wheelDelta / 40);
    if (steps !== 0) {
      wheelDelta -= steps * 40;
      onShift(shift + steps);
    }
  }, { passive: false });
  canvas.addEventListener('pointerdown', () => host.focus({ preventScroll: true }));
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    observer.disconnect();
    controls.dispose();
    canvas.remove();
    renderer.dispose();
    onUnavailable();
  });

  return {
    setShift(value: number) { shift = value; disc.inner.rotation.z = rotationForShift(value); render(); },
    setLetter(index: number) { disc.highlight.rotation.z = -index * STEP; render(); },
    zoom(factor: number) {
      const nextScale = THREE.MathUtils.clamp(zoomScale * factor, .7, 1.8);
      camera.position.sub(controls.target).multiplyScalar(nextScale / zoomScale).add(controls.target);
      zoomScale = nextScale;
      controls.update();
      render();
    },
    restore,
  };
}
