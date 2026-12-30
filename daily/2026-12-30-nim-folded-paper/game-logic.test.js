const assert = require('assert');
const { validMoves, applyMove, isOver, winner } = require('./game-logic.js');
assert.deepStrictEqual(validMoves([3,0,2]), [{pile:0,count:1},{pile:0,count:2},{pile:0,count:3},{pile:2,count:1},{pile:2,count:2}]);
assert.deepStrictEqual(applyMove([3,2,1], {pile:1,count:2}), [3,0,1]);
assert.strictEqual(isOver([0,0,0]), true);
assert.strictEqual(winner('사람',[0,0,0]), '사람');
assert.strictEqual(winner('컴퓨터',[0,0,0]), '컴퓨터');
assert.strictEqual(validMoves([5]).length, 3);
console.log('님 로직 테스트 통과');
