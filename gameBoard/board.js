export function createBoard() {
  const board = [];
  for (let i = 0; i < 10; i++) {
    board.push(Array(10).fill('_'));
  }
  return board;
}
