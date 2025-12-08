import { validateMove } from "../validation/vMove.js";
import input from 'analiza-sync';

export function move(soldier){

    let optionalMove = validateMove(soldier["position"]);
    console.log(`you can move: ${optionalMove}`);
    let userMove = input("please write where do you want to go: ");
    
    while(!(optionalMove.includes(userMove))){

        console.log("you can't move there, please write good opsion");
        console.log(`you can move: ${optionalMove}`);
        userMove = input("please write where do you want to go: ");
    };

    switch (userMove){
        case "up":
            soldier["position"][0] --;
            break;
        case "down":
            soldier["position"][0] ++;
            break;
        case "rigth":
            soldier["position"][1] ++;
            break;
        case "left":
            soldier["position"][1] --;
            break;
    };

    return soldier
};

let a = { rank: '1', owner: 'player', position: [0,0] }
console.log(a);
move(a)
console.log(a);