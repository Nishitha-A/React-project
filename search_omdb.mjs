import { OMDB_API_KEY } from './src/utils/appData.js';

const queries = [
    "Salaar",
    "Pushpa 2",
    "Singham Again",
    "Bade Miyan Chote Miyan",
    "Dune: Part Two",
    "Fighter",
    "Hanu Man"
];

async function search() {
    console.log("Searching OMDB...");
    for (const q of queries) {
        try {
            const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(q)}&apikey=${OMDB_API_KEY}`);
            const data = await res.json();
            if (data.Response === "True") {
                console.log(`\nResults for "${q}":`);
                data.Search.forEach(m => {
                    console.log(`- ${m.Title} (${m.Year}) [${m.Type}] -> ${m.imdbID}`);
                });
            } else {
                console.log(`\nNo results for "${q}": ${data.Error}`);
            }
        } catch (e) {
            console.error(`Error searching ${q}:`, e.message);
        }
    }
}

search();
