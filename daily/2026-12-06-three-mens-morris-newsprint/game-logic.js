(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.MorrisLogic=api;})(globalThis,function(){
  const black='먹빛 활자',red='주홍 활자',players=[black,red];
  const winningLines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const other=player=>player===black?red:black;
  const edges=[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8],[0,3],[3,6],[1,4],[4,7],[2,5],[5,8],[0,4],[4,8],[2,4],[4,6]];
  const neighbors=index=>edges.filter(edge=>edge.includes(index)).map(edge=>edge[0]===index?edge[1]:edge[0]);
  const winner=board=>players.find(player=>winningLines.some(line=>line.every(index=>board[index]===player)))||null;
  const prompt=(turn,phase)=>turn+' 차례 · '+(phase==='놓기'?'빈 칸을 누르세요':'활자를 골라 이웃 칸으로 옮기세요');
  const createGame=()=>({board:Array(9).fill(null),turn:black,phase:'놓기',selected:null,winner:null,message:prompt(black,'놓기')});
  const select=(game,from)=>game.winner||game.phase!=='이동'||game.board[from]!==game.turn?{...game,message:'지금 움직일 활자를 고르세요'}:{...game,selected:from,message:'이웃한 빈 칸을 누르세요'};
  const play=(game,to)=>{
    if(game.winner||!Number.isInteger(to)||to<0||to>8||game.board[to])return {...game,message:'비어 있는 칸을 고르세요'};
    const board=game.board.slice();
    if(game.phase==='놓기')board[to]=game.turn;
    else {if(game.selected===null)return {...game,message:'먼저 옮길 활자를 고르세요'};if(!neighbors(game.selected).includes(to))return {...game,message:'이웃 칸으로만 옮길 수 있어요'};board[to]=game.turn;board[game.selected]=null;}
    const won=winner(board),nextPhase=game.phase==='놓기'&&board.filter(Boolean).length===6?'이동':game.phase,next=other(game.turn);
    return {...game,board,turn:won?game.turn:next,phase:nextPhase,selected:null,winner:won,message:won?game.turn+'의 승리입니다!':prompt(next,nextPhase)};
  };
  return {createGame,select,play,winningLines,players,resetGame:createGame,neighbors};
});
