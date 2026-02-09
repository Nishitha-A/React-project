import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import { CITIES } from '../../utils/appData';

export default function BottomNav({ searchTerm, setSearchTerm, selectedCity, setSelectedCity }) {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-auto md:min-w-[600px] z-[100] animate-slide-up">
            <div className="bg-[#1a1a1a]/90 backdrop-blur-2xl border border-white/10 rounded-full p-2 pl-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center gap-2 md:gap-4 ring-1 ring-white/5">

                {/* Search Input */}
                <div className="relative w-full md:w-64 group flex items-center">
                    <Search className="text-gray-500 group-focus-within:text-cinemaGold transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search movies..."
                        className="w-full h-10 bg-transparent pl-3 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Vertical Divider (Desktop) */}
                <div className="hidden md:block w-px h-6 bg-white/10"></div>
                {/* Horizontal Divider (Mobile) */}
                <div className="md:hidden w-full h-px bg-white/10"></div>

                {/* City Dropdown */}
                <div className="relative w-full md:w-48 group flex items-center">
                    <MapPin className="text-cinemaGold shrink-0" size={18} />
                    <select
                        className="w-full h-10 appearance-none bg-transparent pl-3 pr-8 text-sm text-white font-medium focus:outline-none cursor-pointer"
                        value={selectedCity}
                        onChange={(e) => setSelectedCity(e.target.value)}
                    >
                        {CITIES.map(city => (
                            <option key={city} value={city} className="bg-cinemaDark text-white">
                                {city}
                            </option>
                        ))}
                    </select>
                    {/* Custom Arrow */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500 group-hover:text-cinemaGold transition-colors" />
                        </svg>
                    </div>
                </div>

                {/* Filter Button (Visual) */}
                <button className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-cinemaGold text-black hover:bg-white transition-colors shadow-lg shadow-cinemaGold/20">
                    <SlidersHorizontal size={18} />
                </button>

            </div>
        </div>
    );
}
