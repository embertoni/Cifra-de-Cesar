import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { rotationForShift, shiftAfterDrag, STEP } from '../cipher/caesar';
import { createDisc } from './disc';

export function createViewer(host: HTMLElement, onShift: (shift: number) => void, onUnavailable: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true'); host.append(canvas);
  const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(39, 1, .1, 100);
  const controls = new OrbitControls(camera, canvas); controls.enablePan = false; controls.enableDamping = false; controls.minDistance = 10; controls.maxDistance = 23;
  controls.minPolarAngle = .6; controls.maxPolarAngle = Math.PI - .6; controls.minAzimuthAngle = -.65; controls.maxAzimuthAngle = .65; controls.enabled = false;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8595a8, 2.8)); const light = new THREE.DirectionalLight(0xffffff, 2.5); light.position.set(-4, 6, 10); scene.add(light);
  const disc = createDisc(); scene.add(disc.group); const render = () => renderer.render(scene, camera); controls.addEventListener('change', render);
  const resize = () => { const { width, height } = host.getBoundingClientRect(); camera.aspect = width / Math.max(height, 1); camera.updateProjectionMatrix(); renderer.setSize(width, height, false); render(); };
  const observer = new ResizeObserver(resize); observer.observe(host);
  function restore() {
    const aspect = host.clientWidth / Math.max(host.clientHeight, 1); const distance = Math.max(13.5, 4.65 / (Math.tan(THREE.MathUtils.degToRad(19.5)) * Math.min(aspect, 1)));
    controls.target.set(0, 0, 0); camera.position.set(0, -distance * .18, distance); controls.update(); render();
  }
  restore(); resize();
  let mode: 'shift' | 'inspect' = 'shift'; let shift = 0;
  let drag: { id: number; previous: number; total: number; start: number } | null = null;
  const raycaster = new THREE.Raycaster(); const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -.145); const point = new THREE.Vector3();
  function hit(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect(); raycaster.setFromCamera(new THREE.Vector2((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2), camera);
    if (!raycaster.ray.intersectPlane(plane, point)) return null; return { angle: Math.atan2(point.y, point.x), radius: Math.hypot(point.x, point.y) };
  }
  const finishDrag = () => { const id = drag?.id; drag = null; if (id !== undefined && canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id); };
  canvas.addEventListener('pointerdown', (event) => {
    if (mode !== 'shift' || drag || event.button !== 0) return; const position = hit(event); if (!position || position.radius > 3.24 || position.radius < .45) return;
    host.focus({ preventScroll: true }); drag = { id: event.pointerId, previous: position.angle, total: 0, start: shift }; canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return; const position = hit(event); if (!position || position.radius < .45) return;
    const delta = position.angle - drag.previous; drag.total += Math.atan2(Math.sin(delta), Math.cos(delta)); drag.previous = position.angle; onShift(shiftAfterDrag(drag.start, drag.total));
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(name, (event) => { if (drag?.id === (event as PointerEvent).pointerId) finishDrag(); });
  canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); finishDrag(); observer.disconnect(); controls.dispose(); canvas.remove(); renderer.dispose(); onUnavailable(); });
  return {
    setShift(value: number) { shift = value; disc.inner.rotation.z = rotationForShift(value); render(); },
    setLetter(index: number) { disc.highlight.rotation.z = -index * STEP; render(); },
    setMode(value: 'shift' | 'inspect') { finishDrag(); mode = value; controls.enabled = value === 'inspect'; },
    zoom(factor: number) { camera.position.sub(controls.target).multiplyScalar(factor).clampLength(controls.minDistance, controls.maxDistance).add(controls.target); controls.update(); render(); },
    restore,
  };
}
