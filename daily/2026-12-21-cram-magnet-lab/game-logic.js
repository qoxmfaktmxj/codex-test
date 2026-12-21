(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.CramLogic=api;})(globalThis,function(){
 const SIZE=7, name=p=>p==='black'?'검은':'흰';
 const adjacent=(a,b)=>{const ar=Math.floor(a/SIZE),ac=a%SIZE,br=Math.floor(b/SIZE),bc=b%SIZE;return Math.abs(ar-br)+Math.abs(ac-bc)===1;};
 const createGame=()=>({board:Array(SIZE*SIZE).fill(null),turn:'black',over:false,winner:null,message:'검은 자석 타일을 가로 또는 세로로 놓으세요'});
 const legalPlacements=game=>{const pairs=[];for(let i=0;i<game.board.length;i++){if(game.board[i])continue;for(const j of [i+1,i+SIZE])if(j<game.board.length&&!game.board[j]&&adjacent(i,j))pairs.push([i,j]);}return pairs;};
 const placeDomino=(game,a,b)=>{if(game.over||!Number.isInteger(a)||!Number.isInteger(b)||!legalPlacements(game).some(([x,y])=>(x===a&&y===b)||(x===b&&y===a)))return game;const board=game.board.slice();board[a]=board[b]=game.turn;const next=game.turn==='black'?'white':'black';const probe={...game,board,turn:next};const stuck=legalPlacements(probe).length===0;return {...probe,over:stuck,winner:stuck?game.turn:null,message:stuck?`${name(game.turn)} 자석이 마지막 자리를 채웠습니다!`:`${name(next)} 자석 타일을 놓으세요`};};
 return {SIZE,createGame,legalPlacements,placeDomino,resetGame:createGame};
});
