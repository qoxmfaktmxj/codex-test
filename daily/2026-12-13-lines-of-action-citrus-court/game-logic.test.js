const assert=require('node:assert/strict');
const {createGame,legalMoves,play,isConnected,resetGame,ORANGE,BLUE,SIZE}=require('./game-logic');

let game=createGame();
assert.equal(SIZE,8);
assert.equal(game.board.length,64);
assert.equal(game.phase,'play');
assert.equal(game.turn,ORANGE);
assert.equal(game.board[1],ORANGE);
assert.equal(game.board[8],BLUE);

game={...createGame(),board:Array(64).fill(null),turn:ORANGE};
game.board[27]=ORANGE;game.board[28]=ORANGE;game.board[35]=BLUE;
assert.deepEqual(legalMoves(game,27),[25,29,11,18,36,20,34]);
assert.equal(play(game,27,35),game);
assert.equal(legalMoves(game,27).includes(28),false);

game={...createGame(),board:Array(64).fill(null),turn:ORANGE};
game.board[27]=ORANGE;game.board[28]=ORANGE;game.board[43]=ORANGE;
game=play(game,27,29);
assert.equal(game.board[29],ORANGE);
assert.equal(game.board[27],null);
assert.equal(game.turn,BLUE);

assert.equal(isConnected([ORANGE,ORANGE,null,null,null,null,null,null,...Array(56).fill(null)],ORANGE),true);
assert.equal(isConnected([ORANGE,null,ORANGE,null,null,null,null,null,...Array(56).fill(null)],ORANGE),false);
const winBoard=Array(64).fill(null);winBoard[27]=ORANGE;winBoard[28]=ORANGE;winBoard[29]=ORANGE;
game={...createGame(),board:winBoard,turn:ORANGE};
game=play(game,27,30);
assert.equal(game.winner,ORANGE);
assert.match(game.message,/승리/);
assert.equal(play(game,30,29),game);
assert.deepEqual(resetGame(),createGame());
console.log('라인스 오브 액션 감귤 코트 로직 테스트 통과');
