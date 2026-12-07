const assert=require('node:assert/strict');
const {createGame,legalMoves,select,move,resetGame,TIGER,HUNTER}=require('./game-logic');

let game=createGame();
assert.equal(game.board.length,25);
assert.equal(game.board.filter(piece=>piece===TIGER).length,2);
assert.equal(game.board.filter(piece=>piece===HUNTER).length,12);
assert.equal(game.turn,TIGER);
assert.deepEqual(legalMoves(game,0),[1,5,6]);

game={...game,board:[TIGER,HUNTER,null,null,null,null,null,null,null,null,null,null,null,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER]};
assert.ok(legalMoves(game,0).includes(2));
game=select(game,0); game=move(game,2);
assert.equal(game.board[0],null);
assert.equal(game.board[1],null);
assert.equal(game.board[2],TIGER);
assert.equal(game.turn,HUNTER);

game={...createGame(),turn:HUNTER,board:[TIGER,null,null,null,TIGER,null,null,null,null,null,null,null,null,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER,HUNTER]};
game=select(game,13); game=move(game,8);
assert.equal(game.board[13],null);
assert.equal(game.board[8],HUNTER);
assert.equal(game.turn,TIGER);

game={...createGame(),board:[TIGER,HUNTER,null,null,TIGER,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null],turn:TIGER};
game=select(game,0); game=move(game,2);
assert.equal(game.winner,TIGER);
assert.equal(game.board.filter(piece=>piece===HUNTER).length,0);
assert.deepEqual(resetGame(),createGame());
console.log('렌 초아 안뜰 로직 테스트 통과');
