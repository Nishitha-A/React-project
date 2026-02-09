import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CINEMAS, CITIES, OMDB_API_KEY, TIME_SLOTS } from '../utils/appData';
import CinemaCard from '../components/common/CinemaCard';
import { ArrowLeft, Calendar, Clock, MapPin, ChevronDown, Filter, SlidersHorizontal } from 'lucide-react';

export default function Booking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(0);
    const [selectedCity, setSelectedCity] = useState("Delhi"); // Default to Delhi or match user location
    const [selectedFormat, setSelectedFormat] = useState("All");
    const [selectedShow, setSelectedShow] = useState(null);

    // Movie Data Fetching
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${OMDB_API_KEY}`);
                const data = await res.json();
                if (data.Response === "True") {
                    setMovie({
                        id: data.imdbID,
                        title: data.Title,
                        posterUrl: data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/300x450",
                        description: data.Plot,
                        genre: data.Genre,
                        rating: data.imdbRating,
                        language: data.Language,
                        duration: data.Runtime
                    });
                } else {
                    console.error("Movie not found");
                }
                setLoading(false);
            } catch (error) {
                console.error("Error fetching movie:", error);
                setLoading(false);
            }
        };
        fetchMovie();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-cinemaDark flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-cinemaGold border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!movie) return <div className="min-h-screen bg-cinemaDark flex items-center justify-center text-white">Movie not found</div>;

    // Filter cinemas 
    const filteredCinemas = CINEMAS.filter(cinema => {
        const cityMatch = cinema.city === selectedCity;
        const formatMatch = selectedFormat === "All" || cinema.type.includes(selectedFormat) || (selectedFormat === "Standard" && !["IMAX", "4DX", "Gold Class"].includes(cinema.type));
        return cityMatch && formatMatch;
    });

    // Generate Dates
    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return {
            day: d.toLocaleDateString('en-US', { weekday: 'short' }),
            date: d.getDate(),
            month: d.toLocaleDateString('en-US', { month: 'short' })
        };
    });

    const handleCinemaSelect = (cinemaId, time) => {
        // Find cinema details
        const cinema = CINEMAS.find(c => c.id === cinemaId);

        // Simple pricing logic based on format
        let price = 250;
        if (cinema.type === "IMAX") price = 450;
        else if (cinema.type === "Gold Class") price = 850;
        else if (cinema.type === "4DX") price = 500;
        else if (cinema.type === "Premium") price = 350;

        setSelectedShow({
            cinema,
            time,
            price
        });
    };

    const handleProceed = () => {
        if (selectedShow) {
            navigate(`/booking/success/${id}/${selectedShow.cinema.id}/${selectedDate}/${selectedShow.time}`, {
                state: {
                    seats: ["General Admission"],
                    totalPrice: selectedShow.price
                }
            });
        }
    };

    return (
        <div className="min-h-screen bg-cinemaDark font-sans text-gray-100 selection:bg-cinemaGold selection:text-black pb-20">

            {/* Enhanced Movie Header */}
            <header className="relative w-full h-[50vh] overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-top blur-md opacity-40 scale-105"
                    style={{ backgroundImage: `url(${movie.posterUrl})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cinemaDark via-cinemaDark/90 to-black/60" />

                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 max-w-7xl mx-auto">
                    <button
                        onClick={() => navigate(-1)}
                        className="absolute top-6 left-6 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-cinemaGold hover:text-black transition-all"
                    >
                        <ArrowLeft size={24} />
                    </button>

                    <div className="flex flex-col md:flex-row gap-8 items-end animate-fade-in-up">
                        <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            className="w-40 md:w-56 rounded-xl shadow-2xl border-2 border-white/20 hidden md:block"
                        />
                        <div className="mb-4">
                            <h1 className="text-3xl md:text-6xl font-black text-white mb-2 drop-shadow-lg">{movie.title}</h1>
                            <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-gray-300">
                                <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10">{movie.language}</span>
                                <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10">{movie.genre}</span>
                                <span className="text-cinemaGold font-bold flex items-center gap-1">★ {movie.rating}</span>
                                <span>• {movie.duration}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Booking Controls */}
            <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
                <div className="bg-cinemaGray/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">

                    {/* Date Selector */}
                    <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide mb-6">
                        {dates.map((date, index) => (
                            <button
                                key={index}
                                onClick={() => setSelectedDate(index)}
                                className={`flex flex-col items-center min-w-[70px] p-3 rounded-xl transition-all border ${selectedDate === index
                                    ? 'bg-cinemaGold text-black border-cinemaGold shadow-[0_0_15px_rgba(255,230,0,0.3)] scale-105'
                                    : 'bg-black/40 text-gray-400 border-white/5 hover:bg-white/5 hover:border-white/20'
                                    }`}
                            >
                                <span className="text-xs font-medium uppercase tracking-wider">{date.day}</span>
                                <span className="text-xl font-bold">{date.date}</span>
                                <span className="text-[10px] opacity-80">{date.month}</span>
                            </button>
                        ))}
                    </div>

                    {/* Filters: City & Format */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                        <div className="flex items-center gap-4">
                            <div className="relative group">
                                <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-cinemaGold" />
                                <select
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                    className="pl-10 pr-8 py-2 bg-black/40 border border-white/10 rounded-lg text-white appearance-none focus:outline-none focus:border-cinemaGold hover:bg-white/5 transition-all text-sm font-medium cursor-pointer"
                                >
                                    {CITIES.map(city => <option key={city} value={city}>{city}</option>)}
                                </select>
                                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-hover:text-white transition-colors" />
                            </div>

                            <div className="h-6 w-px bg-white/10 hidden sm:block"></div>

                            <div className="flex items-center gap-2 bg-black/40 p-1 rounded-lg border border-white/10">
                                {["All", "IMAX", "4DX", "Gold Class"].map(format => (
                                    <button
                                        key={format}
                                        onClick={() => setSelectedFormat(format)}
                                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${selectedFormat === format
                                            ? 'bg-white/10 text-cinemaGold shadow-sm'
                                            : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        {format}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-gray-400">
                            <SlidersHorizontal size={14} />
                            <span>Filter by price</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cinema List */}
            <div className="max-w-5xl mx-auto px-4 mt-12 space-y-6">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Calendar size={20} className="text-cinemaGold" />
                    Available Cinemas in {selectedCity}
                </h3>

                {filteredCinemas.length > 0 ? (
                    filteredCinemas.map(cinema => (
                        <CinemaCard
                            key={cinema.id}
                            cinema={cinema}
                            showTimes={TIME_SLOTS}
                            onSelect={(time) => handleCinemaSelect(cinema.id, time)}
                        />
                    ))
                ) : (
                    <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/5 border-dashed">
                        <p className="text-gray-400">No cinemas found for these filters.</p>
                    </div>
                )}
            </div>

            {/* Sticky Summary Footer */}
            <div className={`fixed bottom-0 left-0 w-full bg-[#0A0A0A] border-t border-cinemaGold/20 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] px-6 py-4 transition-transform duration-500 z-50 ${selectedShow ? 'translate-y-0' : 'translate-y-full'}`}>
                <div className="mx-auto max-w-4xl flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">You Selected</p>
                        <h4 className="text-white font-bold text-sm md:text-base flex flex-col md:flex-row md:items-center md:gap-2">
                            <span>{movie.title}</span>
                            <span className="hidden md:inline text-gray-600">•</span>
                            <span className="text-cinemaGold">{selectedShow?.cinema.name}</span>
                        </h4>
                        <p className="text-gray-400 text-sm mt-1">
                            {dates[selectedDate].day}, {dates[selectedDate].date} {dates[selectedDate].month} at <span className="text-white font-bold">{selectedShow?.time}</span>
                        </p>
                    </div>

                    <button
                        onClick={handleProceed}
                        className="bg-cinemaGold text-black font-black uppercase tracking-wider px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(245,197,24,0.3)] hover:bg-white hover:scale-105 transition-all text-sm md:text-base"
                    >
                        Book Tickets
                    </button>
                </div>
            </div>
        </div>
    );
}
