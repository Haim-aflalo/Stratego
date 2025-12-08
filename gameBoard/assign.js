import { createSoldiers } from '../soldiers/soldiers.js';

export function assignSoldiers(board) {
  let computerSoldiersLst = createSoldiers('computer');
  let playerSoldiersLst = createSoldiers('player');
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < board.length; j++) {
      const computerSoldier = computerSoldiersLst.splice(
        Math.floor(Math.random() * computerSoldiersLst.length),
        1
      )[0];
      const playerSoldier = playerSoldiersLst.splice(
        Math.floor(Math.random() * playerSoldiersLst.length),
        1
      )[0];
      board[i + 6][j] = computerSoldier;
      board[i][j] = playerSoldier;
      computerSoldier['postion'] = [i + 6, j];
      playerSoldier['position'] = [i + j];
    }
  }

  return board;
}
