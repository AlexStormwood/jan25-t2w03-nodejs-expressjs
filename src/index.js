const { getPokemonName } = require("./getPokemonName");

console.log("Hello, world!");


// Import a function and run it

async function app(){
	let pokemonName = await getPokemonName();
	console.log(getPokemonName);
	console.log(await getPokemonName());
	console.log(pokemonName);
}

app();

