const assert=require('assert'); const {createState, flip, isMatch, isFinished}=require('./game-logic.js');
let s=createState(['해','달','별']); assert.strictEqual(s.cards.length,6); assert.strictEqual(s.moves,0);
assert.deepStrictEqual(flip(s,0).open,[0]); assert.strictEqual(isMatch(s,0,1),false); assert.strictEqual(isFinished({...s,matched:[0,1,2,3,4,5]}),true);
console.log('리본 짝맞추기 로직 테스트 통과');
