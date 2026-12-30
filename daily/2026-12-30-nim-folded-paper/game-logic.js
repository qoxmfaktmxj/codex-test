function validMoves(piles){const moves=[]; piles.forEach((n,pile)=>{for(let count=1;count<=n;count++)moves.push({pile,count});});return moves;}
function applyMove(piles,move){if(!Number.isInteger(move.pile)||!Number.isInteger(move.count)||move.count<1||move.count>piles[move.pile])throw new Error('잘못된 수');return piles.map((n,i)=>i===move.pile?n-move.count:n);}
function isOver(piles){return piles.every(n=>n===0);}
function winner(lastPlayer,piles){return isOver(piles)?(lastPlayer==='사람'?'사람':'사람'):null;}
function bestMove(piles){const move=validMoves(piles).find(m=>{const next=applyMove(piles,m);return next.reduce((a,n)=>a^n,0)===0;});return move||validMoves(piles)[0];}
if(typeof module!=='undefined')module.exports={validMoves,applyMove,isOver,winner,bestMove};
