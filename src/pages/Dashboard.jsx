import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { CITIES, MOVIE_IDS, OMDB_API_KEY } from '../utils/appData';
import BottomNav from '../components/common/BottomNav';
import MovieCard from '../components/common/MovieCard';
import { useNavigate } from 'react-router-dom';
import { Ticket } from 'lucide-react';

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Mousewheel, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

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
                <div className="w-16 h-16 border-4 border-cinemaGold border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-cinemaDark font-sans text-gray-100 selection:bg-cinemaGold selection:text-black pb-24">

            {/* Top Navbar (Logo & User) */}
            <nav className={`fixed top-0 z-[100] w-full px-6 py-4 transition-all duration-500 ${isScrolled ? 'bg-cinemaDark/95 shadow-xl backdrop-blur-md' : 'bg-transparent bg-gradient-to-b from-black/80 to-transparent'}`}>
                <div className="flex items-center justify-between mx-auto max-w-7xl">
                    <img src="/logo2.png" alt="Logo" className="w-12 h-12 border-4 border-cinemaGold rounded-full" />
                    <h1 className="text-3xl font-black tracking-tighter text-white drop-shadow-lg">
                        BHARATH<span className="text-cinemaGold">SCREEN</span>
                    </h1>
                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                <span className="hidden text-sm font-bold text-gray-300 md:block drop-shadow-md">Hi, {user?.username || user?.name || user?.email?.split('@')[0]}</span>
                                <button
                                    onClick={logout}
                                    className="rounded-full bg-white/10 border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-wide text-white transition-all hover:bg-cinemaGold hover:text-black hover:border-cinemaGold backdrop-blur-sm"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="rounded-full bg-cinemaGold border border-cinemaGold px-6 py-2 text-xs font-bold uppercase tracking-wide text-black transition-all hover:bg-white hover:border-white shadow-[0_0_15px_rgba(245,197,24,0.4)]"
                            >
                                Login
                            </button>
                        )}
                    </div>
                </div>
            </nav>

            {/* Vertical Hero Gallery (Film Strip Effect) */}
            {movies.length > 0 && (
                <div className="pt-24 pb-8 px-4 md:px-8">
                    <div className="relative h-[65vh] md:h-[70vh] w-full max-w-[1400px] mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10 ring-1 ring-white/5">
                        <Swiper
                            direction={'vertical'}
                            modules={[Autoplay, Mousewheel, Pagination]}
                            className="mySwiper h-full w-full"
                            mousewheel={true}
                            loop={true}
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                            }}
                            pagination={{
                                clickable: true,
                                renderBullet: function (index, className) {
                                    return '<span class="' + className + ' bg-white opacity-50 hover:opacity-100 hover:bg-cinemaGold transition-all"></span>';
                                },
                            }}
                        >
                            {movies.slice(0, 5).map((movie) => (
                                <SwiperSlide key={movie.id} className="relative h-full w-full">
                                    {/* Background Poster */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] ease-out hover:scale-105"
                                        style={{ backgroundImage: `url(${movie.posterUrl})` }}
                                    />
                                    {/* Overlays */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/20 to-transparent" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

                                    {/* Content */}
                                    <div className="relative z-10 flex h-full flex-col justify-end px-8 md:px-16 pb-12 md:pb-16">
                                        <div className="animate-fade-in-up max-w-4xl">
                                            <span className="inline-block bg-cinemaGold text-black text-[10px] font-black uppercase tracking-widest px-3 py-1 mb-4 rounded shadow-[0_0_15px_#FFE600]">
                                                Now Showing
                                            </span>
                                            <h2 className="text-4xl md:text-7xl font-black text-white leading-none mb-4 drop-shadow-2xl">
                                                {movie.title}
                                            </h2>
                                            <p className="text-base md:text-xl text-gray-200 font-medium max-w-xl mb-6 line-clamp-2 drop-shadow-md">
                                                {movie.description}
                                            </p>

                                            <button
                                                onClick={() => navigate(`/booking/${movie.id}`)}
                                                className="bg-cinemaGold hover:bg-white text-black px-8 py-3 rounded-xl font-black text-base uppercase tracking-wider flex items-center gap-2 transition-all hover:scale-105 shadow-[0_0_30px_rgba(255,230,0,0.4)] animate-pulse-gold group w-fit"
                                            >
                                                <Ticket size={20} fill="black" className="group-hover:rotate-12 transition-transform" />
                                                Book Tickets
                                            </button>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Scroll Indicator */}
                        <div className="absolute bottom-8 right-8 z-20 animate-bounce text-white/50 hidden md:flex flex-col items-center gap-2">
                            <span className="text-[10px] uppercase tracking-widest rotate-90 origin-right translate-x-4">Scroll</span>
                            <div className="w-px h-12 bg-white/30"></div>
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Navigation with Integrated Search */}
            <BottomNav
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCity={selectedCity} // Keeping city state for UI, though filtering is mocked
                setSelectedCity={setSelectedCity}
            />

            {/* Main Content Padding for Bottom Nav */}
            <div className="max-w-7xl mx-auto px-6 py-12 pb-32">
                {/* Section Title */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-1 h-8 bg-cinemaGold rounded-full shadow-[0_0_15px_#FFE600]" />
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
