import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StartScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 bg-[#F58220] flex items-center justify-center z-30">
      <button 
        onClick={() => navigate('/splash')}
        className="bg-white text-[#00dfbd] font-black text-xl py-4 px-10 rounded-full shadow-[0_10px_25px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2"
      >
        GET STARTED <ArrowRight strokeWidth={3} />
      </button>
    </div>
  );
};

export default StartScreen;
