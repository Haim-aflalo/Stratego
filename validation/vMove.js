export function validateMove(soldierPosition) {
  let optionalMoovement = ['up', 'down', 'rigth', 'left'];

  if (soldierPosition[0] === 0) {
    delete optionalMoovement[0];
  }

  if (soldierPosition[0] === 9) {
    delete optionalMoovement[1];
  }

  if (soldierPosition[1] === 0) {
    delete optionalMoovement[3];
  }

  if (optionalMoovement[1] === 9) {
    delete optionalMoovement[2];
  }

  return optionalMoovement;
}

// export function validateSoldierMove(playerSoldier){
//     let pPosition = [playerSoldier.position]
//     let optionalMoovement = ["up", "down", "rigth", "left"];

//     if(pPosition[0] === 0){
//         delete optionalMoovement[0];
//     };

//     if(pPosition[0] === 9){
//         delete optionalMoovement[1];
//     };

//     if(pPosition[1] === 0){
//         delete optionalMoovement[3];
//     };

//     if(pPosition[1] === 9){
//         delete optionalMoovement[2];
//     };

//     return optionalMoovement;

// };
