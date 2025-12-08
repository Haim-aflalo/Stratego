// export function createGame() {
//   let board = createBoard();
//   let computerSoldiers = createSoldiers('computer');
//   for (let x = 0; x < computerSoldiers.length; x++) {
//     for (let i = 0; i < board.length; i++) {
//       for (let j = 0; j < board.length; j++) {
//         var index = Math.floor(Math.random() * computerSoldiers.length);
//         if (board[i][j] == '_') {
//           // computerSoldiers[index].owner = 'computer';
//           board[i][j] = computerSoldiers[index];
//           computerSoldiers.splice(index, 1);
//         }
//       }
//       board.push('_');
//     }
//   }
//   return board;
// }
