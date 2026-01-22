let container = document.querySelector(".container");
let loadmorebtn = document.querySelector(".loadmore");

let offset = 0;
let limit = 20;

async function FetchUrl() {
  try {
    let response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
    );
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

      let card = document.createElement("div");
      card.classList.add("card");

      let name = document.createElement("h1");
      name.classList.add("names");
      name.innerHTML = item.name;

      let image = document.createElement("img");
      image.src = pokemondetails.sprites.other.dream_world.front_default;

      let frontcard = document.createElement("div");
      frontcard.classList.add("frontcard");
      frontcard.append(image, name);

      let backcard = document.createElement("div");
      backcard.classList.add("backcard");

      backcard.innerHTML = `<p>Height: ${pokemondetails.height}<p/>
      <p>Weight : ${pokemondetails.weight}KG</p>
      <p>Abilities : ${pokemondetails.abilities[0].ability.name}</p>
      <p> Moves : ${pokemondetails.moves[0].move.name}</p>
      <p> Types : ${pokemondetails.types[0].type.name}</p>`;

      let bothcard = document.createElement("div");
      bothcard.classList.add("bothcard");

      bothcard.append(frontcard, backcard);
      card.append(bothcard);
      container.append(card);
    }
  } catch (error) {
    console.log(error);
  }
}
loadmorebtn.addEventListener("click", () => {
  offset += 20;
  FetchUrl();
});
