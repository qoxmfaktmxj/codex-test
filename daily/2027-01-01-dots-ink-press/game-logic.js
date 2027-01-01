function edgeList(size){const a=[];for(let r=0;r<=size;r++)for(let c=0;c<size;c++)a.push(`h-${r}-${c}`);for(let r=0;r<size;r++)for(let c=0;c<=size;c++)a.push(`v-${r}-${c}`);return a;}
function createState(size=3){return {size,edges:[],scores:[0,0],turn:'사람'};}
function addEdge(state,edge){if(!edgeList(state.size).includes(edge))throw new Error('잘못된 선');if(state.edges.includes(edge))throw new Error('이미 그은 선');return {...state,edges:[...state.edges,edge]};}
function completedBoxes(state,size=state.size){const has=e=>state.edges.includes(e),out=[];for(let r=0;r<size;r++)for(let c=0;c<size;c++)if(has(`h-${r}-${c}`)&&has(`h-${r+1}-${c}`)&&has(`v-${r}-${c}`)&&has(`v-${r}-${c+1}`))out.push(`${r}-${c}`);return out;}
function nextPlayer(p){return p==='사람'?'상대':'사람';}
function isFinished(state,size=state.size){return state.edges.length===edgeList(size).length;}
if(typeof module!=='undefined')module.exports={edgeList,createState,addEdge,completedBoxes,nextPlayer,isFinished};
