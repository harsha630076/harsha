import { useEffect } from 'react';
import { useLocation } from 'wouter';

export default function Splash() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation('/login');
    }, 2500);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="text-center space-y-8 animate-fade-in">
        {/* App Logo/Icon */}
        <div className="relative">
          <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-2xl">
            <svg 
              className="w-12 h-12 text-blue-600" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"/>
              <path d="M12 10C13.1 10 14 10.9 14 12S13.1 14 12 14 10 13.1 10 12 10.9 10 12 10Z"/>
            </svg>
          </div>
          {/* Pulse animation rings */}
          <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full border-2 border-white/30 animate-ping"></div>
          <div className="absolute inset-0 w-32 h-32 mx-auto -mt-4 -ml-4 rounded-full border border-white/20 animate-pulse"></div>
        </div>

        {/* App Name */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            iPolice
          </h1>
          <p className="text-lg text-blue-100 max-w-sm mx-auto leading-tight">
            Revolutionizing Traffic Management in Bengaluru
          </p>
        </div>

        {/* Loading Spinner */}
        <div className="flex justify-center">
          <div className="w-8 h-8 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>

        {/* Tagline */}
        <p className="text-sm text-blue-200/80">
          Empowering Citizens • Building Safer Communities
        </p>
      </div>
    </div>
  );
}