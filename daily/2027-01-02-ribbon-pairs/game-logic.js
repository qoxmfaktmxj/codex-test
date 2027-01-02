function createState(symbols){const cards=[...symbols,...symbols].sort(()=>Math.random()-.5).map((value,id)=>({id,value}));return {cards,open:[],matched:[],moves:0,locked:false};}
function flip(state,index){if(state.locked||state.matched.includes(index)||state.open.includes(index))return state;if(state.open.length>=2)return state;return {...state,open:[...state.open,index],moves:state.open.length===1?state.moves+1:state.moves};}
function isMatch(state,a,b){return state.cards[a]?.value===state.cards[b]?.value;}
function isFinished(state){return state.matched.length===state.cards.length;}
module.exports={createState,flip,isMatch,isFinished};
