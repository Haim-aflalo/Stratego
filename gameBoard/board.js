export function createBoard(boardSize = 10, fill = '_') {
  const board = [];
  for (let i = 0; i < boardSize; i++) {
    board.push(Array(boardSize).fill(fill));
  }
  return board;
};

console.table(createBoard())