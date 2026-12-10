
import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, Loader2, ShieldCheck, AlertCircle, ArrowRight } from 'lucide-react';

const ResetPassword: React.FC = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);
    const [hasActiveSession, setHasActiveSession] = useState(false);
    const [localRecoveryEmail, setLocalRecoveryEmail] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyRecoverySession = async () => {
            try {
                // 1. Check local recovery session fallback first
                const rawLocalToken = sessionStorage.getItem('snac_recovery_token');
                if (rawLocalToken) {
                    const parsed = JSON.parse(rawLocalToken);
                    if (parsed?.email && parsed?.expiresAt > Date.now()) {
                        setLocalRecoveryEmail(parsed.email);
                        setHasActiveSession(true);
                        setCheckingSession(false);
                        return;
                    } else {
                        sessionStorage.removeItem('snac_recovery_token');
                    }
                }

                // 2. Check Supabase session or URL hash token
                const { data: { session } } = await supabase.auth.getSession();
                const hashContainsToken = window.location.hash.includes('access_token=') || window.location.hash.includes('type=recovery');
                if (session || hashContainsToken) {
                    setHasActiveSession(true);
                } else {
                    setHasActiveSession(false);
                }
            } catch (e) {
                setHasActiveSession(false);
            } finally {
                setCheckingSession(false);
            }
        };

        verifyRecoverySession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'PASSWORD_RECOVERY' || (session && event === 'SIGNED_IN')) {
                setHasActiveSession(true);
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedPassword = password.trim();
        const trimmedConfirm = confirmPassword.trim();

        if (trimmedPassword !== trimmedConfirm) {
            toast.error("Passwords do not match!");
            return;
        }

        if (trimmedPassword.length < 8) {
            toast.error("Password must be at least 8 characters long.");
            return;
        }

        const hasNumber = /\d/.test(trimmedPassword);
        const hasLetter = /[a-zA-Z]/.test(trimmedPassword);
        if (!hasNumber || !hasLetter) {
            toast.error("Password must contain both letters and numbers.");
            return;
        }

        setLoading(true);
        try {
            if (localRecoveryEmail) {
                const rawUsers = localStorage.getItem('snac_local_users');
                const usersDb = rawUsers ? JSON.parse(rawUsers) : {};
                if (usersDb[localRecoveryEmail]) {
                    usersDb[localRecoveryEmail].password = trimmedPassword;
                    localStorage.setItem('snac_local_users', JSON.stringify(usersDb));
                }
                sessionStorage.removeItem('snac_recovery_token');
                setLoading(false);
                toast.success("Password updated successfully! Please login with your new credentials.");
                navigate('/login');
                return;
            }

            const { error } = await supabase.auth.updateUser({ password: trimmedPassword });
            setLoading(false);

            if (error) {
                toast.error(error.message);
            } else {
                toast.success("Password updated successfully! Please login with your new credentials.");
                navigate('/login');
            }
        } catch (err: any) {
            setLoading(false);
            toast.error(err?.message || "Failed to update password.");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 py-20 relative">
            <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-200 relative z-10 flex flex-col">
                <div className="bg-white px-8 sm:px-10 py-12 text-center relative border-b border-slate-100">
                    <Link to="/" className="inline-block mb-6 transform hover:scale-105 transition-transform duration-500 ease-out">
                        <img
                            src="/logo.png"
                            alt="SN Associates & Co Logo"
                            className="h-20 w-auto mx-auto object-contain"
                        />
                    </Link>
                    <h1 className="text-slate-900 font-serif font-bold text-2xl tracking-tight uppercase mb-1">Reset Password</h1>
                    <div className="h-1 w-12 bg-blue-600 mx-auto rounded-full mb-2"></div>
                    <p className="text-slate-600 text-[10px] uppercase tracking-[0.3em] font-black">Establish New Credentials</p>
                </div>

                <div className="p-8">
                    {checkingSession ? (
                        <div className="py-12 text-center">
                            <Loader2 className="animate-spin text-blue-600 mx-auto mb-3" size={28} />
                            <p className="text-xs text-slate-500 font-medium">Validating security token...</p>
                        </div>
                    ) : !hasActiveSession ? (
                        <div className="text-center py-6 space-y-4">
                            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
                                <AlertCircle size={28} />
                            </div>
                            <h2 className="text-lg font-bold text-slate-800">No Recovery Session Active</h2>
                            <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                                Password reset links expire after use or after a limited security window. Please request a fresh reset link to proceed.
                            </p>
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl transition shadow-md w-full"
                            >
                                <span>Go to Login / Forgot Password</span>
                                <ArrowRight size={14} />
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleReset} className="space-y-5 animate-fadeIn">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">New Password</label>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        required
                                        placeholder="Min. 8 alphanumeric characters"
                                        className="w-full pl-11 pr-11 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 transition-all text-sm text-slate-900 placeholder-slate-400"
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowPassword(!showPassword)} 
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition"
                                        aria-label="Toggle password visibility"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-1">Confirm Password</label>
                                <div className="relative">
                                    <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={e => setConfirmPassword(e.target.value)}
                                        required
                                        placeholder="••••••••"
                                        className="w-full pl-11 pr-11 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 transition-all text-sm text-slate-900 placeholder-slate-400"
                                    />
                                    <button 
                                        type="button" 
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition"
                                        aria-label="Toggle confirm password visibility"
                                    >
                                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <p className="text-[10px] text-slate-600 ml-1">
                                Must be at least 8 characters with letters and numbers.
                            </p>

                            <button 
                                disabled={loading} 
                                className="w-full bg-slate-900 hover:bg-black text-white font-black uppercase tracking-widest text-xs py-4 rounded-2xl shadow-xl transition-all mt-4 active:scale-[0.98] disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin mx-auto" size={18} /> : "Update Password"}
                            </button>
                        </form>
                    )}
                </div>

                <div className="p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-2">
                    <ShieldCheck size={16} className="text-blue-600/70" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Encrypted Credential Protocol</span>
                </div>
            </div>
        </div>
    );
};

export default ResetPassword;
