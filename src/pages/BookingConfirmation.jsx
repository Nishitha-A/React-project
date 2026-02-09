import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { CINEMAS, TIME_SLOTS, OMDB_API_KEY } from '../utils/appData';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Download, Home, QrCode } from 'lucide-react';

export default function BookingConfirmation() {
    const { movieId, cinemaId, date, time } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const [bookingId, setBookingId] = useState("");

    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    // Retrieve seats/price from navigation state or localStorage
    const { seats, totalPrice } = location.state || JSON.parse(localStorage.getItem('currentBooking')) || { seats: ["GEN"], totalPrice: 0 };

    // Retrieve Data
    const cinema = CINEMAS.find(c => c.id === parseInt(cinemaId));

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await fetch(`https://www.omdbapi.com/?i=${movieId}&apikey=${OMDB_API_KEY}`);
                const data = await res.json();
                if (data.Response === "True") {
                    setMovie({
                        id: data.imdbID,
                        title: data.Title,
                        posterUrl: data.Poster,
                        language: data.Language,
                        format: "Available" // Mock
                    });
                }
            } catch (e) { console.error(e); }
            setLoading(false);
        };
        fetchMovie();
    }, [movieId]);

    useEffect(() => {
        if (user && movie && cinema) {
            // Generate Random Booking ID
            const id = `CP-${Math.floor(10000 + Math.random() * 90000)}`;
            setBookingId(id);

            // Create Booking Object
            const newBooking = {
                user: user.email,
                userName: user.username,
                movie: movie.title,
                cinema: cinema.name,
                city: cinema.city,
                date: new Date(new Date().setDate(new Date().getDate() + parseInt(date))).toLocaleDateString(),
                time: time,
                seats: seats,
                totalPrice: totalPrice,
                bookingId: id,
                timestamp: new Date().toISOString()
            };

            // Save to LocalStorage
            const existingBookings = JSON.parse(localStorage.getItem('bookings')) || [];
            localStorage.setItem('bookings', JSON.stringify([...existingBookings, newBooking]));
        }
    }, [user, movie, cinema]); // Run when data is ready

    if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Ticket...</div>;
    if (!movie || !cinema) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Data Not Found</div>;

    // Date display helper
    const displayDate = new Date();
    displayDate.setDate(displayDate.getDate() + parseInt(date));
    const dateStr = displayDate.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });

    return (
        <div className="min-h-screen bg-black font-sans text-gray-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">

            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cinemaGold/10 blur-[120px] rounded-full pointer-events-none" />

            {/* Success Message */}
            <div className="text-center mb-10 z-10 animate-fade-in-up">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-cinemaGold/20 text-cinemaGold mb-4 shadow-[0_0_30px_rgba(245,197,24,0.3)]">
                    <CheckCircle size={32} />
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-cinemaGold tracking-tight mb-2 drop-shadow-lg">
                    Booking Confirmed!
                </h1>
                <p className="text-gray-400">Your ticket has been successfully booked.</p>
            </div>

            {/* The Golden Ticket */}
            <div className="relative w-full max-w-sm md:max-w-md bg-gradient-to-b from-[#1a1a1a] to-black border border-cinemaGold/30 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden z-10 ticket-container animate-ticket-appear">

                {/* Poster Header */}
                <div className="relative h-48">
                    <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-6">
                        <h2 className="text-2xl font-black text-white leading-none drop-shadow-md">{movie.title}</h2>
                        <p className="text-cinemaGold font-bold text-sm mt-1">{movie.language} • {movie.genre}</p>
                    </div>
                </div>

                {/* Perforated Divider */}
                <div className="relative flex items-center justify-between px-2">
                    <div className="w-6 h-6 rounded-full bg-black -ml-3" /> {/* Left notch */}
                    <div className="flex-1 h-px border-t-2 border-dashed border-gray-700 mx-2" />
                    <div className="w-6 h-6 rounded-full bg-black -mr-3" /> {/* Right notch */}
                </div>

                {/* Ticket Details */}
                <div className="p-6 pt-2">
                    <div className="grid grid-cols-2 gap-y-6 text-sm">
                        <div>
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Cinema</p>
                            <p className="font-bold text-white text-base">{cinema.name}</p>
                            <p className="text-gray-400 text-xs">{cinema.city}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Booking ID</p>
                            <p className="font-mono font-bold text-cinemaGold text-lg tracking-wider">{bookingId || "..."}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Date</p>
                            <p className="font-bold text-white text-lg">{dateStr}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Time</p>
                            <p className="font-bold text-white text-lg">{time}</p>
                        </div>
                        <div>
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Seats</p>
                            <p className="font-bold text-white">{seats && seats.length > 0 ? seats.join(', ') : 'Unassigned'}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-gray-500 uppercase text-[10px] tracking-widest mb-1">Total Paid</p>
                            <p className="font-bold text-cinemaGold text-lg px-2 rounded bg-cinemaGold/10 inline-block">₹{totalPrice}</p>
                        </div>
                    </div>

                    {/* QR Code */}
                    <div className="mt-8 flex flex-col items-center justify-center border-t border-white/5 pt-6">
                        <div className="bg-white p-2 rounded-lg">
                            <QrCode size={80} className="text-black" />
                        </div>
                        <p className="text-[10px] text-gray-500 mt-2 uppercase tracking-wider">Scan at Entry</p>
                    </div>
                </div>

                {/* Bottom Gold Bar */}
                <div className="h-2 w-full bg-gradient-to-r from-yellow-600 via-cinemaGold to-yellow-600" />
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col md:flex-row gap-4 w-full max-w-md px-6 z-10">
                <button
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-cinemaGold/30 bg-cinemaGold/10 py-3 text-cinemaGold font-bold uppercase tracking-wider transition-all hover:bg-cinemaGold hover:text-black"
                >
                    <Download size={18} />
                    Download Ticket
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-white font-bold uppercase tracking-wider transition-all hover:bg-white/10"
                >
                    <Home size={18} />
                    Back to Home
                </button>
            </div>

            <style>{`
                @keyframes ticket-appear {
                    0% { transform: scale(0.9) translateY(20px); opacity: 0; }
                    100% { transform: scale(1) translateY(0); opacity: 1; }
                }
                .animate-ticket-appear {
                    animation: ticket-appear 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                }
            `}</style>
        </div>
    );
}
