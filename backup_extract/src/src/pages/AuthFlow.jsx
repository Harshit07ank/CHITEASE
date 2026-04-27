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
  ChevronLeft,
  CheckCircle2,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

// --- FIREBASE IMPORTS ---
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithCustomToken,
  signInAnonymously,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendEmailVerification,
  updateProfile,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';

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
    name: '',
    email: '',
    password: '',
    phone: ''
  });

  const orange = "#F58220";
  const green = "#008f72";

  // --- FIREBASE INITIALIZATION ---
  useEffect(() => {
    const initFirebase = async () => {
      try {
        const firebaseConfigStr = typeof window !== 'undefined' && window.__firebase_config ? window.__firebase_config : '{}';
        const firebaseConfig = JSON.parse(firebaseConfigStr);
        // Only initialize if config is not empty to avoid errors
        if (Object.keys(firebaseConfig).length > 0) {
          const app = initializeApp(firebaseConfig);
          const auth = getAuth(app);

          if (typeof window !== 'undefined' && window.__initial_auth_token) {
            await signInWithCustomToken(auth, window.__initial_auth_token);
          } else {
            // Check if there is already a logged in user session
            onAuthStateChanged(auth, (currentUser) => {
              setUser(currentUser);
              if (currentUser) {
                // Logic for routing based on verification status
                if (!currentUser.emailVerified && !currentUser.isAnonymous) {
                  setView('verify-email');
                }
              }
            });
          }
        }
      } catch (err) {
        console.error("Firebase Init Error:", err);
      }
    };
    initFirebase();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // --- AUTH ACTIONS ---
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Mock bypass if Firebase not setup properly (so UI still works)
      const firebaseConfigStr = typeof window !== 'undefined' && window.__firebase_config ? window.__firebase_config : '{}';
      if(Object.keys(JSON.parse(firebaseConfigStr)).length === 0) {
        setTimeout(() => {
          if (view === 'login') {
            setView('verify-otp');
          } else {
            setView('verify-email');
          }
          setLoading(false);
        }, 1000);
        return;
      }

      const auth = getAuth();
      if (view === 'login') {
        const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
        if (!userCredential.user.emailVerified) {
          setView('verify-email');
        } else {
          setView('verify-otp'); // Force OTP for extra security on existing assets
        }
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        await updateProfile(userCredential.user, { displayName: formData.name });
        await sendEmailVerification(userCredential.user);
        setView('verify-email');
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
      setLoading(false);
    }
  };

  // --- EMAIL VERIFICATION CHECK ---
  const checkEmailVerified = async () => {
    try {
      const firebaseConfigStr = typeof window !== 'undefined' && window.__firebase_config ? window.__firebase_config : '{}';
      if(Object.keys(JSON.parse(firebaseConfigStr)).length === 0) {
        setView('verify-otp');
        return;
      }

      const auth = getAuth();
      if(auth.currentUser) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified) {
          setView('verify-otp');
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
        const auth = getAuth();
        if (!window.recaptchaVerifier) {
          window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
            'size': 'invisible'
          });
        }
    } catch(err) {}
  };

  const sendOTP = async () => {
    setLoading(true);
    setError("");
    
    // Mock for UI
    try {
      const firebaseConfigStr = typeof window !== 'undefined' && window.__firebase_config ? window.__firebase_config : '{}';
      if(Object.keys(JSON.parse(firebaseConfigStr)).length === 0) {
        setTimeout(() => {
           setOtpSent(true);
           setLoading(false);
        }, 1000);
        return;
      }

      setupRecaptcha();
      const auth = getAuth();
      const appVerifier = window.recaptchaVerifier;

      const confirmation = await signInWithPhoneNumber(auth, formData.phone, appVerifier);
      setConfirmationResult(confirmation);
      setOtpSent(true);
    } catch (err) {
      setError("Failed to send SMS. Ensure number starts with + and country code.");
    } finally {
      if(typeof window === 'undefined' || window.__firebase_config) setLoading(false);
    }
  };

  const verifyOTP = async () => {
    setLoading(true);
    
    // Mock for UI
    try {
      const firebaseConfigStr = typeof window !== 'undefined' && window.__firebase_config ? window.__firebase_config : '{}';
      if(Object.keys(JSON.parse(firebaseConfigStr)).length === 0) {
        setTimeout(() => {
           setView('authenticated');
           setLoading(false);
        }, 1000);
        return;
      }

      await confirmationResult.confirm(otpCode);
      setView('authenticated');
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
        <div className="pt-12 pb-8 px-8 text-center shrink-0">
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

        <div className="flex-1 px-8 overflow-y-auto scrollbar-hide">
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
                {view === 'register' && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="text" name="name" placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#008f72]"
                        onChange={handleInputChange} required
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input 
                      type="email" name="email" placeholder="name@example.com"
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#F58220]"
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
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-12 text-sm focus:outline-none focus:border-[#F58220]"
                      onChange={handleInputChange} required
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" disabled={loading}
                  className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 mt-6 active:scale-[0.98] transition-all"
                >
                  {loading ? "Please wait..." : (view === 'login' ? "Secure Sign In" : "Get Started")}
                  {!loading && <ArrowRight size={18} />}
                </button>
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
                     try { sendEmailVerification(getAuth().currentUser); } catch(e){}
                  }}
                  className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  <RefreshCw size={16} /> Resend Email
                </button>
              </div>
            </div>
          )}

          {/* 3. OTP VERIFICATION VIEW */}
          {view === 'verify-otp' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-black text-slate-800 mb-2">Secure Access</h2>
              <p className="text-sm text-slate-500 mb-8">
                {otpSent ? 'Enter the 6-digit code sent to your phone.' : 'Add your mobile number for auction notifications and security.'}
              </p>

              {!otpSent ? (
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">Phone Number</label>
                    <div className="relative">
                      <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                      <input 
                        type="tel" name="phone" placeholder="+91 98765 43210"
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#008f72]"
                        onChange={handleInputChange} required
                      />
                    </div>
                  </div>
                  <div id="recaptcha-container"></div>
                  <button 
                    onClick={sendOTP} disabled={loading}
                    className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg"
                  >
                    {loading ? "Sending..." : "Send Verification Code"}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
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
                </div>
              )}
            </div>
          )}

          {/* 4. SUCCESS VIEW */}
          {view === 'authenticated' && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in scale-in duration-700 pb-16">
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
        <div className="p-8 shrink-0">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-wider">
               <ShieldCheck size={14} className="text-[#00dfbd]" />
               Enterprise Security Active
            </div>
            {(view === 'login' || view === 'register') && (
              <p className="text-sm text-slate-500">
                {view === 'login' ? "Don't have an account?" : "Already have an account?"}
                <button onClick={() => setView(view === 'login' ? 'register' : 'login')} className="ml-1 font-bold text-[#008f72] hover:underline">
                  {view === 'login' ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            )}
          </div>
        </div>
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
