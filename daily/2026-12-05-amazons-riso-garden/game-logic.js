(function(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined') module.exports = api;
  root.AmazonsLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  const size = 6;
  const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  const other = side => side === 'coral' ? 'ink' : 'coral';
  const clone = board => board.map(row => row.slice());
  function createGame(overrides = {}) {
    const board = Array.from({ length: size }, () => Array(size).fill(null));
    [[0,1],[0,4]].forEach(([r,c]) => board[r][c] = 'ink');
    [[5,0],[5,5]].forEach(([r,c]) => board[r][c] = 'coral');
    return { board, turn: 'coral', phase: 'queen', moved: null, ...overrides };
  }
  function legalMoves(game, row, col) {
    const wanted = game.phase === 'arrow' ? game.turn : game.turn;
    if (game.phase === 'queen' && game.board[row]?.[col] !== wanted) return [];
    if (game.phase === 'arrow' && (row !== game.moved?.[0] || col !== game.moved?.[1])) return [];
    const board = game.board, moves = [];
    for (const [dr, dc] of dirs) {
      let r = row + dr, c = col + dc;
      while (r >= 0 && r < size && c >= 0 && c < size && !board[r][c]) { moves.push([r,c]); r += dr; c += dc; }
    }
    return moves;
  }
  function anyMove(game, side) { return game.board.some((row,r) => row.some((p,c) => p === side && legalMoves({...game, turn:side, phase:'queen'}, r,c).length)); }
  function winner(game) { return anyMove(game, game.turn) ? null : other(game.turn); }
  function applyMove(game, fromRow, fromCol, toRow, toCol) {
    if (winner(game)) throw new Error('이미 끝난 경기');
    if (!legalMoves(game, fromRow, fromCol).some(([r,c]) => r === toRow && c === toCol)) throw new Error('둘 수 없는 이동');
    const board = clone(game.board);
    if (game.phase === 'queen') { board[toRow][toCol] = board[fromRow][fromCol]; board[fromRow][fromCol] = null; return { board, turn: game.turn, phase: 'arrow', moved: [toRow,toCol] }; }
    board[toRow][toCol] = 'arrow'; return { board, turn: other(game.turn), phase: 'queen', moved: null };
  }
  return { createGame, legalMoves, applyMove, winner };
});
