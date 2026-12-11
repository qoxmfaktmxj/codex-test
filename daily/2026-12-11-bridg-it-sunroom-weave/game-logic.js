(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.BridgItLogic=api;})(globalThis,function(){
  const RED='산호 실',BLUE='코발트 실',SIZE=5;
  const other=piece=>piece===RED?BLUE:RED;
  const createGame=()=>({board:Array(SIZE*SIZE).fill(null),turn:RED,winner:null,message:'산호 실 차례 · 위와 아래를 먼저 이으세요'});
  const legalMoves=game=>game.winner?[]:game.board.flatMap((piece,index)=>piece===null?[index]:[]);
  const neighbors=index=>{const row=Math.floor(index/SIZE),col=index%SIZE;return [[row-1,col],[row+1,col],[row,col-1],[row,col+1]].filter(([r,c])=>r>=0&&r<SIZE&&c>=0&&c<SIZE).map(([r,c])=>r*SIZE+c);};
  const hasConnection=(board,piece)=>{
    const starts=piece===RED?[0,1,2,3,4]:[0,5,10,15,20]; const targets=piece===RED?new Set([20,21,22,23,24]):new Set([4,9,14,19,24]);
    const queue=starts.filter(index=>board[index]===piece),seen=new Set(queue);
    while(queue.length){const index=queue.shift();if(targets.has(index))return true;neighbors(index).forEach(next=>{if(board[next]===piece&&!seen.has(next)){seen.add(next);queue.push(next);}});}return false;
  };
  const play=(game,index)=>{if(game.winner)return game;if(!legalMoves(game).includes(index))return {...game,message:'비어 있는 직조점만 고를 수 있어요'};const board=game.board.slice();board[index]=game.turn;const won=hasConnection(board,game.turn);const next=other(game.turn);return {board,turn:won?game.turn:next,winner:won?game.turn:null,message:won?game.turn+'의 승리입니다! 햇살 길을 완성했어요.':next+' 차례 · '+(next===RED?'위와 아래':'왼쪽과 오른쪽')+'를 이으세요'};};
  return {createGame,legalMoves,play,hasConnection,resetGame:createGame,RED,BLUE,SIZE};
});
