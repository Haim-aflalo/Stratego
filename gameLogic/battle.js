import { validatebattle } from '../validation/vBattle.js';

export function battle(playerSoldier, computerSoldier) {
  let status = validatebattle(playerSoldier, computerSoldier);
  let playerPositionI = playerSoldier.position[0];
  let playerPositionJ = playerSoldier.position[1];
  let computerPositionI = computerSoldier.position[0];
  let computerPositionJ = computerSoldier.position[1];
  switch (status) {
    case 'same level':
      gameBoard[playerPositionI][playerPositionJ] = '_';
      gameBoard[computerPositionI][computerPositionJ] = '_';
    case 'playerSoldier':
      gameBoard[computerPositionI][computerPositionJ] = '_';
    case 'computerSoldier':
      gameBoard[playerPositionI][playerPositionJ] = '_';
    case 'same team':
      return;
  }
  return;
}
