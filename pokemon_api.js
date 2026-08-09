const Pokemon_API_URL = "https://pokeapi.co/api/v2";
let randomPokemonurl = [];
let $button;
let $pokemonArea;

$(function () {
   
    $button = $("button");
    $pokemonArea = $("#pokemon-area");
    $.getJSON(`${Pokemon_API_URL}/pokemon?limit=1000`, function (data) {
        randomPokemonurl = data.results;
        console.log(data);
    });

    

    $button.on("click", async function () {
        if (randomPokemonurl.length === 0) {
            $pokemonArea.html("<p>Loading Pokemon data, please wait...</p>");
            return;
        }

        $pokemonArea.html("<p>Loading Pokemon data...</p>");

        try {
            let requests = [];

            for (let i = 0; i < 1; i++) {
                let randomIndex = Math.floor(Math.random() * randomPokemonurl.length);
                let randomPokemon = randomPokemonurl[randomIndex];
                requests.push(axios.get(randomPokemon.url));
            }

            const responses = await Promise.all(requests);
            const pokemonCards = responses.map(response => makePokemonCard(response.data));
            $pokemonArea.empty().append(pokemonCards);
        } catch (error) {
            console.error("Error fetching Pokemon data:", error);
            $pokemonArea.html("<p>Error loading Pokemon data. Please try again.</p>");
        }
    });
    function makePokemonCard(pokemonData) {
        let pokemonCard = `
            <div class="pokemon-card">
                <h2>${pokemonData.name}</h2>
                <img src="${pokemonData.sprites.front_default}" alt="${pokemonData.name}">
                <p>Height: ${pokemonData.height}</p>
                <p>Weight: ${pokemonData.weight}</p>
                <p>Types: ${pokemonData.types.map(typeInfo => typeInfo.type.name).join(", ")}</p>
                <p>Abilities: ${pokemonData.abilities.map(abilityInfo => abilityInfo.ability.name).join(", ")}</p>
                <p>Base Experience: ${pokemonData.base_experience}</p>
                <p>Stats:</p>
                <ul>
                    ${pokemonData.stats.map(statInfo => `<li>${statInfo.stat.name}: ${statInfo.base_stat}</li>`).join("")}
                </ul>
            </div>
        `;
        return pokemonCard;
    }
});