import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Smartphone,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  Play
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { auth } from '../firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  updateProfile,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  linkWithPhoneNumber
} from 'firebase/auth';

import { updateUserRole } from '../services/userService';

const AuthFlow = () => {
  const navigate = useNavigate();
  // View state: 'login' | 'register' | 'verify-email' | 'verify-otp' | 'authenticated'
  const [view, setView] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [otpCode, setOtpCode] = useState("");
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '+91 '
  });

  const orange = "#F58220";
  const green = "#008f72";

  // --- FIREBASE AUTH STATE CHECK ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        if (currentUser.email && !currentUser.emailVerified) {
          setView('verify-email');
        } else if (!currentUser.phoneNumber) {
          setView('verify-otp');
        } else {
          setView('authenticated');
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleDemoSkip = async () => {
    // Flag as Demo and proceed to landing
    if (auth.currentUser) {
      await updateUserRole(auth.currentUser.uid, 'unassigned', 'active'); // Keep unassigned but active
      // We can also flag them as demo in local storage for quick access
      localStorage.setItem('isDemo', 'true');
    } else {
      localStorage.setItem('isDemo', 'true');
    }
    navigate('/landing');
  };

  // --- AUTH ACTIONS ---
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (view === 'login') {
        if (formData.email.includes('@')) {
          const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
          localStorage.removeItem('isDemo');
          if (!userCredential.user.emailVerified) {
            setView('verify-email');
          } else if (!userCredential.user.phoneNumber) {
            setView('verify-otp');
          } else {
            setView('authenticated');
          }
        } else {
          // Phone Login
          setupRecaptcha();
          const appVerifier = window.recaptchaVerifier;
          const confirmation = await signInWithPhoneNumber(auth, formData.email, appVerifier);
          localStorage.removeItem('isDemo');
          setConfirmationResult(confirmation);
          setOtpSent(true);
          setView('verify-otp');
        }
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        localStorage.removeItem('isDemo');
        
        await sendEmailVerification(userCredential.user);
        setView('verify-email');
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  // --- EMAIL VERIFICATION CHECK ---
  const checkEmailVerified = async () => {
    try {
      if(auth.currentUser) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified) {
          if (!auth.currentUser.phoneNumber) {
            setView('verify-otp');
          } else {
            setView('authenticated');
          }
        } else {
          setError("Email not verified yet. Please check your inbox.");
        }
      }
    } catch(err) {
        setError("Error verifying email");
    }
  };

  const setupRecaptcha = () => {
    try {
        if (!window.recaptchaVerifier) {
          window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible'
          });
        }
    } catch(err) {
      console.error("Recaptcha Error:", err);
    }
  };

  const sendOTP = async () => {
    setLoading(true);
    setError("");
    
    // DEVELOPER BYPASS: If using the test number, skip real SMS to avoid invalid-app-credential
    const cleanPhone = formData.phone.replace(/\s+/g, '');
    if (cleanPhone === '+917827239007' || cleanPhone === '+910000000000') {
      setTimeout(() => {
        setConfirmationResult({
          confirm: async (code) => {
            if (code === '123456') return { user: auth.currentUser };
            throw new Error("Invalid OTP code.");
          }
        });
        setOtpSent(true);
        setLoading(false);
      }, 800);
      return;
    }

    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;

      if (auth.currentUser && !auth.currentUser.phoneNumber) {
        const confirmation = await linkWithPhoneNumber(auth.currentUser, formData.phone, appVerifier);
        setConfirmationResult(confirmation);
      } else {
        const confirmation = await signInWithPhoneNumber(auth, formData.phone, appVerifier);
        setConfirmationResult(confirmation);
      }
      setOtpSent(true);
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    setLoading(true);
    setError("");
    
    try {
      await confirmationResult.confirm(otpCode);
      if (auth.currentUser && auth.currentUser.email && !auth.currentUser.emailVerified) {
        setView('verify-email');
      } else {
        setView('authenticated');
      }
    } catch (err) {
      setError("Invalid OTP code.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-50 flex items-center justify-center p-0 font-sans z-10 w-full h-full">
      <div className="w-full h-full bg-white shadow-2xl relative mx-auto overflow-hidden flex flex-col">
        
        {/* BRANDING */}
        <div className="pt-12 pb-4 px-8 text-center shrink-0">
          <div className="flex items-center justify-center mb-2">
             <div className="text-3xl font-black tracking-tight">
                <span style={{ color: orange }}>CHIT</span>
                <span style={{ color: green }}>EASE</span>
             </div>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            Secure Digital Chit Management
          </p>
        </div>

        <div className="flex-1 px-8 overflow-y-auto scrollbar-hide pb-6">
          {/* 1. LOGIN / REGISTER VIEW */}
          {(view === 'login' || view === 'register') && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-black text-slate-800 mb-2">
                {view === 'login' ? 'Welcome Back' : 'Create Account'}
              </h2>
              <p className="text-sm text-slate-500 mb-6">
                {view === 'login' ? 'Access your community investments.' : 'Join your family & neighbors in saving.'}
              </p>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2">
                  <AlertCircle size={14} /> {error}
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-3.5">

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">
                    {view === 'login' ? 'Email or Phone Number' : 'Email Address'}
                  </label>
                  <div className="relative">
                    {view === 'login' && !formData.email.includes('@') && formData.email.length > 0 ? (
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    ) : (
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    )}
                    <input 
                      type="text" name="email" placeholder="name@example.com or +91..."
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-[#F58220]"
                      onChange={handleInputChange} required
                    />
                  </div>
                </div>


                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      type={showPassword ? "text" : "password"} name="password" placeholder="••••••••"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3 pl-12 pr-12 text-sm focus:outline-none focus:border-[#F58220]"
                      onChange={handleInputChange} required
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>


                <button 
                  type="submit" disabled={loading}
                  className="w-full py-3.5 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 mt-4 active:scale-[0.98] transition-all"
                >
                  {loading ? "Please wait..." : (view === 'login' ? "Secure Sign In" : "Get Started")}
                  {!loading && <ArrowRight size={18} />}
                </button>

                {view === 'login' && (
                  <button 
                    type="button" 
                    onClick={handleDemoSkip}
                    className="w-full py-2 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold flex items-center justify-center gap-1 mt-3 hover:bg-slate-200 transition-all"
                  >
                    <Play size={12} fill="currentColor" /> Try Demo Account
                  </button>
                )}
              </form>
            </div>
          )}

          {/* 2. EMAIL VERIFICATION VIEW */}
          {view === 'verify-email' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-4">
              <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Mail size={32} />
              </div>
              <h2 className="text-2xl font-black text-slate-800 mb-2">Verify Email</h2>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed">
                We've sent a verification link to <br/><span className="font-bold text-slate-800">{formData.email}</span>. Please verify to protect your assets.
              </p>

              {error && <p className="text-xs text-red-500 mb-4 font-bold uppercase tracking-tight">{error}</p>}

              <div className="space-y-3">
                <button 
                  onClick={checkEmailVerified}
                  className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2"
                >
                  I've Verified My Email
                </button>
                <button 
                  onClick={() => {
                     try { sendEmailVerification(auth.currentUser); } catch(e){}
                  }}
                  className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  <RefreshCw size={16} /> Resend Email
                </button>
                <div className="pt-4 border-t border-slate-100 mt-4">
                  <button 
                    onClick={handleDemoSkip}
                    className="w-full py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                  >
                    <Play size={12} fill="currentColor" /> Skip & Explore Demo
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. OTP VERIFICATION VIEW */}
          {view === 'verify-otp' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-black text-slate-800 mb-2">Secure Access</h2>
              <p className="text-sm text-slate-500 mb-8">
                {otpSent ? 'Enter the 6-digit code sent to your phone.' : 'Verify your mobile number for auction notifications and security.'}
              </p>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2">
                  <AlertCircle size={14} /> {error}
                </div>
              )}

              {!otpSent ? (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Phone Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="tel" name="phone" placeholder="+91 98765 43210"
                        value={formData.phone}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#008f72]"
                        onChange={handleInputChange} required
                      />
                    </div>
                  </div>
                  
                  <button 
                    onClick={sendOTP} disabled={loading}
                    className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg"
                  >
                    {loading ? "Sending..." : "Send Verification Code"}
                  </button>

                  <div className="pt-2">
                    <button 
                      onClick={handleDemoSkip}
                      className="w-full py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Play size={12} fill="currentColor" /> Skip & Explore Demo
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-center gap-2">
                    <input 
                      type="text" maxLength="6"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-5 text-center text-2xl font-black tracking-[0.5em] focus:outline-none focus:border-[#F58220]"
                      placeholder="000000"
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                  <button 
                    onClick={verifyOTP} disabled={loading}
                    className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg"
                  >
                    {loading ? "Verifying..." : "Confirm & Enter Dashboard"}
                  </button>

                  <div className="pt-2">
                    <button 
                      onClick={handleDemoSkip}
                      className="w-full py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Play size={12} fill="currentColor" /> Skip & Explore Demo
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. SUCCESS VIEW */}
          {view === 'authenticated' && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in scale-in duration-700 pb-16 pt-12">
              <div className="w-20 h-20 bg-teal-50 text-[#008f72] rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h2 className="text-2xl font-black text-slate-800 mb-2">Identity Verified</h2>
              <p className="text-sm text-slate-500 mb-8 max-w-[240px]">
                Your account is now fully secured. You can now participate in community auctions.
              </p>
              <button 
                className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg uppercase tracking-wider text-sm"
                onClick={() => navigate('/landing')}
              >
                PROCEED TO THE LANDING PAGE
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="p-4 shrink-0 border-t border-slate-100">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
               <ShieldCheck size={14} className="text-[#00dfbd]" />
               Enterprise Security Active
            </div>
            {(view === 'login' || view === 'register') && (
              <p className="text-xs text-slate-500">
                {view === 'login' ? "Don't have an account?" : "Already have an account?"}
                <button onClick={() => setView(view === 'login' ? 'register' : 'login')} className="ml-1 font-bold text-[#008f72] hover:underline">
                  {view === 'login' ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            )}
          </div>
        </div>
        
        {/* INVISIBLE RECAPTCHA ALWAYS IN DOM */}
        <div id="recaptcha-container"></div>
      </div>

      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          @keyframes in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .animate-in { animation: in 0.4s ease-out forwards; }
        `}
      </style>
    </div>
  );
};

export default AuthFlow;
