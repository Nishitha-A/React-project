import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation
        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid email address.');
            return;
        }

        if (formData.password.length < 4) {
            setError('Password must be at least 4 characters.');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        // Registration
        const result = register({
            name: formData.name,
            email: formData.email,
            password: formData.password
        });

        if (result.success) {
            navigate('/login');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4 relative overflow-hidden">
            <div
                className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40 pointer-events-none"
                style={{ backgroundImage: "url('https://www.shutterstock.com/image-photo/golden-popcorn-box-next-empty-600nw-2629640393.jpg')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-200/20 to-yellow pointer-events-none" />


            <div className="w-full max-w-md rounded-2xl bg-[#121212] p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/20 relative z-20 backdrop-blur-sm">

                <div className="flex flex-col items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-cinemaGold/10 flex items-center justify-center mb-4 text-cinemaGold border border-cinemaGold/20">
                        <img src="logo2.png" alt="logo" className="w-12 h-12 border-4 border-cinemaGold/20 rounded-full" />
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tighter">
                        Join BHARAT<span className="text-cinemaGold">SCREEN</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm">
                        Start your premium cinema journey today.
                    </p>
                </div>

                {error && (
                    <div className="mb-4 rounded bg-red-900/20 p-3 text-sm text-red-400 border border-red-900/50 flex items-center justify-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            required
                            className="w-full rounded-lg bg-black/50 border border-white/20 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all placeholder:text-gray-700"
                            placeholder="Enter your sweet name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            required
                            className="w-full rounded-lg bg-black/50 border border-white/20 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all placeholder:text-gray-700"
                            placeholder="user@gmail.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            required
                            className="w-full rounded-lg bg-black/50 border border-white/20 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all placeholder:text-gray-700"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className="block text-xs font-bold text-white uppercase tracking-widest mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            required
                            className="w-full rounded-lg bg-black/50 border border-white/20 p-3 text-white focus:border-cinemaGold focus:ring-1 focus:ring-cinemaGold focus:outline-none transition-all placeholder:text-gray-700"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 w-full rounded-lg bg-cinemaGold p-3 font-bold text-black uppercase tracking-wider hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(245,197,24,0.3)]"
                    >
                        Create Account
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="text-cinemaGold font-bold hover:text-white hover:underline transition-colors">
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
}
