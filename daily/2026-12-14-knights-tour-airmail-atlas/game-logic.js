(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.KnightLogic=api;})(globalThis,function(){
const SIZE=5,steps=[[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]],row=i=>Math.floor(i/SIZE),col=i=>i%SIZE,inside=(r,c)=>r>=0&&r<SIZE&&c>=0&&c<SIZE;
const createGame=()=>({position:0,visited:[0],moves:0,winner:false,message:'출발 우체국에서 시작합니다 · 말이 갈 수 있는 다음 도시를 고르세요'});
const legalMoves=game=>game.winner?[]:steps.map(([dr,dc])=>[row(game.position)+dr,col(game.position)+dc]).filter(([r,c])=>inside(r,c)).map(([r,c])=>r*SIZE+c).filter(i=>!game.visited.includes(i)).sort((a,b)=>a-b);
const move=(game,to)=>{if(!legalMoves(game).includes(to))return game;const visited=[...game.visited,to],winner=visited.length===SIZE*SIZE;return {position:to,visited,moves:game.moves+1,winner,message:winner?'항공우편 지도 완주! 25개 도시를 모두 방문했어요.':'다음 도시를 고르세요 · '+visited.length+'/25 도시 방문'};};
return {SIZE,createGame,legalMoves,move,resetGame:createGame};});
