// Ejercicio 15
// Includes: Haz un bucle y muestra por consola todos aquellos valores del array que incluyan la palabra "Camiseta".
// Usa la función ._includes_ de javascript.

const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

function includeVerify(list) {
  let camiseta = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].includes("Camiseta")) {
      camiseta.push(list[i]);
    }
  }
  return camiseta;
}
console.log(includeVerify(products));
