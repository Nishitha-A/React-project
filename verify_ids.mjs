import { MOVIE_IDS, OMDB_API_KEY } from './src/utils/appData.js';

async function verify() {
    console.log("Verifying IDs...");
    for (const id of MOVIE_IDS) {
        try {
            const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${OMDB_API_KEY}`);
            const data = await res.json();
            console.log(`${id}: ${data.Title} (${data.Year}) - Type: ${data.Type} - Poster: ${data.Poster}`);
        } catch (e) {
            console.error(`Error fetching ${id}:`, e.message);
        }
    }
}

verify();
