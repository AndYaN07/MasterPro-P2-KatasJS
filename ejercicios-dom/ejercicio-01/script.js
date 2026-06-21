// Ejercicio 1.1: mostrar por consola el botón con clase .showme
const boton = document.querySelector(".showme");
console.log("1.1", boton);

// Ejercicio 1.2: mostrar por consola el h1 con id #pillado
const titulo = document.querySelector("#pillado");
console.log("1.2", titulo);

// Ejercicio 1.3: mostrar por consola todos los <p>
const parrafos = document.querySelectorAll("p");
console.log("1.3", parrafos);

// Ejercicio 1.4: mostrar por consola todos los elementos con clase .pokemon
const pokemons = document.querySelectorAll(".pokemon");
console.log("1.4", pokemons);

// Ejercicio 1.5: mostrar por consola todos los elementos con data-function="testMe"
const personajes = document.querySelectorAll('[data-function="testMe"]');
console.log("1.5", personajes);

// Ejercicio 1.6: mostrar por consola el 3er personaje con data-function="testMe"
const tercerPersonaje = document.querySelectorAll(
  '[data-function="testMe"]',
)[2];
console.log("1.6", tercerPersonaje);
