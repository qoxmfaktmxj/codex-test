const assert = require('node:assert/strict');
const { createGame, legalMoves, applyMove, winner } = require('./game-logic.js');

let game = createGame();
assert.equal(game.board.length, 5);
assert.equal(game.board[2][2], 'neutron');
assert.equal(game.phase, 'neutron');
game = createGame({ board: Array.from({ length: 5 }, () => Array(5).fill(null)), turn: 'south', phase: 'neutron' });
game.board[2][2] = 'neutron';
assert.ok(legalMoves(game, 2, 2).some(([r, c]) => r === 0 && c === 2), '중성자는 빈 줄 끝까지 미끄러진다');
assert.ok(!legalMoves(game, 2, 2).some(([r, c]) => r === 1 && c === 2), '중간에서 멈출 수 없다');

game = createGame({ board: Array.from({ length: 5 }, () => Array(5).fill(null)), turn: 'south', phase: 'neutron' });
game.board[2][2] = 'neutron';
game.board[4][0] = 'south';
game.board[0][2] = 'south';
game = applyMove(game, 2, 2, 1, 2);
assert.equal(game.board[1][2], 'neutron');
assert.equal(game.phase, 'piece');
assert.equal(game.turn, 'south');
game = applyMove(game, 4, 0, 0, 0);
assert.equal(game.phase, 'neutron');
assert.equal(game.turn, 'north');

game = createGame({ board: Array.from({ length: 5 }, () => Array(5).fill(null)), turn: 'south', phase: 'neutron' });
game.board[0][2] = 'neutron';
assert.equal(winner(game), 'south', '중성자를 자기 쪽 끝줄로 보내면 승리한다');

game = createGame({ board: Array.from({ length: 5 }, () => Array(5).fill(null)), turn: 'north', phase: 'neutron' });
game.board[2][2] = 'neutron';
[[1,2],[3,2],[2,1],[2,3],[1,1],[1,3],[3,1],[3,3]].forEach(([r,c]) => game.board[r][c] = 'south');
assert.equal(winner(game), 'south', '중성자를 움직일 수 없게 만들면 직전 상대가 승리한다');

assert.throws(() => applyMove(createGame(), 0, 0, 1, 0), /둘 수 없는 이동/);
console.log('뉴트론 로직 테스트 통과');
