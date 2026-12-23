const assert=require('node:assert/strict');
const {createGame,addWord,resetGame}=require('./game-logic');
let g=createGame('바다','가게');
assert.equal(g.steps.length,1);assert.equal(g.steps[0],'바다');
g=addWord(g,'바보');assert.deepEqual(g.steps,['바다','바보']);assert.equal(g.over,false);
assert.deepEqual(addWord(g,'가게'),g);
g=addWord(g,'가보');g=addWord(g,'가게');assert.equal(g.over,true);assert.equal(g.won,true);
assert.deepEqual(resetGame('바다','가게'),createGame('바다','가게'));
console.log('단어 사다리 활자 계단 로직 테스트 통과');
