(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.GlassMazeLogic=api;})(globalThis,function(){
const MAP=['###########','#         #','# ### ### #','# #     # #','# # ### # #','#   #     #','### # ### #','#         #','###########'];
const DIRECTIONS={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
const isOpen=(x,y)=>Boolean(MAP[y])&&MAP[y][x]!=='#';
const createGame=()=>{const dots=[];MAP.forEach((row,y)=>[...row].forEach((cell,x)=>{if(cell===' '&&(x!==1||y!==1)&&(x!==9||y!==7))dots.push({x,y})}));return {player:{x:1,y:1},ghost:{x:9,y:7},ghostDirection:'left',dots,score:0,over:false,won:false,message:'화살표 또는 아래 조작판으로 빛 점을 모두 모으세요.'}};
const remainingDots=game=>game.dots.length;
const same=(a,b)=>a.x===b.x&&a.y===b.y;
const moveGhost=game=>{let direction=DIRECTIONS[game.ghostDirection],next={x:game.ghost.x+direction.x,y:game.ghost.y+direction.y};if(!isOpen(next.x,next.y)){direction=direction.x?{x:-direction.x,y:0}:{x:0,y:-direction.y};next={x:game.ghost.x+direction.x,y:game.ghost.y+direction.y}}const ghostDirection=direction.x===1?'right':direction.x===-1?'left':direction.y===1?'down':'up';return {...game,ghost:next,ghostDirection};};
const step=(game,direction)=>{if(game.over||game.won)return game;if(same(game.player,game.ghost))return {...game,over:true,message:'유령에게 닿았어요. 새 미로를 눌러 다시 시작하세요.'};const target={x:game.player.x+direction.x,y:game.player.y+direction.y};if(!isOpen(target.x,target.y))return game;if(same(target,game.ghost))return {...game,player:target,over:true,message:'유령에게 닿았어요. 새 미로를 눌러 다시 시작하세요.'};let next={...game,player:target};const ate=next.dots.some(dot=>same(dot,target));if(ate)next={...next,dots:next.dots.filter(dot=>!same(dot,target)),score:next.score+10};if(!next.dots.length)return {...next,won:true,message:'미로 완주! 모든 빛 점을 모았어요.'};next=moveGhost(next);if(same(next.player,next.ghost))return {...next,over:true,message:'유령에게 닿았어요. 새 미로를 눌러 다시 시작하세요.'};return {...next,message:ate?'빛 점을 모았어요. 계속 가세요.':'벽을 피해 빛 점을 모으세요.'};};
return {MAP,DIRECTIONS,createGame,step,remainingDots,isOpen};
});
