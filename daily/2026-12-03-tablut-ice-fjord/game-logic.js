(function(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined') module.exports = api;
  root.TablutLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  const size = 9;
  const corners = new Set(['0,0', '0,8', '8,0', '8,8']);
  const empty = () => Array.from({ length: size }, () => Array(size).fill(null));
  const inside = (r, c) => r >= 0 && r < size && c >= 0 && c < size;
  const sideOf = piece => piece === 'attack' ? 'attack' : 'defend';
  const special = (r, c) => corners.has(`${r},${c}`) || (r === 4 && c === 4);

  function createGame(overrides = {}) {
    const board = empty();
    [[0,3],[0,4],[0,5],[1,4],[3,0],[4,0],[5,0],[4,1],[3,8],[4,8],[5,8],[4,7],[8,3],[8,4],[8,5],[7,4]].forEach(([r,c]) => board[r][c] = 'attack');
    [[4,4,'king'],[4,3,'defend'],[4,5,'defend'],[3,4,'defend'],[5,4,'defend'],[3,3,'defend'],[3,5,'defend'],[5,3,'defend'],[5,5,'defend']].forEach(([r,c,p]) => board[r][c] = p);
    return { board, turn: 'attack', captured: [], ...overrides };
  }

  function getMoves(game, row, col) {
    const piece = game.board[row]?.[col];
    if (!piece) return [];
    const moves = [];
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr, dc]) => {
      let r = row + dr, c = col + dc;
      while (inside(r, c) && !game.board[r][c]) {
        if (piece === 'king' || !special(r, c)) moves.push([r, c]);
        r += dr; c += dc;
      }
    });
    return moves;
  }

  function allied(board, side, r, c) {
    if (!inside(r, c)) return false;
    const piece = board[r][c];
    return piece ? sideOf(piece) === side : special(r, c);
  }

  function applyMove(game, fromRow, fromCol, toRow, toCol) {
    const piece = game.board[fromRow]?.[fromCol];
    if (!piece || sideOf(piece) !== game.turn || !getMoves(game, fromRow, fromCol).some(([r,c]) => r === toRow && c === toCol)) throw new Error('둘 수 없는 이동');
    const board = game.board.map(row => row.slice());
    board[toRow][toCol] = piece;
    board[fromRow][fromCol] = null;
    const captured = game.captured.slice();
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr, dc]) => {
      const r = toRow + dr, c = toCol + dc, target = board[r]?.[c];
      if (target && sideOf(target) !== game.turn && target !== 'king' && allied(board, game.turn, r + dr, c + dc)) {
        board[r][c] = null; captured.push(target);
      }
    });
    let king = null;
    board.forEach((row, r) => row.forEach((token, c) => { if (token === 'king') king = [r, c]; }));
    if (king && [[1,0],[-1,0],[0,1],[0,-1]].every(([dr,dc]) => board[king[0]+dr]?.[king[1]+dc] === 'attack')) { board[king[0]][king[1]] = null; captured.push('king'); }
    return { board, turn: game.turn === 'attack' ? 'defend' : 'attack', captured };
  }

  function winner(game) {
    for (const key of corners) { const [r,c] = key.split(',').map(Number); if (game.board[r][c] === 'king') return 'defend'; }
    return game.board.flat().includes('king') ? null : 'attack';
  }
  return { createGame, getMoves, applyMove, winner };
});
