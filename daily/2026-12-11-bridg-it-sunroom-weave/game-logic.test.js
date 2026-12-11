const assert=require('node:assert/strict');
const {createGame,legalMoves,play,hasConnection,resetGame,RED,BLUE}=require('./game-logic');

let game=createGame();
assert.equal(game.board.length,25);
assert.equal(game.turn,RED);
assert.equal(game.board[0],null);
assert.deepEqual(legalMoves(game),[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);

game=play(game,12);
assert.equal(game.board[12],RED);
assert.equal(game.turn,BLUE);
assert.equal(play(game,12).board[12],RED);

const redPath=[RED,null,null,null,null,RED,null,null,null,null,RED,null,null,null,null,RED,null,null,null,null,RED,null,null,null,null];
assert.equal(hasConnection(redPath,RED),true);
assert.equal(hasConnection(redPath,BLUE),false);

game={...createGame(),board:redPath,turn:RED};
game=play(game,1);
assert.equal(game.winner,RED);
assert.match(game.message,/승리/);
assert.deepEqual(play(game,2),game);

const bluePath=[BLUE,BLUE,BLUE,BLUE,BLUE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
assert.equal(hasConnection(bluePath,BLUE),true);
assert.deepEqual(resetGame(),createGame());
console.log('브리지트 햇살 직조판 로직 테스트 통과');
