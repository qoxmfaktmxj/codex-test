const assert=require('node:assert/strict');
const {createGame,legalMoves,select,move,resetGame,RED,BLUE}=require('./game-logic');

let game=createGame();
assert.equal(game.board.length,9);
assert.equal(game.board.filter(p=>p===RED).length,4);
assert.equal(game.board.filter(p=>p===BLUE).length,4);
assert.equal(game.board[8],null);
assert.equal(game.turn,RED);
assert.deepEqual(legalMoves(game,0),[8]);

game=select(game,0); game=move(game,8);
assert.equal(game.board[0],null);
assert.equal(game.board[8],RED);
assert.equal(game.turn,BLUE);

game={...createGame(),board:[RED,BLUE,BLUE,BLUE,BLUE,RED,RED,RED,null],turn:BLUE};
assert.deepEqual(legalMoves(game,1),[8]);
game=select(game,1); game=move(game,8);
assert.equal(game.board[8],BLUE);

game={...createGame(),board:[RED,RED,BLUE,RED,BLUE,RED,BLUE,RED,null],turn:RED};
game=select(game,0); game=move(game,8);
assert.equal(game.winner,RED);
assert.match(game.message,/승리/);
assert.deepEqual(resetGame(),createGame());
console.log('무 토레레 항구 신호륜 로직 테스트 통과');
