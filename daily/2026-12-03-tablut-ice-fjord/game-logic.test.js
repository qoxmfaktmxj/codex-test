const assert = require('node:assert/strict');
const { createGame, getMoves, applyMove, winner } = require('./game-logic.js');

let game = createGame();
assert.equal(game.board.length, 9);
assert.equal(game.board[4][4], 'king');
assert.ok(getMoves(game, 0, 3).some(([r, c]) => r === 2 && c === 3), '말은 직선으로 빈 칸을 이동한다');
assert.ok(!getMoves(game, 0, 3).some(([r, c]) => r === 4 && c === 3), '다른 말을 뛰어넘지 않는다');

game = createGame({ turn: 'attack', board: Array.from({ length: 9 }, () => Array(9).fill(null)) });
game.board[4][1] = 'attack';
game.board[4][4] = 'attack';
game.board[4][3] = 'defend';
game = applyMove(game, 4, 1, 4, 2);
assert.equal(game.board[4][2], 'attack');
assert.equal(game.board[4][4], 'attack');
assert.equal(game.board[4][1], null);
assert.equal(game.captured.length, 1, '사이에 낀 적 말을 잡는다');

game = createGame({ turn: 'defend', board: Array.from({ length: 9 }, () => Array(9).fill(null)) });
game.board[0][1] = 'king';
game = applyMove(game, 0, 1, 0, 0);
assert.equal(winner(game), 'defend', '왕이 모서리로 탈출하면 수비 승리');

game = createGame({ turn: 'attack', board: Array.from({ length: 9 }, () => Array(9).fill(null)) });
game.board[2][2] = 'king';
[[1,2],[3,2],[2,1],[2,3],[0,0]].forEach(([r,c]) => game.board[r][c] = 'attack');
game = applyMove(game, 0, 0, 0, 1);
assert.equal(winner(game), 'attack', '왕이 왕좌를 떠난 뒤에도 네 방향으로 포위되면 공격 승리');

assert.throws(() => applyMove(createGame(), 0, 3, 1, 4), /둘 수 없는 이동/);
console.log('타블루트 로직 테스트 통과');
