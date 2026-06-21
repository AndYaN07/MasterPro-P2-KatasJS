const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

const input = document.querySelector('[data-function="toFilterStreamers"]');

// Filtra streamers según lo que se escribe en el input
input.addEventListener("input", (event) => {
  const text = event.target.value.toLowerCase();

  const filteredStreamers = streamers.filter((streamer) =>
    streamer.name.toLowerCase().includes(text)
  );

  console.log("5:", filteredStreamers);
});
