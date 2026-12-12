(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.SaltaLogic=api;})(globalThis,function(){
  const RED='산호',BLUE='남색',SIZE=5;
  const other=piece=>piece===RED?BLUE:RED;
  const row=index=>Math.floor(index/SIZE),col=index=>index%SIZE;
  const inside=(r,c)=>r>=0&&r<SIZE&&c>=0&&c<SIZE;
  const createGame=()=>({board:[RED,RED,RED,RED,RED,RED,RED,RED,RED,RED,null,null,null,null,null,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE,BLUE],turn:RED,winner:null,forcedFrom:null,jumpTrail:[],message:'산호 차례 · 말을 한 칸 또는 뛰어넘어 강 건너편으로 보내세요'});
  const destinations=(board,from)=>{
    if(!board[from])return [];
    const moves=[];const r=row(from),c=col(from);
    for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
      if(!dr&&!dc)continue;const nr=r+dr,nc=c+dc,over=(r+dr)*SIZE+(c+dc),landR=r+dr*2,landC=c+dc*2;
      if(inside(nr,nc)&&!board[nr*SIZE+nc])moves.push(nr*SIZE+nc);
      if(inside(landR,landC)&&board[over]&&!board[landR*SIZE+landC])moves.push(landR*SIZE+landC);
    } return [...new Set(moves)];
  };
  const legalMoves=(game,from)=>game.winner||game.board[from]!==game.turn||(game.forcedFrom!==null&&game.forcedFrom!==from)?[]:destinations(game.board,from).filter(to=>game.forcedFrom===null||(Math.abs(row(to)-row(from))===2||Math.abs(col(to)-col(from))===2)&&!game.jumpTrail.includes(to));
  const hasWon=(board,piece)=>{const goal=piece===RED?SIZE-1:0;return board.every((cell,index)=>cell!==piece||row(index)===goal);};
  const play=(game,from,to)=>{
    if(game.winner||!legalMoves(game,from).includes(to))return game;
    const board=game.board.slice();board[to]=board[from];board[from]=null;const won=hasWon(board,game.turn),jumped=Math.abs(row(to)-row(from))===2||Math.abs(col(to)-col(from))===2,trail=jumped?(game.forcedFrom===null?[from,to]:[...game.jumpTrail,to]):[],continueJump=jumped&&!won&&destinations(board,to).some(next=>(Math.abs(row(next)-row(to))===2||Math.abs(col(next)-col(to))===2)&&!trail.includes(next)),next=other(game.turn);
    return {board,turn:won||continueJump?game.turn:next,winner:won?game.turn:null,forcedFrom:continueJump?to:null,jumpTrail:continueJump?trail:[],message:won?game.turn+'의 승리! 모든 말을 강 건너 계단에 올렸어요.':continueJump?'연속 점프! 같은 말을 계속 움직이세요.':next+' 차례 · 한 칸 또는 뛰어넘어 이동하세요'};
  };
  return {createGame,legalMoves,play,resetGame:createGame,RED,BLUE,SIZE};
});
