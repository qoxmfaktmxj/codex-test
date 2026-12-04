(function(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined') module.exports = api;
  root.NeutronLogic = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  const size = 5;
  const empty = () => Array.from({ length: size }, () => Array(size).fill(null));
  const inside = (r, c) => r >= 0 && r < size && c >= 0 && c < size;
  const opponent = side => side === 'south' ? 'north' : 'south';
  const copyBoard = board => board.map(row => row.slice());

  function createGame(overrides = {}) {
    const board = empty();
    for (let c = 0; c < size; c += 1) { board[0][c] = 'south'; board[4][c] = 'north'; }
    board[2][2] = 'neutron';
    return { board, turn: 'south', phase: 'neutron', ...overrides };
  }

  function legalMoves(game, row, col) {
    const piece = game.board[row]?.[col];
    if (!piece || (game.phase === 'neutron' ? piece !== 'neutron' : piece !== game.turn)) return [];
    const moves = [];
    for (const [dr, dc] of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]) {
      let r = row + dr, c = col + dc;
      let last = null;
      while (inside(r, c) && !game.board[r][c]) { last = [r, c]; r += dr; c += dc; }
      if (last) moves.push(last);
    }
    return moves;
  }

  function winner(game) {
    const neutronRow = game.board.findIndex(row => row.includes('neutron'));
    if (neutronRow === 0) return 'south';
    if (neutronRow === size - 1) return 'north';
    if (game.phase === 'neutron' && neutronRow !== -1 && legalMoves(game, neutronRow, game.board[neutronRow].indexOf('neutron')).length === 0) return opponent(game.turn);
    return null;
  }

  function applyMove(game, fromRow, fromCol, toRow, toCol) {
    if (winner(game)) throw new Error('이미 끝난 경기');
    if (!legalMoves(game, fromRow, fromCol).some(([r,c]) => r === toRow && c === toCol)) throw new Error('둘 수 없는 이동');
    const board = copyBoard(game.board);
    board[toRow][toCol] = board[fromRow][fromCol];
    board[fromRow][fromCol] = null;
    if (game.phase === 'neutron') return { board, turn: game.turn, phase: 'piece' };
    return { board, turn: opponent(game.turn), phase: 'neutron' };
  }
  return { createGame, legalMoves, applyMove, winner };
});
