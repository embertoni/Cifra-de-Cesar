import test from 'node:test';
import assert from 'node:assert/strict';
import { ALPHABET, STEP, encodeLetter, normalizeShift, rotationForShift, shiftAfterDrag } from '../src/cipher/caesar.ts';

test('a chave 3 alinha A com D e atravessa o fim do alfabeto', () => {
  assert.equal(encodeLetter('A', 3), 'D');
  assert.equal(encodeLetter('X', 3), 'A');
  assert.equal(encodeLetter('Z', 3), 'C');
});

test('cada chave é uma permutação reversível das 26 letras', () => {
  for (let key = 0; key < 26; key++) {
    const encoded = [...ALPHABET].map(letter => encodeLetter(letter, key));
    assert.equal(new Set(encoded).size, 26);
    encoded.forEach((letter, index) => assert.equal(encodeLetter(letter, -key), ALPHABET[index]));
  }
});

test('voltas completas preservam a chave e passos negativos retornam pelo Z', () => {
  for (let key = 0; key < 26; key++) {
    assert.equal(normalizeShift(key + 26), key);
    assert.equal(normalizeShift(key - 26), key);
    assert.equal(shiftAfterDrag(key, 2 * Math.PI), key);
    assert.equal(shiftAfterDrag(key, -2 * Math.PI), key);
  }
  assert.equal(normalizeShift(-1), 25);
  assert.equal(shiftAfterDrag(0, STEP * .49), 0);
  assert.equal(shiftAfterDrag(0, STEP * .51), 1);
});

test('o ângulo visual alinha a letra cifrada ao índice original em todas as chaves', () => {
  for (let key = 0; key < 26; key++) {
    for (let i = 0; i < 26; i++) {
      const encoded = ALPHABET.indexOf(encodeLetter(ALPHABET[i], key));
      const outerAngle = Math.PI / 2 - i * STEP;
      const innerAngle = Math.PI / 2 - encoded * STEP + rotationForShift(key);
      assert.ok(Math.abs(Math.sin(innerAngle - outerAngle)) < 1e-12);
      assert.ok(Math.cos(innerAngle - outerAngle) > .999999);
    }
  }
});
