const valid = i => { const r=Math.floor(i/7), c=i%7; return !((r<2||r>4)&&(c<2||c>4)); };
function createBoard(){ return Array.from({length:49},(_,i)=>valid(i) ? i!==24 : null); }
function legalMoves(board){ const out=[]; for(let i=0;i<49;i++) if(board[i]){ const r=Math.floor(i/7),c=i%7; for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const o=(r+dr)*7+c+dc,t=(r+2*dr)*7+c+2*dc;if(valid(t)&&board[o]&&board[t]===false) out.push({from:i,over:o,to:t});}} return out; }
function applyMove(board,m){const n=board.slice();n[m.from]=false;n[m.over]=false;n[m.to]=true;return n;}
function isWon(board){return board.filter(Boolean).length===1;}
if(typeof module!=='undefined') module.exports={createBoard,legalMoves,applyMove,isWon,valid};
