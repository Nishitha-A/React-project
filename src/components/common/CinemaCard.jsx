import { MapPin, Star, MonitorSmartphone, BadgeCheck, Utensils, Armchair, Info } from 'lucide-react';

export default function CinemaCard({ cinema, onSelect, showTimes }) {
    const isPremium = ["Premium", "IMAX", "Gold Class", "Insignia", "Superplex", "4DX"].includes(cinema.type);

    return (
        <div
            className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#121212] p-6 transition-all duration-300 hover:border-cinemaGold/50 hover:shadow-[0_0_25px_rgba(245,197,24,0.1)]"
        >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-cinemaGold transition-colors cursor-pointer" onClick={() => onSelect(showTimes[0])}>
                        {cinema.name}
                    </h3>
                    <div className="mt-1 flex items-center gap-2 text-sm text-gray-400">
                        <MapPin size={14} className="text-cinemaGold" />
                        <span className="group-hover:text-gray-300 transition-colors">{cinema.location} • {cinema.distance}</span>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    {isPremium && (
                        <div className="flex items-center gap-1 rounded bg-gradient-to-tr from-amber-600/20 to-yellow-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cinemaGold border border-cinemaGold/20 shadow-[0_0_10px_rgba(245,197,24,0.2)]">
                            <BadgeCheck size={12} />
                            <span>{cinema.type}</span>
                        </div>
                    )}
                    <div className="flex items-center gap-1 text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded border border-green-400/20">
                        <MonitorSmartphone size={12} />
                        <span>M-Ticket</span>
                    </div>
                </div>
            </div>

            {/* Showtimes Grid */}
            <div className="mb-6 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {showTimes.map((time, index) => (
                    <button
                        key={index}
                        onClick={() => onSelect(time)}
                        className="group/time flex flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 py-2 transition-all hover:border-cinemaGold hover:bg-cinemaGold hover:text-black"
                    >
                        <span className="text-xs font-bold">{time}</span>
                        <span className="text-[9px] uppercase text-gray-400 group-hover/time:text-black/70">4K Dolby</span>
                    </button>
                ))}
            </div>

            {/* Amenities & Footer */}
            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex gap-4 text-xs font-medium text-gray-500">
                    <span className="flex items-center gap-1.5 hover:text-white transition-colors" title="Food & Beverage">
                        <Utensils size={14} className="text-cinemaGold/70" />
                        F&B
                    </span>
                    <span className="flex items-center gap-1.5 hover:text-white transition-colors" title="Recliner Seats">
                        <Armchair size={14} className="text-cinemaGold/70" />
                        Recliner
                    </span>
                    <span className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <Info size={14} className="text-cinemaGold/70" />
                        Info
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">from <span className="text-white font-bold">₹250</span></span>
                    <button
                        onClick={() => onSelect(showTimes[0])}
                        className="rounded bg-cinemaGold px-4 py-1.5 text-xs font-bold text-black shadow-lg shadow-cinemaGold/20 transition-all hover:bg-white hover:scale-105"
                    >
                        Select
                    </button>
                </div>
            </div>
        </div>
    );
}
