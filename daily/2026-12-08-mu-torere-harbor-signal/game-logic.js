(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.MuTorereLogic=api;})(globalThis,function(){
  const RED='붉은 부표',BLUE='푸른 부표',CENTER=8;
  const initial=[RED,RED,RED,RED,BLUE,BLUE,BLUE,BLUE,null];
  const other=piece=>piece===RED?BLUE:RED;
  const createGame=()=>({board:initial.slice(),turn:RED,selected:null,winner:null,message:'붉은 부표 차례 · 부표를 골라 빈 정박점으로 옮기세요'});
  const neighbors=index=>index===CENTER?[0,1,2,3,4,5,6,7]:[(index+7)%8,(index+1)%8,CENTER];
  const legalMoves=(game,from)=>!game.winner&&game.board[from]===game.turn?neighbors(from).filter(to=>!game.board[to]):[];
  const allMoves=game=>game.board.flatMap((piece,index)=>piece===game.turn?legalMoves(game,index):[]);
  const select=(game,index)=>game.board[index]===game.turn?{...game,selected:index,message:'파도 고리가 빛나는 빈 정박점을 고르세요'}:{...game,message:'내 색의 부표를 먼저 고르세요'};
  const move=(game,to)=>{
    if(game.selected===null||!legalMoves(game,game.selected).includes(to))return {...game,message:'빛나는 항로로만 이동할 수 있어요'};
    const board=game.board.slice();board[to]=game.turn;board[game.selected]=null;
    const next=other(game.turn),draft={board,turn:next,selected:null,winner:null,message:''};
    const winner=allMoves(draft).length?null:game.turn;
    return {...draft,winner,message:winner?winner+'의 승리입니다! 상대 부표가 움직일 곳이 없어요.':next+' 차례 · 빈 정박점 하나를 노리세요'};
  };
  return {createGame,legalMoves,select,move,resetGame:createGame,RED,BLUE};
});
