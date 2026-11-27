import './style.css';
import referenceImage from '../cifra-de-cesar.jpeg?url';
import { ALPHABET, encodeLetter, normalizeShift } from './cipher/caesar';
import { createViewer } from './scene/viewer';
function element<T extends HTMLElement>(id: string): T { const found = document.getElementById(id); if (!found) throw new Error(`Elemento ausente: ${id}`); return found as T; }
element<HTMLImageElement>('reference-image').src = referenceImage;
// Reserve the panel's actual height on narrow screens, including wrapped labels.
const panel = document.querySelector<HTMLElement>('.controls')!;
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--panel-clearance', `${panel.getBoundingClientRect().height + 24}px`);
}).observe(panel);
const shiftSelect = element<HTMLSelectElement>('shift'); const letterSelect = element<HTMLSelectElement>('letter');
for (let i = 0; i < 26; i++) { shiftSelect.add(new Option(`${i} ${i === 1 ? 'posição' : 'posições'}`, String(i))); letterSelect.add(new Option(ALPHABET[i], ALPHABET[i])); }
let shift = 0; let letter = 'A'; let viewer: ReturnType<typeof createViewer> | undefined;
function update() {
  const original = encodeLetter(letter, -shift);
  shiftSelect.value = String(shift);
  element('encoded').textContent = letter;
  element('original').textContent = original;
  element('announcement').textContent = `Chave ${shift}: letra cifrada ${letter} corresponde à original ${original}.`;
  viewer?.setShift(shift);
  viewer?.setLetter(ALPHABET.indexOf(original));
}
function setShift(value: number) { shift = normalizeShift(value); update(); }
shiftSelect.addEventListener('change', () => setShift(Number(shiftSelect.value))); letterSelect.addEventListener('change', () => { letter = letterSelect.value; update(); });
element('previous').addEventListener('click', () => setShift(shift - 1)); element('next').addEventListener('click', () => setShift(shift + 1)); element('reset-shift').addEventListener('click', () => setShift(0));
const host = element('scene'); host.addEventListener('keydown', (event) => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home') { event.preventDefault(); setShift(event.key === 'Home' ? 0 : shift + (event.key === 'ArrowRight' ? 1 : -1)); } });
function fallback() {
  viewer = undefined; host.querySelector('canvas')?.remove(); element('fallback').hidden = false;
  for (const id of ['reset-view', 'zoom-in', 'zoom-out']) element<HTMLButtonElement>(id).disabled = true;
}
try { viewer = createViewer(host, setShift, fallback); } catch (error) { console.warn('Visualização 3D indisponível.', error); fallback(); }
element('reset-view').addEventListener('click', () => viewer?.restore()); element('zoom-in').addEventListener('click', () => viewer?.zoom(.88)); element('zoom-out').addEventListener('click', () => viewer?.zoom(1.14)); update();
