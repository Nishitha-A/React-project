import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CITIES, CINEMAS, TIME_SLOTS, OMDB_API_KEY } from '../utils/appData';
import { ArrowLeft, Calendar, Clock, MapPin, MonitorSmartphone, BadgeCheck, Info } from 'lucide-react';

export default function ShowTiming() {
    const { movieId, cinemaId } = useParams();
    const navigate = useNavigate();

    // State
    const [selectedDate, setSelectedDate] = useState(0); // Index of selected date
    const [selectedTime, setSelectedTime] = useState(null); // { time: "10:00 AM", format: "IMAX" }
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    // Data Retrieval
    // const movie = MOVIES.find(m => m.id === parseInt(movieId)); // Removed
    const cinema = CINEMAS.find(c => c.id === parseInt(cinemaId));

    useEffect(() => {
        const fetchMovie = async () => {
            if (!movieId) return;
            try {
                const res = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${OMDB_API_KEY}`);
                const data = await res.json();
                if (data.Response === "True") {
                    setMovie({
                        id: data.imdbID,
                        title: data.Title,
                        posterUrl: data.Poster,
                        genre: data.Genre,
                        language: data.Language,
                        rating: data.imdbRating,
                        duration: data.Runtime
                    });
                }
            } catch (e) { console.error(e); }
            setLoading(false);
        };
        fetchMovie();
    }, [movieId]);

    if (loading) return <div className="min-h-screen bg-cinemaDark flex items-center justify-center text-white">Loading...</div>;
    if (!movie || !cinema) return <div className="min-h-screen bg-cinemaDark flex items-center justify-center text-white">Data Not Found</div>;

    // Date Generation Helper
    const dates = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() + i);
        return {
            day: d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
            date: d.getDate(),
            fullDate: d.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })
        };
    });

    // Mock Time Slots Grouped by Format
    const schedule = [
        {
            format: "IMAX 2D",
            price: "₹450",
            times: ["10:30 AM", "01:15 PM", "04:30 PM", "08:15 PM"]
        },
        {
            format: "DOLBY ATMOS",
            price: "₹380",
            times: ["09:00 AM", "12:00 PM", "03:15 PM", "07:00 PM", "10:45 PM"]
        },
        {
            format: "GOLD CLASS",
            price: "₹850",
            times: ["05:00 PM", "09:30 PM"]
        }
    ];

    const handleTimeSelect = (time, format) => {
        if (selectedTime?.time === time && selectedTime?.format === format) {
            setSelectedTime(null); // Deselect
        } else {
            setSelectedTime({ time, format });
        }
    };

    const handleProceed = () => {
        if (selectedTime) {
            // Navigate to Seat Selection
            navigate(`/booking/${movieId}/${cinemaId}/${selectedDate}/${selectedTime.time}`);
        }
    };

    return (
        <div className="min-h-screen bg-cinemaDark font-sans text-gray-100 selection:bg-cinemaGold selection:text-black pb-32">

            {/* Header: Movie & Cinema Info */}
            <header className="relative bg-[#1A1A1A] border-b border-white/5 pb-8 pt-6 px-6">
                <div className="mx-auto max-w-4xl">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-gray-400 hover:text-cinemaGold transition-colors mb-6 text-sm font-bold uppercase tracking-wider"
                    >
                        <ArrowLeft size={16} /> Back
                    </button>

                    <div className="flex items-start gap-6">
                        <div className="shrink-0">
                            <h1 className="text-3xl font-black text-white mb-2">{movie.title}</h1>
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <span className="border border-white/20 px-2 py-0.5 rounded uppercase text-xs">{movie.language}</span>
                                <span>{movie.genre}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3 bg-black/40 p-4 rounded-lg border border-white/5">
                        <div className="p-2 bg-cinemaGold/10 rounded-full text-cinemaGold">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">{cinema.name}</h3>
                            <p className="text-sm text-gray-400">{cinema.location} • {cinema.type}</p>
                        </div>
                        {cinema.type === "IMAX" && <BadgeCheck className="text-cinemaGold ml-auto" />}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-4xl px-6 py-8">

                {/* Date Slider */}
                <div className="mb-10">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Select Date</h3>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {dates.map((d, index) => {
                            const isActive = selectedDate === index;
                            return (
                                <button
                                    key={index}
                                    onClick={() => setSelectedDate(index)}
                                    className={`flex flex-col items-center justify-center min-w-[72px] h-[90px] rounded-xl border-2 transition-all duration-300 ${isActive
                                        ? 'bg-cinemaGold border-cinemaGold text-black shadow-[0_0_20px_rgba(245,197,24,0.4)] scale-105'
                                        : 'bg-transparent border-cinemaGold/30 text-white hover:border-cinemaGold hover:bg-cinemaGold/10'
                                        }`}
                                >
                                    <span className={`text-xs font-bold uppercase tracking-wider mb-1 ${isActive ? 'text-black/70' : 'text-cinemaGold'}`}>
                                        {d.day}
                                    </span>
                                    <span className="text-2xl font-black">{d.date}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Time Slots Grid */}
                <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Select Showtime</h3>

                    <div className="space-y-8">
                        {schedule.map((slot, idx) => (
                            <div key={idx} className="bg-[#121212] border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors">
                                <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
                                    <div className="flex items-center gap-3">
                                        <BadgeCheck size={18} className="text-cinemaGold" />
                                        <span className="font-bold text-white tracking-wide">{slot.format}</span>
                                    </div>
                                    <span className="text-sm text-gray-400">Price: <span className="text-white font-bold">{slot.price}</span></span>
                                </div>

                                <div className="flex flex-wrap gap-4">
                                    {slot.times.map((time, tIdx) => {
                                        const isSelected = selectedTime?.time === time && selectedTime?.format === slot.format;
                                        return (
                                            <button
                                                key={tIdx}
                                                onClick={() => handleTimeSelect(time, slot.format)}
                                                className={`px-6 py-2 rounded-lg border text-sm font-bold transition-all duration-300 ${isSelected
                                                    ? 'bg-cinemaGold text-black border-cinemaGold shadow-[0_0_15px_rgba(245,197,24,0.5)] scale-105'
                                                    : 'bg-transparent text-green-400 border-green-500/30 hover:border-cinemaGold hover:text-cinemaGold hover:shadow-[0_0_10px_rgba(245,197,24,0.2)]'
                                                    }`}
                                            >
                                                {time}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </main>

            {/* Sticky Summary Footer */}
            <div className={`fixed bottom-0 left-0 w-full bg-[#0A0A0A] border-t border-cinemaGold/20 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] px-6 py-4 transition-transform duration-500 z-50 ${selectedTime ? 'translate-y-0' : 'translate-y-full'}`}>
                <div className="mx-auto max-w-4xl flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">You Selected</p>
                        <h4 className="text-white font-bold text-sm md:text-base flex flex-col md:flex-row md:items-center md:gap-2">
                            <span>{movie.title}</span>
                            <span className="hidden md:inline text-gray-600">•</span>
                            <span className="text-cinemaGold">{cinema.name}</span>
                        </h4>
                        <p className="text-gray-400 text-sm mt-1">
                            {dates[selectedDate].fullDate} at <span className="text-white font-bold">{selectedTime?.time}</span> ({selectedTime?.format})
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

            {/* Hint for when no time selected */}
            {!selectedTime && (
                <div className="fixed bottom-0 left-0 w-full bg-[#0A0A0A]/90 backdrop-blur border-t border-white/5 px-6 py-4 z-40 text-center">
                    <p className="text-gray-500 text-sm">Select a showtime to proceed</p>
                </div>
            )}

        </div>
    );
}
