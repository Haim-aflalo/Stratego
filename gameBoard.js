export function createBoard(boardSize = 10, fill = '_') {
  const board = [];
  for (let i = 0; i < boardSize; i++) {
    board.push(Array(boardSize).fill(fill));
  }
  return board;
}

export function createGame() {
  let board = createBoard();
  let computerSoldiers = createSoldiers();
  for (let x = 1; x, computerSoldiers.length; x++) {
    for (let i = 0; i < board.length; i++) {
      for (let j = 0; j < board.length; j++) {
        var index = Math.floor(Math.random() * computerSoldiers.length);
        if (board[i][j] == '_') {
          board[i][j] = computerSoldiers[index];
          computerSoldiers.splice(index, 1);
        }
      }
    }
  }
  return board;
}

export function createSoldiers() {
  const soldierList = [];
  const soldiers = {
    1: 1,
    2: 8,
    3: 5,
    4: 4,
    5: 4,
    6: 4,
    7: 3,
    8: 2,
    9: 1,
    10: 1,
    flag: 1,
  };
  for (let key in soldiers) {
    for (let i = 0; i < soldiers[key]; i++) {
      soldierList.push(key);
    }
  }
  return soldierList;
}
let a = createBoard();
console.table(createGame(a));

//   index = Math.floor(Math.random() * board.length);
//   board[0][index] = Math.floor(Math.random() * 9) + 1;
//   displayBoard[0][index] = 'V';
// }

// export function war(board,playerSoldier,computerSoldier){
//     if (playerSoldier.rank < computerSoldier.rank){
//         board[playerSoldier.position[0][1]] == '_'
//     }
//     if (playerSoldier.rank > computerSoldier.rank){
//         board[computerSoldier.position[0][1]] == '_'
//     }
//     else{
//         board[playerSoldier.position[0][1]] == '_'
//         board[computerSoldier.position[0][1]] == '_'
//     }
// }
