export function printBoard(board) {
  for (let row of board) {
    let line = row.map((cell) => {
      if (cell === '_') return '_';
      if (cell.owner === 'player') {
        if (cell.rank == 'bomb') return 'B';
        if (cell.rank == 'flag') return 'F';
        else {
          return cell.rank;
        }
      }
      if (cell.owner === 'computer') return 'O';
      return cell.rank.toString();
    });
    console.log(line.join(' | '));
  }
}
