import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff } from 'lucide-react';

export default function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/', { replace: true });
        }
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(formData.email, formData.password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4 relative overflow-hidden">
            {/* Ambient Background */}
            <div
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40 pointer-events-none"
                style={{ backgroundImage: "url('https://www.shutterstock.com/image-photo/see-white-screen-cinema-room-600nw-2642773297.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-200/20 to-yellow pointer-events-none" />


            <div className="w-full max-w-md rounded-2xl bg-[#121212] p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/50 relative z-10 backdrop-blur-sm">

                <div className="flex flex-col items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-cinemaGold/10 flex items-center justify-center mb-4 text-cinemaGold border border-cinemaGold/20">
                        <img src="logo2.png" alt="logo" className="w-12 h-12 border-4 border-cinemaGold/20 rounded-full" />
                        
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tighter">
                        BHARAT<span className="text-cinemaGold">SCREEN</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm">
                        Welcome back! Please login to continue.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 rounded bg-red-900/20 p-3 text-sm text-red-400 border border-red-900/50 flex items-center justify-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            required
                            className="w-full rounded-lg bg-black/50 border border-white/50 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all placeholder:text-gray-700"
                            placeholder="user@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                required
                                className="w-full rounded-lg bg-black/50 border border-white/50 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all pr-10 placeholder:text-gray-700"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cinemaGold transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-cinemaGold p-3 font-bold text-black uppercase tracking-wider hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(245,197,24,0.3)]"
                    >
                        Sign In
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-gray-500">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-cinemaGold font-bold hover:text-white hover:underline transition-colors">
                        Create Access
                    </Link>
                </p>
            </div>
        </div>
    );
}
