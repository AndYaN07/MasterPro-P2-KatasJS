// Ejercicio 17
// For...in: Usa un for...in para imprimir por consola los datos del alienígena.
// Debería tener este formato cada uno de los console.log: "La propiedad ___ tiene cómo valor: ___ "
// Puedes usar este objeto:

const alien = {
  name: "Xenomorph",
  species: "Xenomorph XX121",
  origin: "Unknown",
  weight: 180,
};

for (let prop in alien) {
  console.log("La propiedad " + prop + " tiene cómo valor: " + alien[prop]);
}
