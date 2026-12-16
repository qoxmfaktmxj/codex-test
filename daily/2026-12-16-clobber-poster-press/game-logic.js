(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.ClobberLogic=api;})(globalThis,function(){
const ROWS=5,COLS=6,total=ROWS*COLS,opponent=color=>color==='red'?'blue':'red';
const createGame=()=>({board:Array.from({length:total},(_,i)=>(Math.floor(i/COLS)+i%COLS)%2===0?'red':'blue'),turn:'red',moves:0,winner:null,message:'붉은 잉크 차례 · 파란 잉크를 이웃 칸에서 덮으세요'});
const neighbors=index=>{const r=Math.floor(index/COLS),c=index%COLS;return [[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([y,x])=>y>=0&&y<ROWS&&x>=0&&x<COLS).map(([y,x])=>y*COLS+x)};
const legalMoves=(game,from)=>game.winner||game.board[from]!==game.turn?[]:neighbors(from).filter(to=>game.board[to]===opponent(game.turn));
const hasMove=game=>game.board.some((_,i)=>legalMoves(game,i).length>0);
const move=(game,from,to)=>{if(!legalMoves(game,from).includes(to))return game;const board=[...game.board];board[to]=game.turn;board[from]=null;const next={board,turn:opponent(game.turn),moves:game.moves+1,winner:null,message:''};if(!hasMove(next))return {...next,winner:game.turn,message:(game.turn==='red'?'붉은':'파란')+' 잉크 승리! 상대가 더는 덮을 수 없어요.'};return {...next,message:(next.turn==='red'?'붉은':'파란')+' 잉크 차례 · 이웃한 상대 잉크를 덮으세요'};};
return {ROWS,COLS,createGame,legalMoves,move,resetGame:createGame};
});
