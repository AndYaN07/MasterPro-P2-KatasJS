const GOT_API_URL = "https://thronesapi.com/api/v2/Characters";

const select = document.querySelector("#character-list");
const image = document.querySelector(".character-image");

async function loadCharacters() {
  try {
    const response = await fetch(GOT_API_URL);
    const characters = await response.json();

    // Cargo opciones en el select
    characters.forEach((character, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = character.fullName;
      select.appendChild(option);
    });

    // Pongo la primera imagen por defecto
    if (characters.length > 0) {
      image.src = characters[0].imageUrl;
      image.alt = characters[0].fullName;
    }

    // Al cambiar el select, actualizo imagen
    select.addEventListener("change", (event) => {
      const selectedCharacter = characters[event.target.value];
      image.src = selectedCharacter.imageUrl;
      image.alt = selectedCharacter.fullName;
    });
  } catch (error) {
    console.log("Error cargando personajes:", error);
  }
}

loadCharacters();
