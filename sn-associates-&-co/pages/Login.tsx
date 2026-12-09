
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Lock, Mail, Loader2, User as UserIcon, Phone, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { authService, isAuthorizedAdmin } from '../services/authService';
import { toast } from 'react-hot-toast';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialMode = searchParams.get('mode') === 'register' || searchParams.get('mode') === 'signup' ? 'signup' : 'login';
    const redirectPath = searchParams.get('redirect');
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'login' | 'signup' | 'forgot-password'>(initialMode);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const isCheckoutFlow = searchParams.get('flow') === 'checkout';

    useEffect(() => {
        const curUser = authService.getCurrentUser();
        if (curUser) {
            navigate(curUser.role === 'admin' && isAuthorizedAdmin(curUser.email) ? '/admin' : '/my-learning');
        }
    }, [navigate]);

    const handleSuccess = (isAdmin = false) => {
        if (isAdmin) {
            navigate('/admin');
        } else if (isCheckoutFlow) {
            navigate('/checkout');
        } else if (redirectPath && redirectPath.startsWith('/')) {
            navigate(redirectPath);
        } else {
            navigate('/my-learning');
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        try {
            const result = await authService.login(email, password);
            setLoading(false);

            if (result.success) {
                toast.success("Welcome, " + (result.user?.name || 'User'));
                handleSuccess(result.user?.role === 'admin' && isAuthorizedAdmin(result.user?.email));
            } else {
                setError(result.message);
            }
        } catch (err) {
            setLoading(false);
            setError("Connection failed. Please try again.");
        }
    };

    const handleForgotPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        try {
            const result = await authService.resetPassword(email);
            setLoading(false);
            if (result.success) {
                if (sessionStorage.getItem('snac_recovery_token')) {
                    toast.success("Recovery session ready. Set your new password below.");
                    navigate('/reset-password');
                } else {
                    toast.success("Recovery link sent! Please check your email.");
                    setMode('login');
                }
            } else {
                setError(result.message);
            }
        } catch (err) {
            setLoading(false);
            setError("Failed to send recovery link.");
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        try {
            const result = await authService.register(name, email, password, phone);
            setLoading(false);

            if (result.success) {
                toast.success("Account created! Welcome, " + (result.user?.name || name || 'User'));
                handleSuccess(result.user?.role === 'admin' && isAuthorizedAdmin(result.user?.email));
            } else {
                setError(result.message);
            }
        } catch (err) {
            setLoading(false);
            setError("Registration failed.");
        }
    };



    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 py-20 relative">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-200 relative z-10 flex flex-col">

                {/* White Header for Perfect Logo Visibility (Matches Navbar) */}
                <div className="bg-white px-10 py-14 text-center relative border-b border-slate-100">
                    <Link to="/" className="inline-block mb-6 transform hover:scale-105 transition-transform duration-500 ease-out">
                        <img
                            src="/logo.png"
                            alt="SN Associates & Co Logo"
                            className="h-24 w-auto mx-auto object-contain"
                        />
                    </Link>
                    <h1 className="text-slate-900 font-serif font-bold text-2xl tracking-tighter uppercase mb-2">SN ASSOCIATES & CO.</h1>
                    <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-3"></div>
                    <p className="text-slate-600 text-[10px] uppercase tracking-[0.4em] font-black">Professional Access Portal</p>
                </div>

                <div className="p-8">
                    {/* Navigation Tabs - Always visible for better UX */}
                    <div className="flex bg-slate-100 p-1 rounded-2xl mb-8 border border-slate-200">
                        <button
                            onClick={() => { setMode('login'); setError(null); }}
                            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'login' || mode === 'forgot-password' ? 'bg-white text-blue-700 shadow-md border border-slate-100' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => { setMode('signup'); setError(null); }}
                            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'signup' ? 'bg-white text-blue-700 shadow-md border border-slate-100' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                            Register
                        </button>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 text-[11px] p-4 rounded-xl mb-6 font-bold border border-red-100 animate-fadeIn">
                            {error}
                        </div>
                    )}

                    {mode === 'login' && (
                        <form onSubmit={handleLogin} className="space-y-5 animate-fadeIn">
                            <div className="space-y-1.5">
                                <label htmlFor="login-email" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Work Email</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="login-email" name="email" autoComplete="username" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="name@email.com" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <div className="flex justify-between items-center px-1">
                                    <label htmlFor="login-password" className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Secure Password</label>
                                </div>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="login-password" name="password" autoComplete="current-password" type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" className="w-full pl-11 pr-11 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-600 transition-colors" aria-label="Toggle password visibility">
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <button disabled={loading} className="w-full bg-slate-900 hover:bg-black text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl shadow-xl transition-all flex justify-center items-center gap-2 mt-4 active:scale-[0.98] group">
                                {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        Authorize & Sign In
                                        <ArrowLeft size={16} className="rotate-180 group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                            <p className="text-center mt-6">
                                <button type="button" onClick={() => { setMode('forgot-password'); setError(null); }} className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-[0.2em]">Forgot Password / Recover Account</button>
                            </p>


                        </form>
                    )}

                    {mode === 'signup' && (
                        <form onSubmit={handleSignup} className="space-y-5 animate-fadeIn">
                            <div className="space-y-1.5">
                                <label htmlFor="signup-name" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Full Legal Name</label>
                                <div className="relative">
                                    <UserIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="signup-name" name="name" autoComplete="name" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="As per Identity Records" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label htmlFor="signup-phone" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Phone / WhatsApp Number</label>
                                <div className="relative">
                                    <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="signup-phone" name="phone" autoComplete="tel" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label htmlFor="signup-email" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Active Email</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="signup-email" name="email" autoComplete="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="name@email.com" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label htmlFor="signup-password" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Secure Password</label>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="signup-password" name="password" autoComplete="new-password" type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required placeholder="Min 6 characters" className="w-full pl-11 pr-11 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all text-sm text-slate-900 placeholder-slate-400" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-600 transition-colors" aria-label="Toggle password visibility">
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>
                            <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl shadow-xl transition-all mt-4 active:scale-[0.98]">
                                {loading ? <Loader2 className="animate-spin" size={20} /> : "Establish Profile"}
                            </button>
                        </form>
                    )}

                    {mode === 'forgot-password' && (
                        <form onSubmit={handleForgotPassword} className="space-y-6 animate-fadeIn text-center">
                            <h3 className="font-bold text-slate-800 text-lg">Account Recovery</h3>
                            <p className="text-xs text-slate-600 leading-relaxed px-4">Provide your registered email address and we will dispatch a secure authentication link for password reset.</p>
                            <div className="space-y-1.5 text-left">
                                <label htmlFor="forgot-email" className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Work Email</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input id="forgot-email" name="email" autoComplete="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="primary@email.com" className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 transition-all text-sm text-slate-900 placeholder-slate-400" />
                                </div>
                            </div>
                            <button disabled={loading} className="w-full bg-slate-900 hover:bg-black text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl transition-all shadow-lg active:scale-[0.98]">
                                {loading ? <Loader2 className="animate-spin mx-auto" size={20} /> : "Send Reset Token"}
                            </button>
                            <button type="button" onClick={() => { setMode('login'); setError(null); }} className="flex items-center justify-center gap-2 text-[10px] font-black text-slate-600 hover:text-slate-900 uppercase tracking-[0.2em] mx-auto mt-6 transition-colors">
                                <ArrowLeft size={12} /> Return to Portal
                            </button>
                        </form>
                    )}
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                    <ShieldCheck size={16} className="text-blue-600/70" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-600">Secure AES-256 Encrypted Session</span>
                </div>
            </div>
        </div>
    );
};

export default Login;
