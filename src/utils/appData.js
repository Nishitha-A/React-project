// Static data for the application (Cities, Cinemas, Time Slots)
// Moved here from constants.js to allow deletion of that file as requested.

export const CITIES = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Chandigarh"];

export const CINEMAS = [
    { id: 101, name: "PVR Icon", location: "Phoenix Palladium", city: "Mumbai", type: "IMAX" },
    { id: 102, name: "INOX Megaplex", location: "Inorbit Mall", city: "Mumbai", type: "Standard" },
    { id: 103, name: "Cinepolis", location: "DLF Avenue", city: "Delhi", type: "4DX" },
    { id: 104, name: "PVR Directors Cut", location: "Ambience Mall", city: "Delhi", type: "Gold Class" },
    { id: 105, name: "PVR Superplex", location: "Logix City Center", city: "Delhi", type: "IMAX" },
    { id: 106, name: "PVR Gold", location: "VR Bengaluru", city: "Bangalore", type: "Gold Class" },
    { id: 107, name: "INOX", location: "Mantri Square", city: "Bangalore", type: "Standard" },
    { id: 108, name: "AMB Cinemas", location: "Gachibowli", city: "Hyderabad", type: "Standard" },
    { id: 109, name: "Prasads Multiplex", location: "Necklace Road", city: "Hyderabad", type: "IMAX" },
    { id: 110, name: "Sathyam Cinemas", location: "Royapettah", city: "Chennai", type: "Standard" },
    { id: 111, name: "PVR Phoenix", location: "Viman Nagar", city: "Pune", type: "4DX" },
    { id: 112, name: "Elante Mall PVR", location: "Ind Phase 1", city: "Chandigarh", type: "Standard" }
];

export const TIME_SLOTS = ["09:30 AM", "12:45 PM", "04:15 PM", "08:00 PM", "11:15 PM"];

export const OMDB_API_KEY = import.meta.env.VITE_OMDB_API_KEY || "ae8c4046";

export const MOVIE_IDS = [
    "tt15239678", // Dune: Part Two
    "tt15398776", // Oppenheimer
    "tt13818368", // Fighter (2024)
    "tt15433956", // Hanu Man (2024)
    "tt13768388", // Merry Christmas
    "tt9362722",  // Spider-Man: Across the Spider-Verse
    "tt13927994", // Salaar: Part 1 - Ceasefire
    "tt23849204", // 12th Fail
    "tt12735488", // Kalki 2898 AD
    "tt16539454", // Pushpa 2: The Rule
    "tt11976134", // Singham Again
    "tt18072316"  // Bade Miyan Chote Miyan
];
