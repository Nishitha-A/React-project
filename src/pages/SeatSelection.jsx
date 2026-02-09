import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CINEMAS, TIME_SLOTS, OMDB_API_KEY } from '../utils/appData';
import { ArrowLeft, Monitor } from 'lucide-react';

// Pricing Classes
const SEAT_TIERS = {
    recliner: { rows: ['A', 'B'], price: 520, name: 'Recliner' },
    prime: { rows: ['C', 'D', 'E'], price: 270, name: 'Prime' },
    classic: { rows: ['F', 'G', 'H', 'I'], price: 250, name: 'Classic Plus' }
};

export default function SeatSelection() {
    const { movieId, cinemaId, date, time } = useParams();
    const navigate = useNavigate();

    // Derived State
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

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
                        posterUrl: data.Poster
                    });
                }
            } catch (e) { console.error(e); }
            setLoading(false);
        };
        fetchMovie();
    }, [movieId]);

    if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
    if (!movie || !cinema) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Data Not Found</div>;

    // Helper to check seat tier
    const getSeatTier = (row) => {
        if (SEAT_TIERS.recliner.rows.includes(row)) return SEAT_TIERS.recliner;
        if (SEAT_TIERS.prime.rows.includes(row)) return SEAT_TIERS.prime;
        return SEAT_TIERS.classic;
    };

    const handleSeatClick = (seatId, price) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(prev => prev.filter(id => id !== seatId));
            setTotalPrice(prev => prev - price);
        } else {
            setSelectedSeats(prev => [...prev, seatId]);
            setTotalPrice(prev => prev + price);
        }
    };

    const handleConfirm = () => {
        if (selectedSeats.length > 0) {
            // Updated Data Flow: Save current booking state to LS (optional, but requested by prompt)
            const currentBooking = {
                movie: movie.title,
                cinema: cinema.name,
                city: cinema.city,
                seats: selectedSeats,
                totalPrice: totalPrice,
                time: time,
                date: date
            };
            localStorage.setItem('currentBooking', JSON.stringify(currentBooking));

            // Navigate to Confirmation
            // Passing state so BookingConfirmation can pick it up if needed, 
            // though keeping the URL schema consistent with previous request via params
            navigate(`/booking/success/${movieId}/${cinemaId}/${date}/${time}`, {
                state: {
                    seats: selectedSeats,
                    totalPrice: totalPrice
                }
            });
        }
    };

    // Render Row
    const renderRow = (rowLabel) => {
        const tier = getSeatTier(rowLabel);
        const seatsInRow = 10; // 10 seats per row for demo
        const rowSeats = [];

        for (let i = 1; i <= seatsInRow; i++) {
            const seatId = `${rowLabel}${i}`;
            const isSelected = selectedSeats.includes(seatId);
            const isSold = Math.random() < 0.2; // Mock sold seats randomly

            rowSeats.push(
                <button
                    key={seatId}
                    disabled={isSold}
                    onClick={() => handleSeatClick(seatId, tier.price)}
                    className={`
                        w-8 h-8 md:w-10 md:h-10 m-1 rounded-md text-[10px] font-bold transition-all duration-200
                        flex items-center justify-center
                        ${isSold
                            ? 'bg-[#2D2D2D] text-gray-600 cursor-not-allowed border border-transparent'
                            : isSelected
                                ? 'bg-cinemaGold text-black shadow-[0_0_15px_#F5C518] scale-110 border border-cinemaGold'
                                : 'bg-transparent border border-cinemaGold/40 text-cinemaGold hover:shadow-[0_0_10px_#F5C518] hover:border-cinemaGold'}
                    `}
                >
                    {i}
                </button>
            );
        }

        return (
            <div className="flex items-center justify-center gap-4 mb-3">
                <span className="text-gray-500 w-6 text-center font-bold">{rowLabel}</span>
                <div className="flex gap-1 md:gap-2">
                    {/* Gap for aisle */}
                    {rowSeats.slice(0, 5)}
                    <div className="w-8" />
                    {rowSeats.slice(5)}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-black font-sans text-gray-100 pb-28">

            {/* Header */}
            <header className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-black/90 backdrop-blur z-20">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span className="hidden md:inline text-sm font-bold uppercase tracking-wider">Back</span>
                </button>
                <div className="text-center">
                    <h2 className="text-white font-bold">{movie.title}</h2>
                    <p className="text-xs text-cinemaGold">{cinema.name} • {time}</p>
                </div>
                <div className="w-10" /> {/* Spacer */}
            </header>

            {/* Screen Glow */}
            <div className="relative mt-8 mb-12 flex justify-center perspective-[100px]">
                <div className="w-3/4 h-12 bg-gradient-to-b from-white/20 to-transparent rounded-t-[50%] blur-md border-t border-white/10 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Screen This Way</span>
                    </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-cinemaGold/5 to-transparent blur-3xl pointer-events-none" />
            </div>

            {/* Seat Map */}
            <div className="max-w-3xl mx-auto px-4 overflow-x-auto">
                <div className="min-w-[500px]">
                    {/* Recliner */}
                    <div className="mb-8">
                        <p className="text-center text-xs text-gray-500 mb-2 uppercase tracking-wider">Recliner - ₹520</p>
                        {SEAT_TIERS.recliner.rows.map(row => renderRow(row))}
                    </div>

                    {/* Prime */}
                    <div className="mb-8">
                        <p className="text-center text-xs text-gray-500 mb-2 uppercase tracking-wider">Prime - ₹270</p>
                        {SEAT_TIERS.prime.rows.map(row => renderRow(row))}
                    </div>

                    {/* Classic */}
                    <div className="mb-4">
                        <p className="text-center text-xs text-gray-500 mb-2 uppercase tracking-wider">Classic Plus - ₹250</p>
                        {SEAT_TIERS.classic.rows.map(row => renderRow(row))}
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-8 border-t border-white/5 pt-6 mx-auto max-w-md">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border border-cinemaGold/50" />
                    <span className="text-xs text-gray-400">Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-cinemaGold border border-cinemaGold" />
                    <span className="text-xs text-gray-400">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-[#2D2D2D]" />
                    <span className="text-xs text-gray-400">Sold</span>
                </div>
            </div>

            {/* Sticky Summary Footer */}
            {selectedSeats.length > 0 && (
                <div className="fixed bottom-0 left-0 w-full bg-[#121212] border-t border-cinemaGold/20 px-6 py-4 animate-slide-up z-50">
                    <div className="max-w-4xl mx-auto flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-xs mb-1">Seats: <span className="text-white font-bold">{selectedSeats.join(', ')}</span></p>
                            <div className="flex items-end gap-1">
                                <h3 className="text-2xl font-black text-cinemaGold">₹{totalPrice}</h3>
                                <span className="text-xs text-gray-500 mb-1">Total</span>
                            </div>
                        </div>
                        <button
                            onClick={handleConfirm}
                            className="bg-cinemaGold text-black font-black uppercase tracking-wider px-8 py-3 rounded-lg shadow-[0_0_20px_rgba(245,197,24,0.3)] hover:bg-white hover:scale-105 transition-all"
                        >
                            Confirm Seats
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
