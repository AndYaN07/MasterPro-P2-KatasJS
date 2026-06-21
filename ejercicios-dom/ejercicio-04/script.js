// 1.1 Evento click en botón #btnToClick
const btn = document.querySelector("#btnToClick");
btn.addEventListener("click", (event) => {
  console.log("Click del botón:", event);
});

// 1.2 Evento focus en input .focus
const inputFocus = document.querySelector(".focus");
inputFocus.addEventListener("focus", (event) => {
  console.log("Valor en focus:", event.target.value);
});

// 1.3 Evento input en input .value
const inputValue = document.querySelector(".value");
inputValue.addEventListener("input", (event) => {
  console.log("Valor mientras escribo:", event.target.value);
});
