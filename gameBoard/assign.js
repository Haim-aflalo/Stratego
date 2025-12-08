import { createBoard } from './board.js';
import { createSoldiers } from '../soldiers/soldiers.js';

export function assignSoldiers() {
  let board = createBoard();
  let computerSoldiers = createSoldiers('computer');
  let playerSoldiers = createSoldiers('player');

  for (let i = 0; i < board.length; i++) {
    if (playerSoldiers.length === 0 && computerSoldiers.length === 0) break;
    for (let j = 0; j < board.length; j++) {
      if (playerSoldiers.length === 0 && computerSoldiers.length === 0) break;
      var playerIndex = Math.floor(Math.random() * playerSoldiers.length);
      var computerIndex = Math.floor(Math.random() * computerSoldiers.length);
      if (board[i][j] === '_' && board[i + 6][j]) {
        playerSoldiers[playerIndex]['position'] = [i, j];
        computerSoldiers[computerIndex]['position'] = [i + 6, j];
        board[i][j] = playerSoldiers[playerIndex];
        board[i + 6][j] = computerSoldiers[computerIndex];
        computerSoldiers.splice(computerIndex, 1);
        playerSoldiers.splice(playerIndex, 1);
      }
    }
  }

  return board;
}
