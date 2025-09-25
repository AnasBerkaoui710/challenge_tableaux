let array = [];

for (let i = 0; i < 3; i++) {
  array[i] = prompt("Entrez la chaîne " + (i + 1) + " :");
}
console.log(array)


//let array=[1,2,3]

let min = array[1]
let max = array[1]

for(let i=0 ; i<=array.length ; i++){
    
    if(min > array[i]){
        min = array[i]
        
    }

    if(max < array[i]){
        max = array[i]
       console.log(max);

    }
} 
console.log("le minimum du tableau est: ", min)
console.log("le maximum du tableau est: ", max)

