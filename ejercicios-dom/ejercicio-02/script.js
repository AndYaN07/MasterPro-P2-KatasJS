// 2.1 Insertar un div vacío dinámicamente
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

// 2.2 Insertar un div que tenga un p
const divConParrafo = document.createElement("div");
const parrafoDentro = document.createElement("p");
parrafoDentro.textContent = "Estoy dentro de un div";
divConParrafo.appendChild(parrafoDentro);
document.body.appendChild(divConParrafo);

// 2.3 Insertar un div que contenga 6 p usando un loop
const divConSeisParrafos = document.createElement("div");
for (let i = 1; i <= 6; i++) {
  const p = document.createElement("p");
  p.textContent = "Parrafo " + i;
  divConSeisParrafos.appendChild(p);
}
document.body.appendChild(divConSeisParrafos);

// 2.4 Insertar una p con texto "Soy dinámico!"
const parrafoDinamico = document.createElement("p");
parrafoDinamico.textContent = "Soy dinámico!";
document.body.appendChild(parrafoDinamico);

// 2.5 Insertar texto en h2 con clase .fn-insert-here
const h2InsertHere = document.querySelector("h2.fn-insert-here");
h2InsertHere.textContent = "Wubba Lubba dub dub";

// 2.6 Crear una lista ul > li con los textos del array
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const ul = document.createElement("ul");

for (const app of apps) {
  const li = document.createElement("li");
  li.textContent = app;
  ul.appendChild(li);
}

document.body.appendChild(ul);

// 2.7 Eliminar todos los nodos con clase .fn-remove-me
const nodosAEliminar = document.querySelectorAll(".fn-remove-me");
nodosAEliminar.forEach((nodo) => {
  nodo.remove();
});

// 2.8 Insertar una p con texto "Voy en medio!" entre los dos div (los dos primeros)
const todosLosDivs = document.querySelectorAll("div");
const primerDiv = todosLosDivs[0];
const segundoDiv = todosLosDivs[1];

const enMedio = document.createElement("p");
enMedio.textContent = "Voy en medio!";

if (primerDiv && segundoDiv) {
  document.body.insertBefore(enMedio, segundoDiv);
}

// 2.9 Insertar p con texto "Voy dentro!" dentro de todos los div.fn-insert-here
const divsInsertHere = document.querySelectorAll("div.fn-insert-here");
divsInsertHere.forEach((div) => {
  const p = document.createElement("p");
  p.textContent = "Voy dentro!";
  div.appendChild(p);
});
