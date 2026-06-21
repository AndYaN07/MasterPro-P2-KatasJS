// Ejercicio 3.1
const users = [
  { id: 1, name: "Abel" },
  { id: 2, name: "Julia" },
  { id: 3, name: "Pedro" },
  { id: 4, name: "Amanda" },
];

const userNames = users.map((user) => user.name);
console.log("3.1:", userNames);

// Ejercicio 3.2
const userNamesWithAnacleto = users.map((user) => {
  if (user.name.startsWith("A")) {
    return "Anacleto";
  }
  return user.name;
});
console.log("3.2:", userNamesWithAnacleto);

// Ejercicio 3.3
const cities = [
  { isVisited: true, name: "Tokyo" },
  { isVisited: false, name: "Madagascar" },
  { isVisited: true, name: "Amsterdam" },
  { isVisited: false, name: "Seul" },
];

const citiesVisited = cities.map((city) => {
  if (city.isVisited) {
    return city.name + " (Visitado)";
  }
  return city.name;
});
console.log("3.3:", citiesVisited);
