(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.LenChoaLogic=api;})(globalThis,function(){
  const TIGER='사자',HUNTER='사냥꾼',dirs=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const other=piece=>piece===TIGER?HUNTER:TIGER;
  const at=(row,col)=>row*5+col,rc=index=>[Math.floor(index/5),index%5];
  const initial=[TIGER,null,null,null,TIGER,null,null,null,null,null,null,null,null,...Array(12).fill(HUNTER)];
  const createGame=()=>({board:initial.slice(),turn:TIGER,selected:null,winner:null,message:'사자를 골라 안뜰을 누비세요'});
  const legalMoves=(game,from)=>{
    const piece=game.board[from]; if(!piece||piece!==game.turn||game.winner)return [];
    const [row,col]=rc(from),moves=[];
    dirs.forEach(([dr,dc])=>{const near=[row+dr,col+dc],far=[row+dr*2,col+dc*2];
      if(near[0]<0||near[0]>4||near[1]<0||near[1]>4)return;
      const next=at(...near);
      if(!game.board[next])moves.push(next);
      if(piece===TIGER&&far[0]>=0&&far[0]<5&&far[1]>=0&&far[1]<5&&game.board[next]===HUNTER&&!game.board[at(...far)])moves.push(at(...far));
    }); return moves;
  };
  const allMoves=game=>game.board.flatMap((piece,index)=>piece===game.turn?legalMoves(game,index):[]);
  const status=(turn)=>turn===TIGER?'사자 차례 · 사냥꾼을 뛰어넘어 포획할 수 있어요':'사냥꾼 차례 · 사자를 둘러싸세요';
  const select=(game,index)=>game.board[index]===game.turn?{...game,selected:index,message:'햇빛 점이 있는 칸으로 움직이세요'}:{...game,message:'내 말을 먼저 고르세요'};
  const move=(game,to)=>{
    if(game.selected===null||!legalMoves(game,game.selected).includes(to))return {...game,message:'표시된 칸으로만 움직일 수 있어요'};
    const board=game.board.slice(),from=game.selected,[fr,fc]=rc(from),[tr,tc]=rc(to); board[to]=game.turn;board[from]=null;
    if(game.turn===TIGER&&(Math.abs(tr-fr)===2||Math.abs(tc-fc)===2))board[at((fr+tr)/2,(fc+tc)/2)]=null;
    const tigers=board.filter(piece=>piece===TIGER).length,hunters=board.filter(piece=>piece===HUNTER).length,next=other(game.turn);
    let winner=tigers===0?HUNTER:hunters===0?TIGER:null;
    const draft={board,turn:next,selected:null,winner,message:''}; if(!winner&&!allMoves(draft).length)winner=game.turn;
    return {...draft,winner,message:winner?winner+'의 승리입니다!':status(next)};
  };
  return {createGame,legalMoves,select,move,resetGame:createGame,TIGER,HUNTER};
});
