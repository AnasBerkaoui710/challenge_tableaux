
let array = []

let longueur = prompt("quelle est la longueur du tableau: ")
for(let i=0 ; i< longueur ; i++){
    let num = prompt("entrer un nombre: ")
    array.push(num)
}
let numwant = prompt("entrer le nombre recherché: ")


console.log(array.indexOf(numwant))
