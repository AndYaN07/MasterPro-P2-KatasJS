const randomImage = document.querySelector(".random-image");

function getRandomPokemonId(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function loadRandomPokemon() {
  try {
    const randomId = getRandomPokemonId(1, 151);
    const url = `https://pokeapi.co/api/v2/pokemon/${randomId}`;

    const response = await fetch(url);
    const pokemon = await response.json();

    // Intento usar artwork oficial, si no existe uso sprite normal
    const bestImage =
      pokemon.sprites.other["official-artwork"].front_default ||
      pokemon.sprites.front_default;

    randomImage.src = bestImage;
    randomImage.alt = pokemon.name;
  } catch (error) {
    console.log("Error cargando pokemon:", error);
  }
}

loadRandomPokemon();
