const prompt = require("prompt-sync")();
let num = prompt("entrez un nombre:");


let count =  0;
for(let i=2 ; i < num; i++){
    if (num % i === 0){
        count++;
        console.log("le nombre n'est pas premier");
        break;
    } 
}
if (count === 0) {
    console.log("le nombre est premier");
    
}
