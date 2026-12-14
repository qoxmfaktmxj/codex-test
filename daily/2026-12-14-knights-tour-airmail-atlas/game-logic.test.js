const assert=require('node:assert/strict');
const {SIZE,createGame,legalMoves,move,resetGame}=require('./game-logic');

let game=createGame();
assert.equal(SIZE,5);
assert.equal(game.position,0);
assert.deepEqual(legalMoves(game),[7,11]);
assert.equal(move(game,6),game);
game=move(game,7);
assert.equal(game.position,7);
assert.deepEqual(game.visited,[0,7]);
assert.equal(game.moves,1);

game={...createGame(),position:23,visited:Array.from({length:25},(_,i)=>i).filter(i=>i!==14)};
game=move(game,14);
assert.equal(game.winner,true);
assert.match(game.message,/완주/);
assert.equal(move(game,5),game);
assert.deepEqual(resetGame(),createGame());
console.log('나이트 투어 항공우편 지도 로직 테스트 통과');
