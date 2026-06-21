// Ejercicio 1.1
const game = {
  title: "The Last of Us 2",
  gender: ["action", "zombie", "survival"],
  year: 2020,
};

const { title, gender, year } = game;
console.log("1.1:", title, gender, year);

// Ejercicio 1.2
const fruits = ["Banana", "Strawberry", "Orange"];
const [fruit1, fruit2, fruit3] = fruits;
console.log("1.2:", fruit1, fruit2, fruit3);

// Ejercicio 1.3
const animalFunction = () => {
  return { name: "Bengal Tiger", race: "Tiger" };
};
// Le pongo nombres claros para no liarme
const { name: animalName, race: animalRace } = animalFunction();
console.log("1.3:", animalName, animalRace);

// Ejercicio 1.4
const car = { name: "Mazda 6", itv: [2015, 2011, 2020] };
const { name: carName, itv } = car;
const [year1, year2, year3] = itv;
console.log("1.4:", carName, itv, year1, year2, year3);
