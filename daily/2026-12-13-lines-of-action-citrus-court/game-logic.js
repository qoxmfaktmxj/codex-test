(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.LoaLogic=api;})(globalThis,function(){
  const SIZE=8,ORANGE='주황',BLUE='파랑';
  const other=piece=>piece===ORANGE?BLUE:ORANGE;
  const row=index=>Math.floor(index/SIZE),col=index=>index%SIZE;
  const inside=(r,c)=>r>=0&&r<SIZE&&c>=0&&c<SIZE;
  const index=(r,c)=>r*SIZE+c;
  const createGame=()=>{const board=Array(64).fill(null);for(let c=1;c<7;c++){board[c]=ORANGE;board[56+c]=ORANGE;}for(let r=1;r<7;r++){board[index(r,0)]=BLUE;board[index(r,7)]=BLUE;}return {board,turn:ORANGE,phase:'play',winner:null,message:'주황 차례 · 같은 줄의 말 수만큼 움직여 말을 한 덩어리로 만드세요'};};
  const lineCount=(board,from,dr,dc)=>board.reduce((count,piece,a)=>{const sameLine=(dr===0&&row(a)===row(from))||(dc===0&&col(a)===col(from))||(dr===dc&&row(a)-col(a)===row(from)-col(from))||(dr===-dc&&row(a)+col(a)===row(from)+col(from));return count+(piece&&sameLine?1:0);},0);
  const directions=[[0,-1],[0,1],[-1,0],[-1,-1],[1,1],[-1,1],[1,-1]];
  const legalMoves=(game,from)=>{if(game.winner||game.board[from]!==game.turn)return [];const moves=[];for(const [dr,dc] of directions){const steps=lineCount(game.board,from,dr,dc),r=row(from)+dr*steps,c=col(from)+dc*steps;if(!inside(r,c))continue;let blocked=false;for(let n=1;n<steps;n++){if(game.board[index(row(from)+dr*n,col(from)+dc*n)]===other(game.turn))blocked=true;}const to=index(r,c);if(!blocked&&game.board[to]!==game.turn)moves.push(to);}return moves;};
  const isConnected=(board,piece)=>{const pieces=board.map((v,i)=>v===piece?i:null).filter(v=>v!==null);if(!pieces.length)return false;const seen=new Set([pieces[0]]),stack=[pieces[0]];while(stack.length){const at=stack.pop();for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const r=row(at)+dr,c=col(at)+dc,next=index(r,c);if(inside(r,c)&&board[next]===piece&&!seen.has(next)){seen.add(next);stack.push(next);}}}return seen.size===pieces.length;};
  const play=(game,from,to)=>{if(!legalMoves(game,from).includes(to))return game;const board=game.board.slice(),piece=game.turn;board[to]=piece;board[from]=null;const winner=isConnected(board,piece)?piece:null;const turn=winner?piece:other(piece);return {board,turn,phase:'play',winner,message:winner?piece+'의 승리! 모든 말이 한 덩어리가 되었어요.':turn+' 차례 · 같은 줄의 말 수만큼 움직이세요'};};
  return {createGame,legalMoves,play,isConnected,resetGame:createGame,ORANGE,BLUE,SIZE};
});
