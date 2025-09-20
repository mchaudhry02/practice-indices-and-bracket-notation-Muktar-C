//Task 1: Create a multi-dimensional array
let library = [
  ["Book A", "Book B", "Book C"],   // Shelf 1
  ["Movie A", "Movie B", "Movie C"], // Shelf 2
  ["Book D", "Movie D", "Book E"]    // Shelf 3
];

//Task 2: Access and log all elements with bracket notation & numbers
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);
console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

//Task 3: Access and log using variables row and item
for (let row = 0; row < library.length; row++) {
  for (let item = 0; item < library[row].length; item++) {
    console.log(library[row][item]);
  }
}

//Task 4: Loop through second shelf only
for (let item = 0; item < library[1].length; item++) {
  console.log(library[1][item]);
}

