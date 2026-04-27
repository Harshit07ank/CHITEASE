import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const orange = "#F58220";
const brightTeal = "#00dfbd";
const green = "#008f72";

const SplashScreen = () => {
  // Configuration for the radial diamond pattern
  const rings = [
    { id: 'outer', count: 30, radius: 155, size: 22, offset: 0 },
    { id: 'middle', count: 24, radius: 128, size: 18, offset: 7 },
    { id: 'inner', count: 18, radius: 102, size: 14, offset: 12 }
  ];

  const navigate = useNavigate();

  useEffect(() => {
    // Wait for one full 8-second cycle of the logo animation
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 8000); 
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full bg-white absolute inset-0 z-10">
      <style>
        {`
          /* Total Loop: 8 Seconds */
          @keyframes logo-cycle-v2 {
            0%, 25% { opacity: 1; transform: scale(1); }
            31% { opacity: 1; transform: scale(1.4); } 
            35% { opacity: 0; transform: scale(0); }
            43% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1.05); }
            56% { opacity: 1; transform: scale(1); }
            81.25%, 100% { opacity: 1; transform: scale(1); }
          }

          @keyframes diamond-sweep-v2 {
            0%, 25% { 
              opacity: 1; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(1); 
            }
            31% { 
              opacity: 0; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(0); 
            }
            43% { 
              opacity: 0; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(0); 
            }
            50% { 
              opacity: 1; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(1.1); 
            }
            56% { 
              opacity: 1; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(1); 
            }
            81.25%, 100% { 
              opacity: 1; 
              transform: translate(var(--x), var(--y)) rotate(var(--base-angle)) scale(1); 
            }
          }

          .chitease-animate-text {
            animation: logo-cycle-v2 8s infinite ease-in-out;
            transform-origin: center; 
            transform-box: fill-box;
            will-change: transform, opacity;
            animation-fill-mode: both;
          }

          .chitease-animate-diamond {
            animation: diamond-sweep-v2 8s infinite ease-in-out;
            transform-origin: center;
            transform-box: fill-box;
            will-change: transform, opacity;
            animation-fill-mode: both;
          }
        `}
      </style>

      <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="diamondGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={orange} />
              <stop offset="65%" stopColor={orange} />
              <stop offset="100%" stopColor={brightTeal} />
            </linearGradient>

            <linearGradient id="chitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={orange} />
              <stop offset="65%" stopColor={orange} />
              <stop offset="100%" stopColor={brightTeal} />
            </linearGradient>
            
            <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" />
              <feOffset dx="0" dy="1.5" result="offsetblur" />
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.2" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g transform="translate(200, 200)" filter="url(#subtleGlow)">
            {rings.map((ring) => (
              <g key={ring.id}>
                {Array.from({ length: ring.count }).map((_, i) => {
                  const angle = (i * 360) / ring.count + ring.offset;
                  const normalizedAngle = ((angle % 360) + 360) % 360;
                  
                  if (normalizedAngle < 35 || normalizedAngle > 325) return null;

                  const x = Math.cos((angle * Math.PI) / 180) * ring.radius;
                  const y = Math.sin((angle * Math.PI) / 180) * ring.radius;
                  
                  const staggerDelay = (normalizedAngle / 360) * 0.4;

                  return (
                    <path
                      key={`${ring.id}-${i}`}
                      className="chitease-animate-diamond"
                      d={`M 0,-${ring.size} L ${ring.size/2.2},0 L 0,${ring.size} L -${ring.size/2.2},0 Z`}
                      fill="url(#diamondGradient)"
                      style={{
                        '--base-angle': `${angle + 90}deg`,
                        '--x': `${x}px`,
                        '--y': `${y}px`,
                        transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`,
                        animationDelay: `${staggerDelay}s`
                      }}
                    />
                  );
                })}
              </g>
            ))}

            <g className="chitease-animate-text">
              <text
                x="140"
                y="0"
                textAnchor="end"
                dominantBaseline="central"
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  letterSpacing: '-1.5px',
                  fontWeight: '900',
                  fontSize: '48px'
                }}
              >
                <tspan fill="url(#chitGradient)">CHIT</tspan>
                <tspan fill={green}>EASE</tspan>
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default SplashScreen;
