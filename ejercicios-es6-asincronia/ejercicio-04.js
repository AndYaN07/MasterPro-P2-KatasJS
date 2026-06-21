const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

// Ejercicio 4.1
const olderThan18 = ages.filter((age) => age > 18);
console.log("4.1:", olderThan18);

// Ejercicio 4.2
const evenAges = ages.filter((age) => age % 2 === 0);
console.log("4.2:", evenAges);

const streamers = [
  { name: "Rubius", age: 32, gameMorePlayed: "Minecraft" },
  { name: "Ibai", age: 25, gameMorePlayed: "League of Legends" },
  { name: "Reven", age: 43, gameMorePlayed: "League of Legends" },
  { name: "AuronPlay", age: 33, gameMorePlayed: "Among Us" },
];

// Ejercicio 4.3
const lolStreamers = streamers.filter(
  (streamer) => streamer.gameMorePlayed === "League of Legends"
);
console.log("4.3:", lolStreamers);

// Ejercicio 4.4
const streamersWithU = streamers.filter((streamer) =>
  streamer.name.toLowerCase().includes("u")
);
console.log("4.4:", streamersWithU);

// Ejercicio 4.5
const legendsStreamers = streamers
  .filter((streamer) => streamer.gameMorePlayed.includes("Legends"))
  .map((streamer) => {
    if (streamer.age > 35) {
      return {
        ...streamer,
        gameMorePlayed: streamer.gameMorePlayed.toUpperCase(),
      };
    }
    return streamer;
  });

console.log("4.5:", legendsStreamers);
