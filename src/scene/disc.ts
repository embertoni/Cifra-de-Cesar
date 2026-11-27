import * as THREE from 'three';
import { ALPHABET, STEP } from '../cipher/caesar';

function faceTexture(radius: number, inner: number, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 2048;
  const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Canvas indisponível.');
  const scale = 1024 / radius; ctx.translate(1024, 1024);
  ctx.fillStyle = '#39434b'; ctx.beginPath(); ctx.arc(0, 0, 1024, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffffff08'; ctx.lineWidth = 1;
  for (let r = 6; r < 1024; r += 6) { ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); }
  for (let i = 0; i < 26; i++) {
    ctx.save(); ctx.rotate(i * STEP); ctx.strokeStyle = '#18232d'; ctx.lineWidth = 5;
    const edge = -STEP / 2;
    ctx.beginPath(); ctx.moveTo(Math.sin(edge) * inner * scale, -Math.cos(edge) * inner * scale); ctx.lineTo(Math.sin(edge) * 1024, -Math.cos(edge) * 1024); ctx.stroke();
    ctx.fillStyle = color; ctx.font = `700 ${.44 * scale}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ALPHABET[i], 0, -(inner + radius) / 2 * scale); ctx.restore();
  }
  ctx.strokeStyle = '#18232d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, inner * scale, 0, Math.PI * 2); ctx.stroke();
  if (inner < 2.7) {
    ctx.strokeStyle = '#f4d735'; ctx.lineWidth = .075 * scale; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 2.12 * scale, -Math.PI * .85, -Math.PI * .13); ctx.stroke();
    const a = -Math.PI * .85, x = Math.cos(a) * 2.12 * scale, y = Math.sin(a) * 2.12 * scale;
    ctx.fillStyle = '#f4d735'; ctx.beginPath(); ctx.moveTo(x - .18 * scale, y + .18 * scale); ctx.lineTo(x - .12 * scale, y - .2 * scale); ctx.lineTo(x + .2 * scale, y + .06 * scale); ctx.closePath(); ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4; return texture;
}
function cylinder(radius: number, height: number, z: number, color: number): THREE.Mesh {
  const geometry = new THREE.CylinderGeometry(radius, radius, height, 128); geometry.rotateX(Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: .8, metalness: .12 })); mesh.position.z = z; return mesh;
}
export function createDisc() {
  const group = new THREE.Group(); group.add(cylinder(4, .24, -.14, 0x252e36));
  const outer = new THREE.Mesh(new THREE.CircleGeometry(4, 128), new THREE.MeshStandardMaterial({ map: faceTexture(4, 3.28, '#ffad33'), roughness: .85 })); outer.position.z = -.015; group.add(outer);
  const inner = new THREE.Group(); group.add(inner); inner.add(cylinder(3.24, .16, .06, 0x202a33));
  const innerFace = new THREE.Mesh(new THREE.CircleGeometry(3.24, 128), new THREE.MeshStandardMaterial({ map: faceTexture(3.24, 2.57, '#ffffff'), roughness: .85 })); innerFace.position.z = .145; inner.add(innerFace);
  group.add(cylinder(.34, .18, .23, 0x202a33)); group.add(cylinder(.25, .02, .33, 0x454f58));
  const highlight = new THREE.Mesh(new THREE.RingGeometry(2.56, 3.99, 16, 1, Math.PI / 2 - STEP * .46, STEP * .92), new THREE.MeshBasicMaterial({ color: 0xffdc81, transparent: true, opacity: .19, depthWrite: false })); highlight.position.z = .15; group.add(highlight);
  return { group, inner, highlight };
}
