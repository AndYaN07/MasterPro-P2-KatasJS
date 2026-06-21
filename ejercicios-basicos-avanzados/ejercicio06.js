// Ejercicio 6
// 1.1 Crea un buclefor que vaya desde0 a9 y muestra el valor de i por consola.

for (let i = 0; i < 10; i++) {
  console.log(i);
}

// 1.2 Crea un buclefor que vaya desde0 a9 y muestra el valor de i por consola solo cuando el resto del numero dividido entre2 sea0.

console.log("--------"); // para mejorar visualizacion que me estaba volviendo loco.
for (let i = 0; i < 10; i++) {
  const a = i % 2;
  if (a == 0) {
    console.log(+i);
  }
}

// 1.3 Crea un bucle para conseguir dormir contando ovejas.Este bucle tiene que dar10 vueltas, es decir,10 console.log.
// Muestra por consola un mensaje diciendo'Intentando dormir 🐑' en cada vuelta del bucle y cambia el mensaje en la décima vuelta a'¡Dormido!'.

const ovejas = 10;
for (let i = 1; i <= ovejas; i++) {
  if (i < ovejas) {
    console.log("Intentando dormir 🐑");
  } else {
    console.log("¡Dormido!");
  }
}
