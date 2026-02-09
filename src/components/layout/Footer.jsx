import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-16 pb-8 text-gray-400">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-black text-white mb-4">
                            Cine<span className="text-cinemaGold">Pass</span>
                        </h2>
                        <p className="text-sm leading-relaxed mb-6">
                            Experience cinema like never before. Premium booking for the world's finest theaters.
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon Icon={Facebook} />
                            <SocialIcon Icon={Twitter} />
                            <SocialIcon Icon={Instagram} />
                            <SocialIcon Icon={Youtube} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Discover</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Now Showing</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Coming Soon</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Cinemas</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Offers</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">My Profile</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">FAQ</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-cinemaGold transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-cinemaGold shrink-0" />
                                <span>123 Cinema Boulevard, Bandra West, Mumbai 400050</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={18} className="text-cinemaGold shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={18} className="text-cinemaGold shrink-0" />
                                <span>support@cinepass.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 border-t border-white/10 pt-8 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} CinePass Entertainment. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

function SocialIcon({ Icon }) {
    return (
        <a href="#" className="bg-white/5 p-2 rounded-full hover:bg-cinemaGold hover:text-black transition-all">
            <Icon size={18} />
        </a>
    );
}
