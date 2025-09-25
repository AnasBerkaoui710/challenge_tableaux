let numbers = [1,2,3,4,5,6,7,8,9,10]
let sum = 0
let avg = 0

for(let i=0 ; i<numbers.length ; i++){
   sum += numbers[i]
}
avg = sum/numbers.length
console.log("la somme des nombres dans le tableau est: ", sum)
console.log("la moyenne des valeurs du tableau est: ", avg)