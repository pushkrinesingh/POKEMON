let container = document.querySelector(".container");
let loadmorebtn = document.querySelector(".loadmore");
let input = document.querySelector("input");
let typeFilter = document.querySelector("select");

let offset = 0;
let limit = 20;

let pokemonarr = [];

async function FetchUrl() {
  try {
    let response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
    );
    let data = await response.json();
    console.log(data);
    FetchDetails(data.results);
  } catch (error) {
    console.log(error);
  }
}
FetchUrl();

async function FetchDetails(result) {
  let promises = result.map((item) =>
    fetch(item.url).then((response) => response.json()),
  );

  let promisedetails = await Promise.allSettled(promises);
  console.log(promisedetails);

  let fragment = document.createDocumentFragment();

  promisedetails.forEach((info) => {
    if (info.status === "fulfilled") {
      pokemonarr.push(info.value);
      let card = CreateCard(info.value);
      fragment.append(card);
    } else {
      console.log("error");
    }
  });

  container.append(fragment);
  applyFilters();
}
function CreateCard(details) {
  let card = document.createElement("div");
  card.classList.add("card");

  let frontcard = document.createElement("div");
  frontcard.classList.add("frontcard");

  let backcard = document.createElement("div");
  backcard.classList.add("backcard");

  let bothcard = document.createElement("div");
  bothcard.classList.add("bothcard");

  let name = document.createElement("h1");
  name.innerHTML = details.name;

  let image = document.createElement("img");
  image.src = details.sprites.other.dream_world.front_default;

  backcard.innerHTML = `
  <p>Height : ${details.height}</p>
  <p>Weight : ${details.weight}KG</p>
  <p>Abilities : ${details.abilities[0].ability.name}</p>
  <p> Moves : ${details.moves[0].move.name}</p>
  <p> Types : ${details.types[0].type.name}</p>
  `;

  frontcard.append(image, name);
  bothcard.append(frontcard, backcard);
  card.append(bothcard);
  return card;
}

loadmorebtn.addEventListener("click", () => {
  offset += limit;
  FetchUrl();
});

function applyFilters() {
  let searchValue = input.value.toLowerCase();
  let selectedType = typeFilter.value;

  container.innerHTML = "";
  let filtered = pokemonarr.filter((pokemon) => {
    let matchName = pokemon.name.includes(searchValue);

    let matchType =
      selectedType === "all" ||
      pokemon.types.some((t) => t.type.name === selectedType);

    return matchName && matchType;
  });
  if (filtered.length > 0) {
    filtered.forEach((pokemon) => {
      let card = CreateCard(pokemon);
      container.append(card);
    });
  } else {
    container.innerHTML = `<h1 class="error"> Error : No Pokemon Found </h1>`;
  }
}
input.addEventListener("keyup", applyFilters);
typeFilter.addEventListener("change", applyFilters);
