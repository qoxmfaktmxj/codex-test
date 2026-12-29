const assert = require('node:assert/strict');
const { createBoard, legalMoves, applyMove, isWon } = require('./game-logic.js');
const b = createBoard();
assert.equal(b.filter(Boolean).length, 32);
assert.deepEqual(legalMoves(b).length, 4);
const next = applyMove(b, {from: 2, over: 3, to: 4});
assert.equal(next[2], false); assert.equal(next[3], false); assert.equal(next[4], true);
assert.equal(isWon(Array(49).fill(false).map((_, i) => i === 24)), true);
console.log('peg solitaire logic tests passed');
