(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.PongHauKiLogic=api;})(globalThis,function(){
 const links=[[2],[2],[0,1,3,4],[2],[2]], name=p=>p==='red'?'붉은':'푸른';
 const createGame=()=>({board:['red','red',null,'blue','blue'],turn:'red',over:false,winner:null,message:'붉은 실패를 가운데 구멍으로 옮기세요'});
 const legalMoves=(game,from)=>game.board[from]===game.turn?links[from].filter(to=>!game.board[to]):[];
 const movePiece=(game,from,to)=>{if(game.over||!Number.isInteger(from)||!legalMoves(game,from).includes(to))return game;const board=game.board.slice();board[to]=board[from];board[from]=null;const next=game.turn==='red'?'blue':'red';const probe={...game,board,turn:next};const stuck=!board.some((piece,i)=>piece===next&&legalMoves(probe,i).length);return {...probe,over:stuck,winner:stuck?game.turn:null,message:stuck?`${name(game.turn)} 실이 길을 막았습니다!`:`${name(next)} 실패를 빈 구멍으로 옮기세요`};};
 return {createGame,legalMoves,movePiece,resetGame:createGame,links};
});
