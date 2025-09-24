

const prompt = require("prompt-sync")();

let n = 0;
let somm = 0;
let max = 0;

do {
    n = +prompt("entrez un nombre:");
    if(n < 100){
        somm += n;
    }

    if(n > max ){
        max = n ;
    }

}while(n != 0);
console.log("la somme est:" + somm + "  le maximum est:" + max );



        
    
