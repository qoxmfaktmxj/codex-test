const routes={"바다|가게":['바다','바보','가보','가게'],"나무|바다":['나무','나비','바비','바다']};
function createGame(start='바다',target='가게'){return{start,target,allowed:routes[`${start}|${target}`]||[start,target],steps:[start],over:false,won:false}}
function addWord(game,word){word=(word||'').trim();const last=game.steps.at(-1);if(game.over||!game.allowed.includes(word)||[...word].length!==last.length||word===last)return game;let diffs=0;for(let i=0;i<word.length;i++)if(word[i]!==last[i])diffs++;if(diffs!==1)return game;const steps=[...game.steps,word],won=word===game.target;return{...game,steps,over:won,won}}
function resetGame(start,target){return createGame(start,target)}
if(typeof module!=='undefined')module.exports={createGame,addWord,resetGame};
