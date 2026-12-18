(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.BowlingLogic=api;})(globalThis,function(){
const createGame=()=>({frame:1,roll:1,first:null,pins:Array.from({length:10},(_,i)=>i),frames:[],over:false,message:'레인을 눌러 공을 굴리세요 · 한 프레임에 두 번 던집니다'});
const scoreFrame=rolls=>rolls.reduce((sum,pins)=>sum+pins,0);
const roll=(game,hit)=>{
 if(game.over||!Number.isInteger(hit)||hit<0||hit>game.pins.length)return game;
 const left=game.pins.slice(hit), rolls=game.roll===1?[hit]:[game.first,hit];
 const strike=game.roll===1&&hit===10, finished=strike||game.roll===2;
 if(!finished)return {...game,pins:left,first:hit,roll:2,message:`${hit}개 넘어짐 · 남은 핀 ${left.length}개`};
 const frame={first:rolls[0],second:strike?null:rolls[1],score:scoreFrame(rolls)};
 const frames=[...game.frames,frame], over=frames.length===10;
 return {frame:over?10:game.frame+1,roll:1,first:null,pins:over?left:Array.from({length:10},(_,i)=>i),frames,over,message:over?`게임 종료 · 합계 ${frames.reduce((s,f)=>s+f.score,0)}점`:(strike?'스트라이크! 다음 프레임으로':'다음 프레임 · 레인을 눌러 공을 굴리세요')};
};
return {createGame,roll,scoreFrame,resetGame:createGame};
});
