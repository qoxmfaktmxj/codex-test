(function(root,factory){const api=factory();if(typeof module!=='undefined')module.exports=api;root.BaghChalLogic=api;})(globalThis,function(){
 const S=5,dirs=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]],inside=(r,c)=>r>=0&&r<S&&c>=0&&c<S;
 const createGame=()=>{const b=Array.from({length:S},()=>Array(S).fill(null));b[0][0]=b[0][4]=b[4][0]=b[4][4]='tiger';b[1][2]=b[2][1]=b[2][3]=b[3][2]='goat';return {board:b,turn:'tiger',captured:0,over:false,winner:null,message:'호랑이 차례예요. 호랑이 하나를 골라 움직이세요.'};};
 const raw=(g,r,c)=>{const p=g.board[r]?.[c];if(p!==g.turn)return [];const out=[];for(const [dr,dc] of dirs){const nr=r+dr,nc=c+dc;if(!inside(nr,nc))continue;if(!g.board[nr][nc])out.push({row:nr,col:nc});if(p==='tiger'&&g.board[nr][nc]==='goat'){const jr=r+dr*2,jc=c+dc*2;if(inside(jr,jc)&&!g.board[jr][jc])out.push({row:jr,col:jc,capture:{row:nr,col:nc}});}}return out;};
 const any=(g,t)=>g.board.some((row,r)=>row.some((p,c)=>p===t&&raw({...g,turn:t},r,c).length));
 const legalMoves=(g,r,c)=>g.over?[]:raw(g,r,c);
 const finish=g=>{if(!any(g,'tiger'))return {...g,over:true,winner:'goat',message:'염소 승리! 호랑이의 길을 모두 막았어요.'};if(g.captured>=5)return {...g,over:true,winner:'tiger',message:'호랑이 승리! 다섯 마리 염소를 잡았어요.'};return g;};
 const movePiece=(g,r,c,tr,tc)=>{const base=finish(g);if(base.over)return base;const m=legalMoves(base,r,c).find(x=>x.row===tr&&x.col===tc);if(!m)return base;const b=base.board.map(x=>[...x]),p=b[r][c];b[r][c]=null;b[tr][tc]=p;if(m.capture)b[m.capture.row][m.capture.col]=null;const next={...base,board:b,turn:p==='tiger'?'goat':'tiger',captured:(base.captured||0)+(m.capture?1:0),message:p==='tiger'&&m.capture?'잡았어요! 염소 차례입니다.':'좋아요. 상대 차례입니다.'};return finish(next);};return {createGame,legalMoves,movePiece};
});
