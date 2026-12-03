(() => {
  const { createGame, getMoves, applyMove, winner } = window.TablutLogic;
  const boardEl = document.querySelector('#board'), status = document.querySelector('#status');
  let game = createGame(), selected = null;
  const name = side => side === 'attack' ? '검푸른 공격대' : '황토 수비대';
  function render() {
    boardEl.innerHTML = '';
    const won = winner(game), moves = selected ? getMoves(game, ...selected) : [];
    status.textContent = won ? `${won === 'attack' ? '공격대' : '수비대'} 승리 · ${won === 'defend' ? '왕이 항구에 닿았습니다' : '왕을 포위했습니다'}` : `${name(game.turn)} 차례`;
    game.board.forEach((row, r) => row.forEach((piece, c) => {
      const cell = document.createElement('button'); cell.type = 'button'; cell.className = 'cell';
      cell.setAttribute('role', 'gridcell'); cell.setAttribute('aria-label', `${r + 1}행 ${c + 1}열`);
      const legal = moves.some(([mr, mc]) => mr === r && mc === c);
      if (legal) cell.classList.add('legal');
      if (selected?.[0] === r && selected?.[1] === c) cell.classList.add('selected');
      if ((r === 4 && c === 4) || (r % 8 === 0 && c % 8 === 0)) cell.classList.add('harbor');
      if (piece) { const stone = document.createElement('i'); stone.className = `stone ${piece}`; stone.setAttribute('aria-hidden', 'true'); cell.append(stone); }
      cell.addEventListener('click', () => choose(r, c)); boardEl.append(cell);
    }));
  }
  function choose(r, c) { if (winner(game)) return; if (selected && getMoves(game, ...selected).some(([mr,mc]) => mr === r && mc === c)) { game = applyMove(game, ...selected, r, c); selected = null; } else { const piece = game.board[r][c]; selected = piece && (piece === 'attack' ? 'attack' : 'defend') === game.turn ? [r,c] : null; } render(); }
  document.querySelector('#reset').addEventListener('click', () => { game = createGame(); selected = null; render(); }); render();
})();
