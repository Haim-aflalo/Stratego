import { validatebattle } from '../validation/vBattle.js';

export function battle(playerSoldier, computerSoldier, gameBoard) {
  let status = validatebattle(playerSoldier, computerSoldier);
  let pRow = playerSoldier.position[0];
  let pCol = playerSoldier.position[1];
  let cRow = computerSoldier.position[0];
  let cCol = computerSoldier.position[1];
  switch (status) {
    case 'same level':
      gameBoard[pRow][pCol] = '_';
      gameBoard[cRow][cCol] = '_';
      playerSoldier.position = null;
      computerSoldier.position = null;
      break;

    case 'playerSoldier':
      gameBoard[cRow][cCol] = '_';
      computerSoldier.position = null;
      break;
    case 'computerSoldier':
      gameBoard[pRow][pCol] = '_';
      playerSoldier.position = null;
      break;
    case 'bomb':
      gameBoard[pRow][pCol] = '_';
      gameBoard[cRow][cCol] = '_';
      playerSoldier.position = null;
      computerSoldier.position = null;
      break;
    case 'Player Won':
      return 'Player Won';

    case 'Computer Won':
      return 'Computer Won';
  }
  return;
}
