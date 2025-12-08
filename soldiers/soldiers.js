export function createSoldiers(owner) {
  let soldierList = [];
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
    bomb: 6,
    flag: 1,
  };
  for (let key in soldiers) {
    for (let i = 0; i < soldiers[key]; i++) {
      let soldier = { rank: key, owner: owner, position: null };
      soldierList.push(soldier);
    }
  }
  return soldierList;
}
