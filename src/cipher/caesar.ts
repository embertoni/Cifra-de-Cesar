export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const STEP = Math.PI * 2 / ALPHABET.length;
export function normalizeShift(value: number): number { return ((Math.round(value) % 26) + 26) % 26; }
export function encodeLetter(letter: string, shift: number): string {
  const index = ALPHABET.indexOf(letter);
  if (index < 0 || letter.length !== 1) throw new Error('Escolha uma letra de A a Z.');
  return ALPHABET[normalizeShift(index + shift)];
}
// Both alphabets run clockwise from A at the top. Positive rotation aligns inner k with outer A.
export function rotationForShift(shift: number): number { return normalizeShift(shift) * STEP; }
export function shiftAfterDrag(startShift: number, radians: number): number { return normalizeShift(startShift + radians / STEP); }
