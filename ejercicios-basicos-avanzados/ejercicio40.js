//Ejercicio 40
// 1. Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parámetro.
// Haz varios ejemplos y compruébalos.

function findArrayIndex(array, text) {
  //Tu codigo

  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

// prints
console.log(findArrayIndex(mainCharacters, "Leia"));
// Devuelve la posc buena ^
console.log(findArrayIndex(mainCharacters, "Yoda"));
console.log(findArrayIndex(mainCharacters, "obi-wan"));
// Devuelven -1 porque no estan dentro del array ^

// Parte 2

function removeItem(array, text) {
  const index = findArrayIndex(array, text);
  if (index !== -1) {
    array.splice(index, 1);
  }
  return array;
}

// prints

console.log("PARTE ll antes de borrar a Rey: ");
console.log(mainCharacters);
console.log("PARTE ll Despues de borrar a Rey: ");
console.log(removeItem(mainCharacters, "Rey"));
console.log(
  "Se intenta borrar a YODA pero como no existe, no se borra y queda: ",
);
console.log(removeItem(mainCharacters, "Yoda"));

// 1. Usando la función anterior benefíciate de poder conocer el ** del array para crear una función llamada removeItem que, pasándole un array y un texto como parámetros (los mismos parámetros que en el anterior ejercicio), llame a la función anteriormente creada findArrayIndex y obtén el indice para posteriormente usar la función de javascript .splice() para eliminar el elemento del array.
// Es decir, tienes que crear una función que elimine elementos del array y retorne el nuevo array sin el elemento, apoyándote en findArrayIndex
// Finalmente retorna el array.
// De nuevo haz varios ejemplos para practicar y comprueba que funcionan correctamente.
