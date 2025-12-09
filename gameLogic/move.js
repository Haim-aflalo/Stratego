import { validateMove } from '../validation/vMove.js';
// import input from 'analiza-sync';

export function computerMove(soldier, gameBoard) {
  let optionalMove = validateMove(soldier, gameBoard);
  const index = Math.floor(Math.random() * optionalMove.length);
  const choice = optionalMove[index];
  console.log(optionalMove);

  console.log(choice);

  switch (choice) {
    case 'up':
      soldier.position[0]--;
      break;
    case 'down':
      soldier.position[0]++;
      break;
    case 'right':
      soldier.position[1]--;
      break;
    case 'left':
      soldier.position[1]++;
      break;
  }

  return;
}

export function playerMove(soldier, gameBoard) {
  let optionalMove = validateMove(soldier, gameBoard);
  if (optionalMove.length === 0) {
    console.log('No valid moves for soldier.');
    return soldier; // ne bouge pas
  }
  console.log(`you can move: ${optionalMove}`);
  let userMove = input('please write where do you want to go: ');
  while (!optionalMove.includes(userMove)) {
    console.log("you can't move there, please write good opsion");
    console.log(`you can move: ${optionalMove}`);
    userMove = input('please write where do you want to go: ');
  }
  const index = Math.floor(Math.random() * optionalMove.length);
  const choice = optionalMove[index];
  console.log(choice);
  switch (choice) {
    case 'up':
      soldier.position[0]--;
      gameBoard;
      break;
    case 'down':
      soldier.position[0]++;
      break;
    case 'right':
      soldier.position[1]++;
      break;
    case 'left':
      soldier.position[1]--;
      break;
  }

  return soldier;
}
