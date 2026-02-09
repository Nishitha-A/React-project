import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

export default function MovieRail({ title, movies }) {
    const scrollRef = useRef(null);

    const scroll = (offset) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <section className="mb-12 pl-6 md:pl-12">
            <h2 className="mb-4 text-xl font-bold text-white md:text-2xl border-l-4 border-cinemaGold pl-3">
                {title}
            </h2>

            <div className="group relative">
                {/* Scroll Buttons */}
                <button
                    onClick={() => scroll(-500)}
                    className="absolute left-0 top-0 bottom-0 z-40 hidden w-12 items-center justify-center bg-gradient-to-r from-cinemaDark/90 to-transparent text-white opacity-0 transition-opacity hover:text-cinemaGold group-hover:opacity-100 md:flex"
                >
                    <ChevronLeft size={40} />
                </button>

                <button
                    onClick={() => scroll(500)}
                    className="absolute right-0 top-0 bottom-0 z-40 hidden w-12 items-center justify-center bg-gradient-to-l from-cinemaDark/90 to-transparent text-white opacity-0 transition-opacity hover:text-cinemaGold group-hover:opacity-100 md:flex"
                >
                    <ChevronRight size={40} />
                </button>

                {/* Rail Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-scroll scroll-smooth pb-8 scrollbar-hide snap-x"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {movies.map((movie) => (
                        <div key={movie.id} className="snap-start">
                            <MovieCard movie={movie} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
