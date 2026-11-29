const assert = require('node:assert/strict');
const { createGame, getMoves, applyMove, winner } = require('./game-logic.js');

let game = createGame();
assert.equal(game.board.length, 6);
assert.equal(game.board[0].filter(Boolean).length, 6);
assert.equal(game.board[5].filter(Boolean).length, 6);
assert.ok(getMoves(game, 4, 0).some(([r, c]) => r === 3 && c === 0));

game = createGame({ board: [
  ['blue', null, null, null, null, null],
  [null, null, null, null, null, null],
  [null, null, null, null, null, null],
  [null, null, null, null, null, null],
  [null, null, null, null, null, null],
  [null, null, null, null, null, 'pink'],
] });
assert.ok(getMoves(game, 0, 0).some(([r, c]) => r === 5 && c === 5), '고리를 통과한 포획 경로를 만든다');
game = applyMove(game, 0, 0, 5, 5);
assert.equal(game.board[5][5], 'blue');
assert.equal(winner(game), 'blue');

assert.throws(() => applyMove(createGame(), 0, 0, 0, 1), /둘 수 없는 이동/);
console.log('수라카르타 로직 테스트 통과');
