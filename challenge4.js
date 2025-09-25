let array = [];

for (let i = 0; i < 3; i++) {
  array[i] = prompt("Entrez la chaîne " + (i + 1) + " :");
}

let search = prompt("Entrez la chaîne à rechercher :");

let pos = array.indexOf(search);

if (pos !== -1) {
  console.log('La chaîne "' + search + '" a été trouvée à la position ' + (pos + 1) + ".");
} else {
  console.log('La chaîne "' + search + '" n’a pas été trouvée.');
}