// Ejercicio 23
// Usa un bucle para crear 3 arrays de películas filtrados por categorías.
// Pelicula pequeña -> menos de 100 minutos, película mediana -> más de 100 minutos y menos de 200 y pelicula grande -> más de 200 minutos.
// Imprime cada array por consola.

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

let small = [];
let medium = [];
let large = [];

for (let movie of movies) {
  if (movie.durationInMinutes < 100) {
    small.push(movie.name);
  } else if (movie.durationInMinutes < 200) {
    medium.push(movie.name);
  } else {
    large.push(movie.name);
  }
}

console.log(
  "Las peliculas con poca duración (PEQUEÑAS) son: " +
    small.join(", ") +
    "\\nLas peliculas con duación media (MEDIANAS) son: " +
    medium.join(", ") +
    "\\nLas peliculas largas (GRANDES) son: " +
    large.join(", "),
);
