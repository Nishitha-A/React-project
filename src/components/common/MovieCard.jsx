import { Star, Calendar, Languages } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MovieCard({ movie }) {
    return (
        <Link
            to={`/booking/${movie.id}`}
            className="group relative block aspect-[2/3] w-full overflow-hidden rounded-lg bg-gray-900 shadow-xl transition-all duration-300 hover:scale-105 hover:z-20 hover:shadow-2xl hover:shadow-cinemaGold/20 hover:ring-2 hover:ring-cinemaGold/50"
        >
            {/* Poster Image - 90% height visually or full cover */}
            <img
                src={movie.posterUrl}
                alt={movie.title}
                onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/300x450?text=No+Poster"; }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-50"
                loading="lazy"
            />

            {/* Default State: Subtle Gradient at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300" />

            {/* Hover State: Reveal Details */}
            <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-black/60 backdrop-blur-[2px]">
                <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">{movie.title}</h3>

                <div className="mt-2 text-sm text-gray-200">
                    <div className="flex items-center gap-2 mb-1">
                        <Calendar size={14} className="text-cinemaGold" />
                        <span>{movie.year}</span>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                        <Languages size={14} className="text-cinemaGold" />
                        <span>{movie.language}</span>
                    </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
                    <div className="flex items-center gap-1.5 text-cinemaGold">
                        <Star size={18} fill="currentColor" />
                        <span className="font-bold text-white text-lg">{movie.rating}</span>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-cinemaGold/80 border border-cinemaGold/30 px-2 py-1 rounded">
                        Book Now
                    </span>
                </div>
            </div>
        </Link>
    );
}
