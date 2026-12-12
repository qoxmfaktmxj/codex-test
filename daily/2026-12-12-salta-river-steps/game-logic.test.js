const assert=require('node:assert/strict');
const {createGame,legalMoves,play,resetGame,RED,BLUE,SIZE}=require('./game-logic');

let game=createGame();
assert.equal(SIZE,5);
assert.equal(game.board.length,25);
assert.equal(game.turn,RED);
assert.equal(game.board[0],RED);
assert.equal(game.board[20],BLUE);
assert.deepEqual(legalMoves(game,0),[10,12]);

game={...createGame(),board:[RED,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,BLUE,null,null,null,null],turn:RED};
game=play(game,0,5);
assert.equal(game.board[0],null);
assert.equal(game.board[5],RED);
assert.equal(game.turn,BLUE);

const jumpGame={...createGame(),board:[RED,BLUE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,BLUE,null,null,null,null],turn:RED};
assert.deepEqual(legalMoves(jumpGame,0),[2,5,6]);
assert.equal(play(jumpGame,0,2).board[2],RED);
assert.equal(play(jumpGame,0,1),jumpGame);

const chainGame={...createGame(),board:[RED,BLUE,null,null,null,null,null,BLUE,null,null,null,null,null,null,null,null,null,null,null,null,BLUE,null,null,null,null],turn:RED,forcedFrom:null};
game=play(chainGame,0,2);
assert.equal(game.turn,RED);
assert.equal(game.forcedFrom,2);
assert.deepEqual(legalMoves(game,2),[12]);
assert.deepEqual(legalMoves(game,20),[]);
game=play(game,2,12);
assert.equal(game.turn,BLUE);
assert.equal(game.forcedFrom,null);

const won={...createGame(),board:[BLUE,BLUE,BLUE,BLUE,BLUE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,RED,RED,RED,RED,RED,null],turn:RED};
game=play(won,19,24);
assert.equal(game.winner,RED);
assert.match(game.message,/승리/);
assert.deepEqual(legalMoves(game,24),[]);
assert.deepEqual(resetGame(),createGame());
console.log('살타 강변 계단 로직 테스트 통과');
