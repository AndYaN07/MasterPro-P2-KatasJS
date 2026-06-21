const videogames = [
  { name: "Final Fantasy VII", genders: ["RPG"], score: 9.5 },
  { name: "Assasins Creed Valhalla", genders: ["Aventura", "RPG"], score: 4.5 },
  { name: "The Last of Us 2", genders: ["Acción", "Aventura"], score: 9.8 },
  { name: "Super Mario Bros", genders: ["Plataforma"], score: 8.5 },
  { name: "Genshin Impact", genders: ["RPG", "Aventura"], score: 7.5 },
  { name: "Legend of Zelda: Breath of the wild", genders: ["RPG"], score: 10 },
];

// 7.1 Filtrar por género RPG y sacar media de score
const rpgGames = videogames.filter((game) => game.genders.includes("RPG"));

const totalRpgScore = rpgGames.reduce((acc, game) => acc + game.score, 0);
const rpgAverage = totalRpgScore / rpgGames.length;

console.log("7.1 RPG games:", rpgGames);
console.log("7.1 Media RPG:", rpgAverage);
