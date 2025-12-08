export function createSoldiers(numbers = 40, owner) {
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
    bomb: 6,
    flag: 1,
  };
  if (numbers == 10) {
    for (let i = 1; i < numbers; i++) {
      soldierList.push({ rank: i, owner: owner, position: null });
    }
    soldierList.push({ rank: 'bomb', owner: owner, position: null });
  } else {
    for (let key in soldiers) {
      for (let i = 0; i < soldiers[key]; i++) {
        let soldier = { rank: key, owner: owner, position: null };
        soldierList.push(soldier);
      }
    }
  }
  return soldierList;
}
