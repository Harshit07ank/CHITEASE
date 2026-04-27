import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AppContainer from './components/Layout/AppContainer';

import StartScreen from './pages/StartScreen';
import SplashScreen from './pages/SplashScreen';
import Onboarding from './pages/Onboarding';
import AuthFlow from './pages/AuthFlow';
import Landing from './pages/Landing';
import RoleSelection from './pages/RoleSelection';
import MemberDashboard from './pages/MemberDashboard';
import ForemanDashboard from './pages/ForemanDashboard';
import AdminPanel from './pages/AdminPanel';

const ForemanAuth = () => <div className="p-8 flex flex-col items-center justify-center h-full"><h1 className="text-2xl font-bold mb-4 text-brand-teal-600">Foreman Auth</h1><Link className="px-4 py-2 bg-brand-teal-500 text-white rounded-md" to="/foreman/dashboard">Login as Foreman</Link></div>;
const MemberAuth = () => <div className="p-8 flex flex-col items-center justify-center h-full"><h1 className="text-2xl font-bold mb-4 text-brand-orange-600">Member Auth</h1><Link className="px-4 py-2 bg-brand-orange-500 text-white rounded-md" to="/member/dashboard">Login as Member</Link></div>;




function App() {
  return (
    <Router>
      <AppContainer>
        <Routes>
          <Route path="/" element={<StartScreen />} />
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/login" element={<AuthFlow />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/roles" element={<RoleSelection />} />
          <Route path="/foreman/auth" element={<ForemanAuth />} />
          <Route path="/member/auth" element={<MemberAuth />} />
          <Route path="/foreman/dashboard" element={<ForemanDashboard />} />
          <Route path="/member/dashboard" element={<MemberDashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </AppContainer>
    </Router>
  );
}

export default App;
