(() => {
  const { createGame, legalMoves, applyMove, winner } = window.NeutronLogic;
  const boardEl = document.querySelector('#board');
  const statusEl = document.querySelector('#status');
  let game = createGame(), selected = null;
  const label = side => side === 'south' ? '남쪽 관측대' : '북쪽 관측대';
  function render() {
    const win = winner(game); const legal = selected ? legalMoves(game, selected[0], selected[1]) : [];
    boardEl.innerHTML = '';
    game.board.forEach((row, r) => row.forEach((piece, c) => {
      const cell = document.createElement('button'); cell.type = 'button'; cell.className = 'cell'; cell.setAttribute('role', 'gridcell');
      const isSelected = selected?.[0] === r && selected?.[1] === c;
      const isTarget = legal.some(([lr,lc]) => lr === r && lc === c);
      if (isSelected) cell.classList.add('selected'); if (isTarget) cell.classList.add('target');
      cell.setAttribute('aria-label', piece === 'neutron' ? '중성자' : piece === 'south' ? '남쪽 신호말' : piece === 'north' ? '북쪽 신호말' : '빈 칸');
      if (piece) { const token = document.createElement('i'); token.className = `token ${piece}`; token.setAttribute('aria-hidden', 'true'); cell.append(token); }
      cell.addEventListener('click', () => move(r, c)); boardEl.append(cell);
    }));
    const neutronRow = game.board.findIndex(row => row.includes('neutron'));
    statusEl.textContent = win ? `${label(win)} 승리! ${neutronRow === 0 || neutronRow === 4 ? '중성자가 관측선에 닿았습니다.' : '중성자가 더는 움직일 수 없습니다.'}` : selected ? '도착할 칸을 선택하세요.' : `${label(game.turn)}: ${game.phase === 'neutron' ? '중성자를 움직이세요.' : '신호말 하나를 움직이세요.'}`;
    if (selected && legal.length) boardEl.querySelector('.target').focus();
  }
  function move(r, c) {
    if (winner(game)) return;
    if (selected && legalMoves(game, selected[0], selected[1]).some(([lr,lc]) => lr === r && lc === c)) { game = applyMove(game, selected[0], selected[1], r, c); selected = null; render(); return; }
    if (legalMoves(game, r, c).length) { selected = [r, c]; render(); }
  }
  document.querySelector('#reset').addEventListener('click', () => { game = createGame(); selected = null; render(); });
  render();
})();
