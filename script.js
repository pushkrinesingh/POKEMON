let container = document.querySelector(".container");
let loadmorebtn = document.querySelector(".loadmore");

let offset = 0;
let limit = 20;

let url = "https://pokeapi.co/api/v2/pokemon?limit=20&offset=0";

async function FetchUrl() {
  try {
    let response = await fetch(url);
    let data = await response.json();
    DisplayPokemon(data);
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}
FetchUrl();

async function DisplayPokemon(data) {
  try {
    for (let item of data.results) {
      let api = await fetch(item.url);
      let pokemondetails = await api.json();
      console.log(pokemondetails);

      let div = document.createElement("div");
      div.classList.add("card");

      let name = document.createElement("h1");
      name.classList.add("names");
      name.innerHTML = item.name;

      let image = document.createElement("img");
      image.src = pokemondetails.sprites.other.dream_world.front_default;

      div.append(image, name);
      container.append(div);
    }
  } catch (error) {
    console.log(error);
  }
}
