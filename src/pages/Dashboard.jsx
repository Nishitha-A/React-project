import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { CITIES, MOVIE_IDS, OMDB_API_KEY } from '../utils/appData';
import BottomNav from '../components/common/BottomNav';
import MovieCard from '../components/common/MovieCard';
import { useNavigate } from 'react-router-dom';
import { Ticket } from 'lucide-react';



export default function Dashboard() {
    const { user, logout } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCity, setSelectedCity] = useState("Mumbai");
    const [isScrolled, setIsScrolled] = useState(false);

    // Data State
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch Movies from OMDB API
    useEffect(() => {
        const fetchMovies = async () => {
            try {
                // Fetch all movies in parallel
                const moviePromises = MOVIE_IDS.map(id =>
                    fetch(`https://www.omdbapi.com/?i=${id}&apikey=${OMDB_API_KEY}`)
                        .then(res => res.json())
                );

                const results = await Promise.all(moviePromises);

                // Map OMDB response to our app structure
                const mappedMovies = results
                    .filter(m => m.Response === "True")
                    .map(m => ({
                        id: m.imdbID,
                        title: m.Title,
                        genre: m.Genre.split(',')[0], // Take primary genre
                        rating: m.imdbRating,
                        year: m.Year,
                        language: m.Language.split(',')[0], // Take primary language
                        posterUrl: m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/300x450",
                        description: m.Plot,
                        availableCities: ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad", "Chennai"],
                        category: "Now Showing"
                    }));

                setMovies(mappedMovies);
            } catch (error) {
                console.error("API Error:", error);
                setMovies([]);
            } finally {
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    // Scroll listener for sticky styles
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Filter Logic
    const filteredMovies = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCity = selectedCity ? movie.availableCities.includes(selectedCity) : true;
        return matchesSearch && matchesCity;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-cinemaDark flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-cinemaRed border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cinemaDark font-sans text-gray-100 selection:bg-cinemaRed selection:text-black pb-24">

            {/* Top Navbar (Logo & User) */}
            <nav className={`fixed top-0 z-[100] w-full px-6 py-4 transition-all duration-500 ${isScrolled ? 'bg-cinemaDark/95 shadow-xl backdrop-blur-md' : 'bg-transparent bg-gradient-to-b from-black/80 to-transparent'}`}>
                <div className="flex items-center justify-between mx-auto max-w-7xl">
                    <img src="/logo2.png" alt="Logo" className="w-12 h-12 border-4 border-cinemaRed rounded-full" />
                    <h1 className="text-3xl font-black tracking-tighter text-white drop-shadow-lg">
                        SOUTH    INIDAN<span className="text-cinemaRed">     MOVIES</span>
                    </h1>
                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                <span className="hidden text-sm font-bold text-gray-300 md:block drop-shadow-md">Hi, {user?.username || user?.name || user?.email?.split('@')[0]}</span>
                                <button
                                    onClick={logout}
                                    className="rounded-full bg-white/10 border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white transition-all hover:bg-cinemaRed hover:text-black hover:border-cinemaRed backdrop-blur-sm"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="rounded-full bg-cinemaRed border border-cinemaRed px-6 py-2 text-xs font-bold uppercase tracking-wide text-black transition-all hover:bg-white hover:border-white shadow-[0_0_15px_rgba(229,9,20,0.4)]"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </nav>



            {/* Bottom Navigation with Integrated Search */}
            <BottomNav
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCity={selectedCity} // Keeping city state for UI, though filtering is mocked
                setSelectedCity={setSelectedCity}
            />

            {/* Main Content Padding for Bottom Nav */}
            <div className="max-w-7xl mx-auto px-6 pt-24 pb-32">
                {/* Section Title */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-1 h-8 bg-cinemaRed rounded-full shadow-[0_0_15px_#E50914]" />
                    <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">
                        Trending Movies
                    </h3>
                </div>

                {/* Movie Grid */}
                {filteredMovies.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredMovies.map((movie) => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-xl">No movies found matching your search.</p>
                    </div>
                )}
            </div>

        </div>
    );
}
