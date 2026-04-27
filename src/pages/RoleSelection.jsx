import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ChevronRight, Upload, Camera, CheckCircle2,
  Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, 
  Smartphone, RefreshCw, Calendar, Users, Heart, Globe, 
  PhoneCall, MapPin, Building, Map, Hash, CreditCard, 
  Briefcase, IndianRupee, UserCheck, Badge, AlertCircle,
  Eye as EyeIcon, LockKeyhole, FileText, Scale
} from 'lucide-react';

import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendEmailVerification,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from 'firebase/auth';

import { auth } from '../firebase';
import { updateUserRole, createUserProfile } from '../services/userService';

const COLORS = {
  orange: "#F58220",
  green: "#008f72",
  teal: "#00dfbd",
  bg: "#f8fafc",
  blue: "#1e3a8a", 
  slate: "#64748b",
  navy: "#0f172a"
};

// --- DEFAULT DEMO DATA FOR MEMBER REGISTRATION ---
const DEFAULT_DEMO_DATA = {
  name: "Rahul Sharma", dob: "1990-05-15", gender: "Male", marital: "Married", nationality: "Indian",
  mobile: "+91 9876543210", email: "demo.member@gmail.com", altMobile: "+91 8765432109",
  street: "A-12, Green Park Avenue", city: "Noida", district: "Gautam Buddha Nagar", state: "Uttar Pradesh", pin: "201301",
  idType: "Aadhaar Card", idNum: "XXXX XXXX 1234",
  occupation: "Salaried Professional", company: "Tech Corp India", designation: "Senior Manager", income: "1800000",
  emName: "Priya Sharma", emRel: "Spouse", emMobile: "+91 9988776655", emAddress: "Same as permanent address",
  pinSig: "1234", date: "2026-04-16"
};

// --- DEMO PROFILES DATA FOR MEMBER LOGIN ---
const DEMO_PROFILES = {
  harshit: {
    name: "Harshit Tyagi", email: "harshit.tyagi@example.com", pinSig: "1234"
  },
  aditya: {
    name: "Aditya Gupta", email: "aditya.gupta@example.com", pinSig: "8888"
  },
  harsh: {
    name: "Harsh Kumar Thakur", email: "harsh.thakur@example.com", pinSig: "9999"
  },
  keshav: {
    name: "Keshav Dixit", email: "keshav.dixit@example.com", pinSig: "0000"
  }
};

// --- DEFAULT DEMO DATA FOR FOREMAN REGISTRATION ---
const DEFAULT_FOREMAN_DATA = {
  companyName: "ChitEase Enterprise Pvt Ltd", regNo: "U65992UP2024PTC123456", category: "Private Limited Company",
  officeAddress: "Sector 62, Electronic City", cityPin: "Noida, 201309", branchAddress: "Sector 18 Branch", numBranches: "1",
  officePhone: "0120-4567890", officeEmail: "admin@chitease.com",
  foremanName: "Ramesh Gupta", dob: "1980-08-22", qualification: "MBA Finance", pan: "FGHIJ5678K",
  experience: "15", chitsManaged: "45", violations: "None",
  accNum: "0001234567890123", bankName: "HDFC Bank", ifsc: "HDFC0001234", accName: "ChitEase Enterprise Pvt Ltd",
  securityAmt: "5000000",
  auditFirm: "Gupta & Sons Associates", auditContact: "+91 9876500000", auditEmail: "audit@guptaassociates.com",
  schemes: "5L, 10L, 25L Schemes", activeChits: "12", memberCount: "450",
  grievanceName: "Vikram Singh", grievanceMobile: "+91 9123456789", grievanceEmail: "grievance@foreman.com",
  ref1Name: "Amit Desai", ref1Org: "Desai Financial, Director", ref1Contact: "amit@desaifinancial.com",
  ref2Name: "Suresh Nair", ref2Org: "Nair Investments, Partner", ref2Contact: "suresh@nairinvestments.com",
  pinSig: "RG", date: "2026-04-16"
};

// --- DEMO PROFILES DATA FOR FOREMAN LOGIN ---
const FOREMAN_PROFILES = {
  ramesh: {
    name: "Ramesh Gupta", email: "admin@chitease.com", pinSig: "RG"
  },
  vikram: {
    name: "Vikram Singh", email: "vikram@noidachits.com", pinSig: "VS"
  },
  amit: {
    name: "Amit Desai", email: "amit.desai@desaifinancial.com", pinSig: "AD"
  }
};

const MemberGroupIcon = ({ color = COLORS.teal }) => (
  <svg viewBox="0 0 100 80" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 20 L90 60 L90 80 L30 80 Z" fill="black" fillOpacity="0.04" />
    <path d="M25 35 L55 65 L55 80 L5 80 Z" fill="black" fillOpacity="0.04" />
    <path d="M75 35 L100 60 L100 80 L55 80 Z" fill="black" fillOpacity="0.04" />
    <circle cx="50" cy="25" r="15" fill={color} />
    <path d="M25 75 C25 55 75 55 75 75 V80 H25 V75Z" fill={color} />
    <circle cx="25" cy="40" r="12" fill={color} opacity="0.8" />
    <path d="M5 75 C5 60 45 60 45 75 V80 H5 V75Z" fill={color} opacity="0.8" />
    <circle cx="75" cy="40" r="12" fill={color} opacity="0.8" />
    <path d="M55 75 C55 60 95 60 95 75 V80 H55 V75Z" fill={color} opacity="0.8" />
  </svg>
);

const ForemanAuthorityIcon = ({ color = COLORS.orange }) => (
  <svg viewBox="0 0 100 80" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 15 L100 65 L100 80 L20 80 Z" fill="black" fillOpacity="0.04" />
    <rect x="15" y="45" width="70" height="35" fill={color} opacity="0.15" />
    <path d="M10 45 L50 25 L90 45 Z" fill={color} opacity="0.15" />
    <circle cx="50" cy="30" r="18" fill={color} />
    <path d="M20 70 C20 50 80 50 80 70 V80 H20 V70Z" fill={color} />
    <path d="M42 60 L50 55 L58 60 L55 68 L45 68 Z" fill="white" fillOpacity="0.5" />
  </svg>
);

const StaticLogo = ({ size = "w-48 h-48" }) => {
  const rings = [
    { id: 'outer', count: 30, radius: 155, size: 22, offset: 0 },
    { id: 'middle', count: 24, radius: 128, size: 18, offset: 7 },
    { id: 'inner', count: 18, radius: 102, size: 14, offset: 12 }
  ];

  return (
    <div className={`relative ${size} mx-auto flex items-center justify-center`}>
      <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="staticChitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={COLORS.orange} />
            <stop offset="65%" stopColor={COLORS.orange} />
            <stop offset="100%" stopColor={COLORS.green} />
          </linearGradient>
        </defs>
        <g transform="translate(200, 200)">
          {rings.map((ring) => (
            <g key={ring.id}>
              {Array.from({ length: ring.count }).map((_, i) => {
                const angle = (i * 360) / ring.count + ring.offset;
                const normalizedAngle = ((angle % 360) + 360) % 360;
                if (normalizedAngle < 35 || normalizedAngle > 325) return null;

                const x = Math.cos((angle * Math.PI) / 180) * ring.radius;
                const y = Math.sin((angle * Math.PI) / 180) * ring.radius;
                return (
                  <path
                    key={`${ring.id}-${i}`}
                    d={`M 0,-${ring.size} L ${ring.size / 2.2},0 L 0,${ring.size} L -${ring.size / 2.2},0 Z`}
                    fill="url(#staticChitGradient)"
                    style={{ transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)` }}
                  />
                );
              })}
            </g>
          ))}
          <text x="140" y="0" textAnchor="end" dominantBaseline="central" style={{ fontFamily: 'system-ui, sans-serif', letterSpacing: '-1.5px', fontWeight: '900', fontSize: '48px' }}>
            <tspan fill={COLORS.orange}>CHIT</tspan>
            <tspan fill={COLORS.green}>EASE</tspan>
          </text>
        </g>
      </svg>
    </div>
  );
};

const InputField = ({ label, placeholder, type = "text", required = false, icon: Icon, demoValue, demoTrigger, value, onChange, themeColor = COLORS.teal }) => {
  const [internalVal, setInternalVal] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  useEffect(() => {
    if (demoTrigger > 0 && demoValue) {
      setInternalVal(prev => prev ? prev : demoValue);
    }
  }, [demoTrigger, demoValue]);

  const displayValue = value !== undefined ? value : internalVal;
  const handleChange = onChange || ((e) => setInternalVal(e.target.value));
  const actualType = type === 'password' && showPassword ? 'text' : type;

  // focus color mapping based on theme
  const focusBorderColor = themeColor === COLORS.teal ? 'focus:border-[#008f72]' : 'focus:border-[#F58220]';

  return (
    <div className="space-y-1.5 mb-4 text-left">
      <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />}
        <input 
          type={actualType}
          placeholder={placeholder}
          value={displayValue}
          onChange={handleChange}
          className={`w-full bg-slate-50 border border-slate-100 rounded-2xl py-3.5 ${Icon ? 'pl-12' : 'pl-4'} ${type === 'password' ? 'pr-12' : 'pr-4'} text-sm focus:outline-none ${focusBorderColor} transition-colors placeholder:text-slate-300`}
        />
        {type === 'password' && (
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};

const UploadBox = ({ label, icon: Icon = Upload }) => {
  const fileRef = React.useRef();
  const [fileName, setFileName] = useState('');
  return (
    <div className="space-y-1.5 mb-4 text-left">
      <label className="text-[10px] font-bold text-slate-400 uppercase ml-1">{label}</label>
      <div 
        onClick={() => fileRef.current?.click()}
        className="w-full p-5 border-2 border-dashed border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors flex flex-col items-center justify-center gap-2 cursor-pointer rounded-2xl"
      >
        <input type="file" className="hidden" ref={fileRef} onChange={(e) => setFileName(e.target.files[0]?.name)} />
        {fileName ? (
           <CheckCircle2 className="text-[#008f72]" size={24} />
        ) : (
           <Icon className="text-slate-400" size={24} />
        )}
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {fileName ? fileName : "Tap to Upload"}
        </span>
      </div>
    </div>
  );
};

const CheckboxField = ({ label, demoTrigger, themeColor }) => {
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    if (demoTrigger > 0) setChecked(true);
  }, [demoTrigger]);
  return (
    <div className="flex items-start gap-3 mb-4 cursor-pointer" onClick={() => setChecked(!checked)}>
      <input 
        type="checkbox" 
        className="mt-1 w-4 h-4 cursor-pointer" 
        style={{ accentColor: themeColor }}
        checked={checked} 
        onChange={(e) => setChecked(e.target.checked)} 
        onClick={(e) => e.stopPropagation()}
      />
      <p className="text-xs text-slate-600 leading-snug cursor-pointer">{label}</p>
    </div>
  );
};

const StepProgress = ({ current, total, color }) => (
  <div className="flex items-center gap-1 mb-8 w-full">
    {Array.from({ length: total }).map((_, i) => (
      <div 
        key={i} 
        className="h-1.5 flex-1 transition-all duration-300 rounded-full"
        style={{ 
          backgroundColor: i < current ? color : '#f1f5f9',
          opacity: i === current - 1 ? 1 : (i < current ? 0.5 : 1)
        }}
      />
    ))}
  </div>
);

const AuthToggle = ({ mode, setMode, portalType }) => (
  <div className="mb-6 w-full">
    <p className="text-center text-slate-500 text-[15px] mb-4 font-medium">
      Access your {portalType} Portal.
    </p>
    <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
      <button
        className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
          mode === 'login' 
            ? 'bg-white text-slate-800 shadow-sm border border-slate-200/50' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
        onClick={() => setMode('login')}
      >
        Login
      </button>
      <button
        className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
          mode === 'register' 
            ? 'bg-white text-slate-800 shadow-sm border border-slate-200/50' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
        onClick={() => setMode('register')}
      >
        Register
      </button>
    </div>
  </div>
);

const RoleSelection = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState('roleSelection');
  const [authMode, setAuthMode] = useState('login'); 
  
  // Member Registration State
  const [memberPhase, setMemberPhase] = useState('signup'); 
  const [memberStep, setMemberStep] = useState(1);
  
  // Foreman Registration State
  const [foremanPhase, setForemanPhase] = useState('signup');
  const [foremanStep, setForemanStep] = useState(1);
  
  // Shared Registration Credentials
  const [regEmail, setRegEmail] = useState('');
  const [regPwd, setRegPwd] = useState('');
  
  // Demo Trigger & UI
  const [demoTrigger, setDemoTrigger] = useState(0);
  const [showDemoSelector, setShowDemoSelector] = useState(false);
  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPwd, setLoginPwd] = useState('');

  // Firebase Auth State
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);

  const resetToRoles = () => {
    setCurrentPage('roleSelection');
    setMemberPhase('signup');
    setForemanPhase('signup');
    setMemberStep(1);
    setForemanStep(1);
    setAuthMode('login');
    setDemoTrigger(0);
    setShowDemoSelector(false);
    setLoginEmail('');
    setLoginPwd('');
    setRegEmail('');
    setRegPwd('');
  };

  const handleSelectDemo = (key, type) => {
    setShowDemoSelector(false);
    if (authMode === 'login') {
      const data = type === 'member' ? DEMO_PROFILES[key] : FOREMAN_PROFILES[key];
      setLoginEmail(data.email);
      setLoginPwd(data.pinSig + 'securePwd!');
    }
  };


  const proceedToRole = async (role) => {
    const isDemo = localStorage.getItem('isDemo') === 'true';
    if (isDemo) {
      // For demo users, we want them to SEE the KYC forms, but not have to authenticate!
      if (role === 'member') {
        setCurrentPage('memberPortal');
        setMemberPhase('kyc');
        setAuthMode('register');
      } else {
        setCurrentPage('foremanPortal');
        setForemanPhase('kyc');
        setAuthMode('register');
      }
      return;
    }

    if (auth.currentUser) {
      // User is authenticated via AuthFlow, skip local signup/verify and go directly to KYC
      if (role === 'member') {
        setCurrentPage('memberPortal');
        setMemberPhase('kyc');
        setAuthMode('register');
      } else {
        setCurrentPage('foremanPortal');
        setForemanPhase('kyc');
        setAuthMode('register');
      }
    } else {
      // Fallback if not authenticated
      setCurrentPage(role === 'member' ? 'memberPortal' : 'foremanPortal');
    }
  };


  // --- FIREBASE AUTH LOGIC ---
  const handleRegister = async (role) => {
    setIsAuthLoading(true);
    setAuthError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, regEmail, regPwd);
      await sendEmailVerification(userCredential.user);
      
      if(role === 'member') setMemberPhase('verify');
      else setForemanPhase('verify');
    } catch (err) {
      setAuthError(err.message.replace("Firebase: ", ""));
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleVerifyEmail = async (role) => {
    setIsAuthLoading(true);
    setAuthError('');
    try {
      if(auth.currentUser) {
        await auth.currentUser.reload();
        if (auth.currentUser.emailVerified) {
          if(role === 'member') setMemberPhase('kyc');
          else setForemanPhase('kyc');
        } else {
          setAuthError("Email not verified yet. Please check your inbox.");
        }
      } else {
        setAuthError("User session lost. Please log in again.");
      }
    } catch (err) {
      setAuthError("Error verifying email.");
    } finally {
      setIsAuthLoading(false);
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

  const handleLogin = async (role) => {
    setIsAuthLoading(true);
    setAuthError('');

    // DEVELOPER BYPASS for Phone Login
    const cleanPhone = loginEmail.replace(/\s+/g, '');
    if (cleanPhone === '+917827239007' || cleanPhone === '+910000000000') {
      setTimeout(async () => {
        try {
          if (!auth.currentUser) {
            // Need a valid session for Firestore bypass
            const { signInAnonymously } = await import('firebase/auth');
            await signInAnonymously(auth);
          }
          setConfirmationResult({
            confirm: async (code) => {
              if (code === '123456') return { user: auth.currentUser };
              throw new Error("Invalid OTP code.");
            }
          });
          setShowOtpInput(true);
        } catch(e) {
           setAuthError(e.message);
        } finally {
          setIsAuthLoading(false);
        }
      }, 800);
      return;
    }

    try {
      if (loginEmail.includes('@')) {
        const userCredential = await signInWithEmailAndPassword(auth, loginEmail, loginPwd);
        localStorage.removeItem('isDemo');
        if (!userCredential.user.emailVerified) {
          setAuthError("Please verify your email before logging in.");
        } else {
          navigate(role === 'member' ? '/member/dashboard' : '/foreman/dashboard');
        }
      } else {
        setupRecaptcha();
        const appVerifier = window.recaptchaVerifier;
        const confirmation = await signInWithPhoneNumber(auth, loginEmail, appVerifier);
        localStorage.removeItem('isDemo');
        setConfirmationResult(confirmation);
        setShowOtpInput(true);
      }
    } catch (err) {
      setAuthError(err.message.replace("Firebase: ", ""));
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleVerifyOTP = async (role) => {
    setIsAuthLoading(true);
    setAuthError('');
    try {
      await confirmationResult.confirm(otpCode);
      navigate(role === 'member' ? '/member/dashboard' : '/foreman/dashboard');
    } catch (err) {
      setAuthError("Invalid OTP code.");
    } finally {
      setIsAuthLoading(false);
    }
  };

  const renderOtpInput = (role, themeColor) => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 flex flex-col relative w-full">
      <h2 className="text-2xl font-black text-slate-800 mb-2">Verify Phone</h2>
      <p className="text-sm text-slate-500 mb-6">Enter the 6-digit code sent to {loginEmail}</p>
      
      {authError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left">
          <AlertCircle size={14} /> {authError}
        </div>
      )}

      <div className="flex justify-center gap-2 mb-6">
        <input 
          type="text" maxLength="6"
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-5 text-center text-2xl font-black tracking-[0.5em] focus:outline-none"
          style={{ borderColor: otpCode ? themeColor : undefined }}
          placeholder="000000"
          value={otpCode}
          onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
        />
      </div>

      <div className="mt-auto flex flex-col gap-3 relative">
        <button 
          onClick={() => handleVerifyOTP(role)} disabled={isAuthLoading}
          className="w-full py-4 text-white rounded-2xl font-bold shadow-lg"
          style={{ backgroundColor: themeColor }}
        >
          {isAuthLoading ? "Verifying..." : "Confirm & Enter Dashboard"}
        </button>
        <button 
          onClick={() => { setShowOtpInput(false); setOtpCode(''); setAuthError(''); }}
          className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4 hover:text-slate-600 transition-colors pb-4"
        >
          Back to Login
        </button>
      </div>
    </div>
  );

  // --- MEMBER PORTAL VIEWS ---
  const renderMemberLogin = () => (
    showOtpInput ? renderOtpInput('member', COLORS.teal) :
    <div key="member-login" className="animate-fluid flex-1 flex flex-col relative w-full">
      <h2 className="text-2xl font-black text-slate-800 mb-6">Welcome Back</h2>
      
      {authError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left">
          <AlertCircle size={14} /> {authError}
        </div>
      )}

      <InputField 
        label="Email or Mobile Number" 
        placeholder="Enter registered details" 
        icon={Mail}
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
        themeColor={COLORS.teal}
        required 
      />
      <InputField 
        label="Password" 
        placeholder="••••••••" 
        type="password" 
        icon={Lock}
        value={loginPwd}
        onChange={(e) => setLoginPwd(e.target.value)}
        themeColor={COLORS.teal}
        required 
      />
      
      <div className="text-right mb-6 -mt-2">
        <button className="text-[10px] font-black text-[#008f72] uppercase tracking-widest hover:text-teal-700 transition-colors">
          Forgot Password?
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-3 relative">
        <div id="recaptcha-container"></div>
        <button 
          onClick={() => handleLogin('member')}
          disabled={isAuthLoading}
          className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
        >
          {isAuthLoading ? "Please wait..." : "Secure Sign In"} {!isAuthLoading && <ArrowRight size={18} />}
        </button>

        {/* Access/Demo Options */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-4 relative pb-4">
          {showDemoSelector && (
            <div className="absolute bottom-[40px] left-0 w-[200px] bg-white border border-slate-200 rounded-xl shadow-xl p-1 z-10 animate-in fade-in slide-in-from-bottom-2">
              <p className="text-[9px] font-bold text-slate-400 uppercase ml-2 mb-1 mt-1">Select Profile</p>
              {Object.entries(DEMO_PROFILES).map(([key, profile]) => (
                <button 
                  key={key}
                  onClick={() => handleSelectDemo(key, 'member')}
                  className="w-full text-left px-3 py-2 hover:bg-teal-50 rounded-lg text-xs font-bold text-slate-700 transition-colors"
                >
                  {profile.name}
                </button>
              ))}
            </div>
          )}

          <button 
            onClick={() => setShowDemoSelector(!showDemoSelector)}
            className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
          >
            <User size={12} /> Profiles
          </button>
          
          <div className="w-1 h-1 rounded-full bg-slate-200"></div>

          <button 
            onClick={() => navigate('/member/dashboard')}
            className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
          >
            <EyeIcon size={12} /> Guest Mode
          </button>
        </div>
      </div>
    </div>
  );

  const renderMemberRegistration = () => {
    if (memberPhase === 'signup') {
      return (
        <div className="flex-1 flex flex-col animate-fluid w-full">
          <h2 className="text-2xl font-black text-slate-800 mb-2">Create Account</h2>
          <p className="text-sm text-slate-500 mb-6">Register securely using your email address.</p>
          
          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left">
              <AlertCircle size={14} /> {authError}
            </div>
          )}

          <InputField icon={Mail} label="Email Address" placeholder="you@example.com" value={regEmail} onChange={(e)=>setRegEmail(e.target.value)} themeColor={COLORS.teal} />
          <InputField icon={Lock} label="Create Password" placeholder="••••••••" type="password" value={regPwd} onChange={(e)=>setRegPwd(e.target.value)} themeColor={COLORS.teal} />
          <div className="mt-auto pt-6 flex flex-col gap-3 pb-4">
            <button 
              onClick={() => handleRegister('member')} 
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Please wait..." : "Register & Verify Email"} {!isAuthLoading && <ArrowRight size={18} />}
            </button>
          </div>
        </div>
      );
    }

    if (memberPhase === 'verify') {
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-4 flex-1 flex flex-col justify-center w-full pb-4">
          <div className="w-16 h-16 bg-teal-50 text-[#008f72] rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail size={32} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Verify Email</h2>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            We've sent a verification link to <br/><span className="font-bold text-slate-800">{regEmail || 'your email'}</span>.<br/> Please verify to continue to KYC.
          </p>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left mx-auto">
              <AlertCircle size={14} /> {authError}
            </div>
          )}

          <div className="space-y-3 w-full">
            <button 
              onClick={() => handleVerifyEmail('member')} 
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Checking..." : "I've Verified My Email"}
            </button>
            <button 
              onClick={() => { try { sendEmailVerification(getAuth().currentUser); } catch(e){} }}
              className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
            >
              <RefreshCw size={16} /> Resend Link
            </button>
          </div>
        </div>
      );
    }

    if (memberPhase === 'kyc') {
      return (
        <div className="flex-1 flex flex-col relative w-full">
          <div className="mb-4 text-center">
            <p className="text-[10px] font-black text-[#F58220] uppercase tracking-widest bg-orange-50 py-1.5 rounded-lg border border-orange-100">Email Verified. Complete KYC setup.</p>
          </div>
          <StepProgress current={memberStep} total={7} color={COLORS.teal} />

          <div key={`member-step-${memberStep}`} className="flex-1 animate-fluid pb-6 w-full">
            {memberStep === 1 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Basic Details</h2>
                <InputField icon={User} label="Full Name" placeholder="As per official ID" required demoValue={DEFAULT_DEMO_DATA.name} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Calendar} label="Date of Birth" type="date" demoValue={DEFAULT_DEMO_DATA.dob} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Users} label="Gender" placeholder="Male / Female / Other" required demoValue={DEFAULT_DEMO_DATA.gender} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Heart} label="Marital Status" placeholder="Single / Married" demoValue={DEFAULT_DEMO_DATA.marital} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Globe} label="Nationality" placeholder="e.g. Indian" demoValue={DEFAULT_DEMO_DATA.nationality} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}

            {memberStep === 2 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Contact Info</h2>
                <InputField icon={Smartphone} label="Mobile Number" placeholder="+91" type="tel" required demoValue={DEFAULT_DEMO_DATA.mobile} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Mail} label="Email Address" placeholder="you@example.com" type="email" required demoValue={regEmail || DEFAULT_DEMO_DATA.email} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={PhoneCall} label="Alternate Contact" placeholder="+91 (Optional)" type="tel" demoValue={DEFAULT_DEMO_DATA.altMobile} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}

            {memberStep === 3 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Address</h2>
                <InputField icon={MapPin} label="Street Address" placeholder="House No, Building, Street" demoValue={DEFAULT_DEMO_DATA.street} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Building} label="City/Town" placeholder="City" demoValue={DEFAULT_DEMO_DATA.city} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Map} label="District" placeholder="District" demoValue={DEFAULT_DEMO_DATA.district} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Map} label="State" placeholder="State" demoValue={DEFAULT_DEMO_DATA.state} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Hash} label="PIN Code" placeholder="XXXXXX" type="number" demoValue={DEFAULT_DEMO_DATA.pin} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}

            {memberStep === 4 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Identity & KYC</h2>
                <InputField icon={CreditCard} label="ID Proof Type" placeholder="Aadhaar / PAN / Voter ID" demoValue={DEFAULT_DEMO_DATA.idType} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Hash} label="ID Number" placeholder="Enter ID Number" demoValue={DEFAULT_DEMO_DATA.idNum} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <UploadBox label="Upload ID Front" />
                <UploadBox label="Upload ID Back" />
                <UploadBox label="Selfie Verification (Liveness)" icon={Camera} />
              </div>
            )}

            {memberStep === 5 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Employment</h2>
                <InputField icon={Briefcase} label="Occupation" placeholder="Salaried / Business / Self-Employed" demoValue={DEFAULT_DEMO_DATA.occupation} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Building} label="Company/Business Name" placeholder="Optional" demoValue={DEFAULT_DEMO_DATA.company} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Badge} label="Designation" placeholder="Optional" demoValue={DEFAULT_DEMO_DATA.designation} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={IndianRupee} label="Annual Income" placeholder="e.g. 5,000,000" type="number" demoValue={DEFAULT_DEMO_DATA.income} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}

            {memberStep === 6 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Emergency Contact</h2>
                <InputField icon={UserCheck} label="Contact Name" placeholder="Full Name" demoValue={DEFAULT_DEMO_DATA.emName} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Users} label="Relationship" placeholder="e.g. Spouse, Parent" demoValue={DEFAULT_DEMO_DATA.emRel} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Smartphone} label="Mobile Number" placeholder="+91" type="tel" demoValue={DEFAULT_DEMO_DATA.emMobile} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={MapPin} label="Address" placeholder="Emergency Contact Address" demoValue={DEFAULT_DEMO_DATA.emAddress} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}

            {memberStep === 7 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Consent & Sign</h2>
                <div className="bg-slate-50 p-4 border border-slate-200 mb-6 rounded-2xl">
                  <CheckboxField label="I accept the Terms & Conditions and declare that the information provided is accurate." demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                  <CheckboxField label="I consent to the processing of my data for KYC and verification purposes." demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                </div>
                <InputField icon={Lock} label="Digital PIN Signature" placeholder="Enter 4-digit PIN" type="password" required demoValue={DEFAULT_DEMO_DATA.pinSig} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
                <InputField icon={Calendar} label="Declaration Date" type="date" demoValue={DEFAULT_DEMO_DATA.date} demoTrigger={demoTrigger} themeColor={COLORS.teal} />
              </div>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3 relative w-full">
            <button 
              onClick={async () => {
                if (memberStep < 7) {
                  setMemberStep(s => s + 1);
                } else {
                  if (auth.currentUser) {
                    setIsAuthLoading(true);
                    try {
                      await createUserProfile(auth.currentUser.uid, { email: auth.currentUser.email });
                      await updateUserRole(auth.currentUser.uid, 'member', 'active');
                      setCurrentPage('success_member'); 
                    } catch(e) {
                      setAuthError(e.message);
                    } finally {
                      setIsAuthLoading(false);
                    }
                  } else {
                    setCurrentPage('success_member'); 
                  }
                }
              }}
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Submitting..." : (memberStep === 7 ? 'Submit Application' : 'Next Step')} <ArrowRight size={18} />
            </button>

            <div className="mt-2 pt-2 border-t border-slate-100 flex justify-center relative">
              <button 
                onClick={() => setDemoTrigger(prev => prev + 1)}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
              >
                <RefreshCw size={12} /> Auto-fill Empty Fields
              </button>
            </div>
          </div>
        </div>
      );
    }
  };


  // --- FOREMAN PORTAL VIEWS ---
  const renderForemanLogin = () => (
    showOtpInput ? renderOtpInput('foreman', COLORS.orange) :
    <div key="foreman-login" className="animate-fluid flex-1 flex flex-col relative w-full">
      <h2 className="text-2xl font-black text-slate-800 mb-6">Admin Access</h2>
      
      {authError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left">
          <AlertCircle size={14} /> {authError}
        </div>
      )}

      <InputField 
        label="Foreman ID or Email" 
        placeholder="Enter registered details" 
        icon={Mail}
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
        themeColor={COLORS.orange}
        required 
      />
      <InputField 
        label="Security Password" 
        placeholder="••••••••" 
        type="password" 
        icon={Lock}
        value={loginPwd}
        onChange={(e) => setLoginPwd(e.target.value)}
        themeColor={COLORS.orange}
        required 
      />
      
      <div className="text-right mb-6 -mt-2">
        <button className="text-[10px] font-black text-[#F58220] uppercase tracking-widest hover:text-orange-700 transition-colors">
          Forgot Password?
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-3 relative">
        <div id="recaptcha-container"></div>
        <button 
          onClick={() => handleLogin('foreman')}
          disabled={isAuthLoading}
          className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
        >
          {isAuthLoading ? "Please wait..." : "Secure Sign In"} {!isAuthLoading && <ArrowRight size={18} />}
        </button>

        {/* Access/Demo Options */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-4 relative pb-4">
          {showDemoSelector && (
            <div className="absolute bottom-[40px] left-0 w-[200px] bg-white border border-slate-200 rounded-xl shadow-xl p-1 z-10 animate-in fade-in slide-in-from-bottom-2">
              <p className="text-[9px] font-bold text-slate-400 uppercase ml-2 mb-1 mt-1">Select Profile</p>
              {Object.entries(FOREMAN_PROFILES).map(([key, profile]) => (
                <button 
                  key={key}
                  onClick={() => handleSelectDemo(key, 'foreman')}
                  className="w-full text-left px-3 py-2 hover:bg-orange-50 rounded-lg text-xs font-bold text-slate-700 transition-colors"
                >
                  {profile.name}
                </button>
              ))}
            </div>
          )}

          <button 
            onClick={() => setShowDemoSelector(!showDemoSelector)}
            className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
          >
            <User size={12} /> Profiles
          </button>
          
          <div className="w-1 h-1 rounded-full bg-slate-200"></div>

          <button 
            onClick={() => navigate('/foreman/dashboard')}
            className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
          >
            <EyeIcon size={12} /> Guest Mode
          </button>
        </div>
      </div>
    </div>
  );

  const renderForemanRegistration = () => {
    if (foremanPhase === 'signup') {
      return (
        <div className="flex-1 flex flex-col animate-fluid w-full">
          <h2 className="text-2xl font-black text-slate-800 mb-2">Create Enterprise</h2>
          <p className="text-sm text-slate-500 mb-6">Register securely using your official enterprise email.</p>
          
          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left">
              <AlertCircle size={14} /> {authError}
            </div>
          )}

          <InputField icon={Mail} label="Official Email Address" placeholder="admin@enterprise.com" value={regEmail} onChange={(e)=>setRegEmail(e.target.value)} themeColor={COLORS.orange} />
          <InputField icon={Lock} label="Create Security Password" placeholder="••••••••" type="password" value={regPwd} onChange={(e)=>setRegPwd(e.target.value)} themeColor={COLORS.orange} />
          <div className="mt-auto pt-6 flex flex-col gap-3 pb-4">
            <button 
              onClick={() => handleRegister('foreman')} 
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Please wait..." : "Register & Verify Email"} {!isAuthLoading && <ArrowRight size={18} />}
            </button>
          </div>
        </div>
      );
    }

    if (foremanPhase === 'verify') {
      return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center py-4 flex-1 flex flex-col justify-center w-full pb-4">
          <div className="w-16 h-16 bg-orange-50 text-[#F58220] rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail size={32} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">Verify Email</h2>
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            We've sent a verification link to <br/><span className="font-bold text-slate-800">{regEmail || 'your email'}</span>.<br/> Please verify to continue to KYC.
          </p>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2 text-left mx-auto">
              <AlertCircle size={14} /> {authError}
            </div>
          )}

          <div className="space-y-3 w-full">
            <button 
              onClick={() => handleVerifyEmail('foreman')} 
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Checking..." : "I've Verified My Email"}
            </button>
            <button 
              onClick={() => { try { sendEmailVerification(getAuth().currentUser); } catch(e){} }}
              className="w-full py-4 bg-slate-50 text-slate-500 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors"
            >
              <RefreshCw size={16} /> Resend Link
            </button>
          </div>
        </div>
      );
    }

    if (foremanPhase === 'kyc') {
      return (
        <div className="flex-1 flex flex-col relative w-full">
          <div className="mb-4 text-center">
            <p className="text-[10px] font-black text-[#F58220] uppercase tracking-widest bg-orange-50 py-1.5 rounded-lg border border-orange-100">Email Verified. Complete Enterprise Setup.</p>
          </div>
          <StepProgress current={foremanStep} total={12} color={COLORS.orange} />

          <div key={`foreman-step-${foremanStep}`} className="flex-1 animate-fluid pb-6 w-full">
            {foremanStep === 1 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Company Profile</h2>
                <InputField icon={Building} label="Company Name" placeholder="Registered Entity Name" required demoValue={DEFAULT_FOREMAN_DATA.companyName} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Hash} label="Registration Number" placeholder="CIN / LLPIN" demoValue={DEFAULT_FOREMAN_DATA.regNo} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Briefcase} label="Company Category" placeholder="e.g. Private Limited" demoValue={DEFAULT_FOREMAN_DATA.category} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <UploadBox label="Upload Registration Certificate" icon={FileText} />
              </div>
            )}
            {foremanStep === 2 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Office Details</h2>
                <InputField icon={MapPin} label="Registered Office Address" placeholder="Full Address" demoValue={DEFAULT_FOREMAN_DATA.officeAddress} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Building} label="City & PIN Code" placeholder="City, PIN" demoValue={DEFAULT_FOREMAN_DATA.cityPin} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={MapPin} label="Branch Address (Optional)" placeholder="Secondary Location" demoValue={DEFAULT_FOREMAN_DATA.branchAddress} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Hash} label="Number of Branches" placeholder="e.g. 2" type="number" demoValue={DEFAULT_FOREMAN_DATA.numBranches} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
            {foremanStep === 3 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Office Contact</h2>
                <InputField icon={PhoneCall} label="Office Phone" placeholder="Landline or Official" type="tel" required demoValue={DEFAULT_FOREMAN_DATA.officePhone} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Mail} label="Office Email" placeholder="contact@company.com" type="email" required demoValue={regEmail || DEFAULT_FOREMAN_DATA.officeEmail} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
            {foremanStep === 4 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Foreman Details</h2>
                <InputField icon={User} label="Full Name" placeholder="Director / Partner" required demoValue={DEFAULT_FOREMAN_DATA.foremanName} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Calendar} label="Date of Birth" type="date" demoValue={DEFAULT_FOREMAN_DATA.dob} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Badge} label="Qualification" placeholder="e.g. B.Com, MBA" demoValue={DEFAULT_FOREMAN_DATA.qualification} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={CreditCard} label="PAN Number" placeholder="ABCDE1234F" demoValue={DEFAULT_FOREMAN_DATA.pan} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <UploadBox label="Upload PAN Document" icon={FileText} />
              </div>
            )}
            {foremanStep === 5 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Experience</h2>
                <InputField icon={Calendar} label="Years of Experience" placeholder="In sector" type="number" demoValue={DEFAULT_FOREMAN_DATA.experience} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Briefcase} label="Number of Chits Managed" placeholder="Past count" type="number" demoValue={DEFAULT_FOREMAN_DATA.chitsManaged} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={AlertCircle} label="Previous Violations" placeholder="If any" demoValue={DEFAULT_FOREMAN_DATA.violations} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
            {foremanStep === 6 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Banking Details</h2>
                <InputField icon={Building} label="Bank Name" placeholder="Institution Name" demoValue={DEFAULT_FOREMAN_DATA.bankName} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Hash} label="Bank Account Number" placeholder="Escrow/Current" demoValue={DEFAULT_FOREMAN_DATA.accNum} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Hash} label="IFSC Code" placeholder="IFSC" demoValue={DEFAULT_FOREMAN_DATA.ifsc} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={User} label="Account Holder Name" placeholder="As per records" demoValue={DEFAULT_FOREMAN_DATA.accName} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <UploadBox label="Upload Bank Statement" icon={FileText} />
              </div>
            )}
            {foremanStep === 7 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Financial Security</h2>
                <div className="bg-orange-50/50 p-4 border border-orange-100 mb-6 rounded-2xl">
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">As per the Chit Funds Act, a security deposit equivalent to the chit amount must be placed.</p>
                </div>
                <InputField icon={IndianRupee} label="Security Deposit Amount" placeholder="₹ Amount" type="number" demoValue={DEFAULT_FOREMAN_DATA.securityAmt} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <UploadBox label="Upload Security Proof (FDR)" icon={FileText} />
              </div>
            )}
            {foremanStep === 8 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Audit Details</h2>
                <InputField icon={Building} label="Audit Firm Name" placeholder="Registered CA Firm" demoValue={DEFAULT_FOREMAN_DATA.auditFirm} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={PhoneCall} label="Auditor Contact" placeholder="+91" type="tel" demoValue={DEFAULT_FOREMAN_DATA.auditContact} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Mail} label="Auditor Email" placeholder="auditor@firm.com" type="email" demoValue={DEFAULT_FOREMAN_DATA.auditEmail} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <UploadBox label="Upload Last Audit Report" icon={FileText} />
              </div>
            )}
            {foremanStep === 9 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Operations</h2>
                <InputField icon={Briefcase} label="List of Chit Schemes" placeholder="e.g. 1L, 5L" demoValue={DEFAULT_FOREMAN_DATA.schemes} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Hash} label="Number of Active Chits" placeholder="Current count" type="number" demoValue={DEFAULT_FOREMAN_DATA.activeChits} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Users} label="Total Member Count" placeholder="Active members" type="number" demoValue={DEFAULT_FOREMAN_DATA.memberCount} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
            {foremanStep === 10 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Grievance Officer</h2>
                <InputField icon={UserCheck} label="Officer Name" placeholder="Dedicated Nodal Officer" demoValue={DEFAULT_FOREMAN_DATA.grievanceName} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Smartphone} label="Mobile Number" placeholder="+91" type="tel" demoValue={DEFAULT_FOREMAN_DATA.grievanceMobile} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Mail} label="Email Address" placeholder="grievance@company.com" type="email" demoValue={DEFAULT_FOREMAN_DATA.grievanceEmail} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
            {foremanStep === 11 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">References</h2>
                <div className="mb-6 p-4 border border-slate-200 bg-slate-50/50 rounded-2xl">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-[#F58220] mb-4">Reference 1</h3>
                  <InputField icon={User} label="Name" placeholder="Professional Reference" demoValue={DEFAULT_FOREMAN_DATA.ref1Name} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                  <InputField icon={Briefcase} label="Organization & Designation" placeholder="Company, Role" demoValue={DEFAULT_FOREMAN_DATA.ref1Org} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                  <InputField icon={PhoneCall} label="Contact Info" placeholder="Phone/Email" demoValue={DEFAULT_FOREMAN_DATA.ref1Contact} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                </div>
                <div className="p-4 border border-slate-200 bg-slate-50/50 rounded-2xl">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-[#F58220] mb-4">Reference 2</h3>
                  <InputField icon={User} label="Name" placeholder="Professional Reference" demoValue={DEFAULT_FOREMAN_DATA.ref2Name} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                  <InputField icon={Briefcase} label="Organization & Designation" placeholder="Company, Role" demoValue={DEFAULT_FOREMAN_DATA.ref2Org} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                  <InputField icon={PhoneCall} label="Contact Info" placeholder="Phone/Email" demoValue={DEFAULT_FOREMAN_DATA.ref2Contact} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                </div>
              </div>
            )}
            {foremanStep === 12 && (
              <div>
                <h2 className="text-2xl font-black text-slate-800 mb-6">Legal Consent</h2>
                <div className="bg-slate-50 p-5 border border-slate-200 mb-6 rounded-2xl">
                  <CheckboxField label="I accept the Foreman Terms & Conditions and Chit Act Provisions." demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                  <CheckboxField label="I agree to the Fraud Policy and regulatory data sharing." demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                </div>
                <InputField icon={Lock} label="Digital Signature (Initials)" placeholder="e.g. JD" required demoValue={DEFAULT_FOREMAN_DATA.pinSig} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
                <InputField icon={Calendar} label="Declaration Date" type="date" demoValue={DEFAULT_FOREMAN_DATA.date} demoTrigger={demoTrigger} themeColor={COLORS.orange} />
              </div>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-3 relative w-full">
            <button 
              onClick={async () => {
                if (foremanStep < 12) {
                  setForemanStep(s => s + 1);
                } else {
                  if (auth.currentUser) {
                    setIsAuthLoading(true);
                    try {
                      await createUserProfile(auth.currentUser.uid, { email: auth.currentUser.email });
                      await updateUserRole(auth.currentUser.uid, 'foreman', 'pending');
                      setCurrentPage('success_foreman'); 
                    } catch(e) {
                      setAuthError(e.message);
                    } finally {
                      setIsAuthLoading(false);
                    }
                  } else {
                    setCurrentPage('success_foreman'); 
                  }
                }
              }}
              disabled={isAuthLoading}
              className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
            >
              {isAuthLoading ? "Submitting..." : (foremanStep === 12 ? 'Submit Enterprise Profile' : 'Next Step')} <ArrowRight size={18} />
            </button>

            <div className="mt-2 pt-2 border-t border-slate-100 flex justify-center relative">
              <button 
                onClick={() => setDemoTrigger(prev => prev + 1)}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors flex items-center gap-1"
              >
                <RefreshCw size={12} /> Auto-fill Empty Fields
              </button>
            </div>
          </div>
        </div>
      );
    }
  };


  // --- SHARED UI LOGIC ---

  return (
    <div className="absolute inset-0 z-10 w-full h-full font-sans bg-slate-100 flex items-center justify-center">
      <style>
        {`
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          
          .role-btn { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
          .role-btn:active { transform: scale(0.97); }

          @keyframes slideInFluid {
            0% { transform: translateY(12px) scale(0.98); opacity: 0; }
            100% { transform: translateY(0) scale(1); opacity: 1; }
          }
          .animate-fluid { animation: slideInFluid 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
          
          @keyframes slideIn {
            from { transform: translateY(15px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-in { animation: slideIn 0.3s ease-out forwards; }
        `}
      </style>

      {/* MOBILE FRAME (400x720) */}
      <div className="w-full max-w-[400px] h-[720px] shadow-2xl relative mx-auto overflow-hidden bg-white flex flex-col border border-slate-200">
        
        {/* ROLE SELECTION SCREEN */}
        {currentPage === 'roleSelection' && (
          <div className="flex-1 flex flex-col relative px-6 py-8 overflow-y-auto scrollbar-hide animate-fluid">
            <div className="text-center mb-6 relative">
              <div className="flex flex-col items-center">
                <div className="-mb-4">
                  <StaticLogo size="w-56 h-56" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 px-2">
              <button 
                onClick={() => proceedToRole('member')}
                className="role-btn w-full p-7 flex items-center justify-between text-left group rounded-2xl"
                style={{ backgroundColor: `${COLORS.teal}08`, border: `1px solid ${COLORS.teal}20` }}
              >
                <div className="flex-1 pr-2">
                  <h2 className="text-lg font-black uppercase tracking-tight mb-1" style={{ color: COLORS.green }}>
                    Member Portal
                  </h2>
                  <p className="text-[11px] text-slate-400 font-bold leading-tight">
                    Save, bid, and manage community assets
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-12 shrink-0 opacity-90 group-hover:opacity-100 transition-all">
                    <MemberGroupIcon color={COLORS.teal} />
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all" />
                </div>
              </button>

              <button 
                onClick={() => proceedToRole('foreman')}
                className="role-btn w-full p-7 flex items-center justify-between text-left group rounded-2xl"
                style={{ backgroundColor: `${COLORS.orange}08`, border: `1px solid ${COLORS.orange}20` }}
              >
                <div className="flex-1 pr-2">
                  <h2 className="text-lg font-black uppercase tracking-tight mb-1" style={{ color: COLORS.orange }}>
                    Foreman Portal
                  </h2>
                  <p className="text-[11px] text-slate-400 font-bold leading-tight">
                    Professional enterprise management tools
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-12 shrink-0 opacity-90 group-hover:opacity-100 transition-all">
                    <ForemanAuthorityIcon color={COLORS.orange} />
                  </div>
                  <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            </div>

            <div className="mt-auto pt-8 text-center pb-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">
                Regulatory Compliant Portal
              </p>
              <div className="border-t border-slate-100 pt-4 flex flex-col items-center">
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.3em] mb-1.5 flex items-center gap-1">
                  <ShieldCheck size={12} /> In Compliance With
                </p>
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest px-4">
                  The Chit Funds Act, 1982
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MEMBER PORTAL WRAPPER */}
        {currentPage === 'memberPortal' && (
          <div className="flex-1 flex flex-col relative overflow-hidden bg-white">
            <div className="px-6 py-4 flex items-center border-b border-slate-100">
              <button 
                onClick={() => {
                  if (authMode === 'register' && memberPhase === 'kyc' && memberStep > 1) {
                    setMemberStep(s => s - 1);
                  } else if (authMode === 'register' && memberPhase === 'kyc' && memberStep === 1) {
                    setMemberPhase('verify');
                  } else if (authMode === 'register' && memberPhase === 'verify') {
                    setMemberPhase('signup');
                  } else {
                    resetToRoles();
                  }
                }}
                className="p-2 -ml-2 text-slate-300 hover:text-slate-500 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="flex-1 text-center pr-6 flex items-center justify-center gap-2">
                <ShieldCheck size={14} className="text-[#008f72]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#008f72]">
                  Member Access
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-hide px-6 py-6 flex flex-col items-center justify-start text-center">
              {memberPhase === 'signup' && <AuthToggle mode={authMode} setMode={setAuthMode} portalType="Member" />}
              {authMode === 'login' ? renderMemberLogin() : renderMemberRegistration()}
            </div>
          </div>
        )}

        {/* FOREMAN PORTAL WRAPPER */}
        {currentPage === 'foremanPortal' && (
          <div className="flex-1 flex flex-col relative overflow-hidden bg-white">
            <div className="px-6 py-4 flex items-center border-b border-slate-100">
              <button 
                onClick={() => {
                  if (authMode === 'register' && foremanPhase === 'kyc' && foremanStep > 1) {
                    setForemanStep(s => s - 1);
                  } else if (authMode === 'register' && foremanPhase === 'kyc' && foremanStep === 1) {
                    setForemanPhase('verify');
                  } else if (authMode === 'register' && foremanPhase === 'verify') {
                    setForemanPhase('signup');
                  } else {
                    resetToRoles();
                  }
                }}
                className="p-2 -ml-2 text-slate-300 hover:text-slate-500 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="flex-1 text-center pr-6 flex items-center justify-center gap-2">
                <Scale size={14} className="text-[#F58220]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#F58220]">
                  Enterprise Access
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-hide px-6 py-6 flex flex-col items-center justify-start text-center">
              {foremanPhase === 'signup' && <AuthToggle mode={authMode} setMode={setAuthMode} portalType="Foreman" />}
              {authMode === 'login' ? renderForemanLogin() : renderForemanRegistration()}
            </div>
          </div>
        )}

        {/* SUCCESS SCREENS */}
        {currentPage === 'success_member' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white animate-in fade-in scale-in duration-500">
            <div className="w-20 h-20 bg-teal-50 flex items-center justify-center rounded-full mb-6 text-[#008f72]">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">Submitted Successfully</h2>
            <p className="text-sm text-slate-500 font-medium mb-12 leading-relaxed">
              Your KYC application is verified and under review. Operations are monitored under the <span className="font-bold text-slate-800">Chit Funds Act, 1982</span>.
            </p>
            <button 
              onClick={() => navigate('/member/dashboard')}
              className="w-full py-4 bg-[#008f72] text-white rounded-2xl font-bold shadow-lg active:scale-[0.98] transition-all"
            >
              Proceed to Dashboard
            </button>
          </div>
        )}

        {currentPage === 'success_foreman' && (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white animate-in fade-in scale-in duration-500">
            <div className="w-20 h-20 bg-orange-50 flex items-center justify-center rounded-full mb-6 text-[#F58220]">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">Enterprise Registered</h2>
            <p className="text-sm text-slate-500 font-medium mb-12 leading-relaxed">
              Your enterprise KYC is verified and under review. Operations are monitored under the <span className="font-bold text-slate-800">Chit Funds Act, 1982</span>.
              <br/><br/>
              <span className="text-[#F58220] font-bold">Please wait for Admin Verification.</span>
            </p>
            <button 
              onClick={() => navigate('/foreman/dashboard')}
              className="w-full py-4 bg-[#F58220] text-white rounded-2xl font-bold shadow-lg active:scale-[0.98] transition-all"
            >
              Proceed to Dashboard (Demo/Mock)
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default RoleSelection;
