// const { getPokemonName } = require("./getPokemonName");

// Method 1 for importing and using stuff from packages and files 
// const pokemon = require("pokemon");
// pokemon.random()

// Method 2 for importing and using stuff from packages and files
// This is object destructuring! 
// const {random} = require("pokemon");
// Alias is preferred when importing generic-sounding things!
const {random: pokemonRandom} = require("pokemon");
console.log(pokemonRandom());

console.log("Hello, world!");

// console.log(pokemon.random());

// Import a function and run it

// async function app(){
// 	let pokemonName = await getPokemonName();
// 	console.log(getPokemonName);
// 	console.log(await getPokemonName());
// 	console.log(pokemonName);
// }

// app();


