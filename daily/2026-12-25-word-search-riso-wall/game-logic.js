const size=8;
const words=[{word:'별빛',line:[0,1]},{word:'노을바람',line:[7,15,23,31]},{word:'푸른별',line:[56,57,58]},{word:'마음속에',line:[16,24,32,40]}];
const letters=['별','빛','하','늘','꿈','꽃','길','노','다','람','빛','소','리','물','결','을','마','구','름','달','빛','새','벽','바','음','겨','울','숲','길','별','꽃','람','속','빛','노','래','별','빛','달','밤','에','푸','른','하','늘','꿈','물','결','은','꽃','길','달','빛','새','벽','바','람','푸','른','별','빛','소','리','밤'];
function createGame(){return {grid:[...letters],found:[],over:false,message:'첫 글자와 마지막 글자를 차례로 고르세요.'};}
function lineBetween(a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>=64||b>=64)return [];const ar=Math.floor(a/size),ac=a%size,br=Math.floor(b/size),bc=b%size,dr=br-ar,dc=bc-ac;const steps=Math.max(Math.abs(dr),Math.abs(dc));if(!steps||!(dr===0||dc===0||Math.abs(dr)===Math.abs(dc)))return [];const sr=dr/steps,sc=dc/steps;return Array.from({length:steps+1},(_,i)=>(ar+sr*i)*size+ac+sc*i);}
function sameLine(one,two){return one.length===two.length&&(one.every((v,i)=>v===two[i])||one.every((v,i)=>v===two[one.length-1-i]));}
function submitLine(game,a,b){if(game.over)return game;const line=lineBetween(a,b);const match=words.find(item=>sameLine(line,item.line));if(!match)return {...game,message:'목록에 없는 낱말이에요.'};if(game.found.includes(match.word))return {...game,message:'이미 찾은 낱말이에요.'};const found=[...game.found,match.word],over=found.length===words.length;return {...game,found,over,message:over?'모든 낱말을 찾았어요!':`「${match.word}」을 찾았어요.`};}
function resetGame(){return createGame();}
module.exports={createGame,lineBetween,submitLine,resetGame,words};
