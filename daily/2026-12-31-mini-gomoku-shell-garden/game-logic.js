function createBoard(size){return Array(size*size).fill(null);}
function placeStone(board,index,player){if(board[index])throw new Error('이미 놓인 자리');if(!Number.isInteger(index)||index<0||index>=board.length)throw new Error('잘못된 자리');const next=board.slice();next[index]=player;return next;}
function checkWinner(board,index,row,size){const player=board[index];if(!player)return null;const col=index%size;for(const [dr,dc] of [[1,0],[0,1],[1,1],[1,-1]]){let count=1;for(const sign of [-1,1]){let r=row+dr*sign,c=col+dc*sign;while(r>=0&&r<size&&c>=0&&c<size&&board[r*size+c]===player){count++;r+=dr*sign;c+=dc*sign;}}if(count>=5)return player;}return null;}
function nextTurn(player){return player==='사람'?'컴퓨터':'사람';}
if(typeof module!=='undefined')module.exports={createBoard,placeStone,checkWinner,nextTurn};
