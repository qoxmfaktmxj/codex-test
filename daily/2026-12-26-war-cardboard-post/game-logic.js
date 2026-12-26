(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.WarCardLogic=api;})(globalThis,function(){
 const shuffle=cards=>{const out=[...cards];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
 const fresh=()=>shuffle([1,2,3,4,5,6,7,8,9,10]);
 const createGame=(player=fresh(),computer=fresh())=>({player:[...player],computer:[...computer],pot:[],last:null,over:false,winner:null,message:'봉투를 눌러 첫 카드를 배달하세요.'});
 const winnerName=winner=>winner==='player'?'내 카드':winner==='computer'?'상대 카드':'이번 배달';
 const finish=(game,last)=>{if(game.player.length&&game.computer.length)return null;if(!game.player.length&&!game.computer.length)return {...game,last,over:true,winner:'draw',message:'두 우편함이 비었어요. 이번 배달은 무승부입니다.'};const winner=game.player.length?'player':'computer';return {...game,last,over:true,winner,message:`${winnerName(winner)}가 모든 우편물을 모았어요!`};};
 const drawRound=game=>{
  if(game.over)return game;
  if(!game.player.length||!game.computer.length)return finish(game,game.last);
  const player=game.player.slice(),computer=game.computer.slice(),p=player.shift(),c=computer.shift(),pile=[...game.pot,p,c],last={player:p,computer:c};
  let next={...game,player,computer,pot:[],last};
  if(p>c)next={...next,player:[...player,...pile],message:'내 카드가 이겼어요!'};
  else if(c>p)next={...next,computer:[...computer,...pile],message:'상대 카드가 이겼어요.'};
  else next={...next,pot:pile,message:'같은 숫자예요. 다음 배달에서 승부를 가릅니다.'};
  return finish(next,last)||next;
 };
 return {createGame,drawRound,resetGame:createGame,shuffle};
});
