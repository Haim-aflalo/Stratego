export function validatebattle(playerSoldier, computerSoldier) {
  if (playerSoldier.rank == computerSoldier.rank) {
    return 'same level';
  }
  if (playerSoldier.rank > computerSoldier.rank) {
    return 'playerSoldier';
  }
  if (playerSoldier.rank < computerSoldier.rank) {
    return 'computerSoldier';
  }
}
