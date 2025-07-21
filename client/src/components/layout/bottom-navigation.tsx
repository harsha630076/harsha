import { Home, FileText, Camera, Gift, User } from "lucide-react";
import { Link, useLocation } from "wouter";

interface BottomNavigationProps {
  onReportClick?: () => void;
}

export default function BottomNavigation({ onReportClick }: BottomNavigationProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/view-reports", icon: FileText, label: "Reports" },
    { path: "/report", icon: Camera, label: "Report", isCenter: true },
    { path: "/rewards", icon: Gift, label: "Rewards" },
    { path: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto relative">
        {/* Center button elevated above the nav bar */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 z-10">
          {navItems.filter(item => item.isCenter).map((item) => {
            const Icon = item.icon;
            
            if (item.path === "/report" && onReportClick) {
              return (
                <button 
                  key={item.path}
                  onClick={onReportClick}
                  className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
                  style={{
                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3), 0 8px 32px rgba(99, 102, 241, 0.15)'
                  }}
                >
                  <Icon className="h-6 w-6" />
                </button>
              );
            }
            return (
              <Link key={item.path} href={item.path}>
                <button 
                  className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
                  style={{
                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3), 0 8px 32px rgba(99, 102, 241, 0.15)'
                  }}
                >
                  <Icon className="h-6 w-6" />
                </button>
              </Link>
            );
          })}
        </div>
        
        {/* Main navigation bar with smooth curve */}
        <div className="bg-white/95 backdrop-blur-sm shadow-lg relative">
          {/* Semi-circular cutout with stroke for center button */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-16">
            <svg width="80" height="64" viewBox="0 0 80 64" className="absolute top-0">
              <path
                d="M 0,64 Q 0,32 20,16 Q 40,0 40,0 Q 40,0 60,16 Q 80,32 80,64 Z"
                fill="rgba(255, 255, 255, 0.95)"
                stroke="none"
              />
              <path
                d="M 8,64 Q 8,40 24,24 Q 40,8 40,8 Q 40,8 56,24 Q 72,40 72,64"
                fill="none"
                stroke="rgba(229, 231, 235, 0.5)"
                strokeWidth="1"
              />
            </svg>
          </div>
          
          <div className="flex items-center justify-between px-8 py-2 pt-4">
            {navItems.filter(item => !item.isCenter).map((item, index) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              // Add extra margin for items adjacent to center button (Reports and Rewards)
              const isAdjacentToCenter = index === 1 || index === 2; // Reports and Rewards positions
              
              return (
                <Link key={item.path} href={item.path}>
                  <button
                    className={`flex flex-col items-center transition-all transform active:scale-95 py-2 rounded-xl ${
                      isAdjacentToCenter ? 'mx-4' : 'mx-2'
                    } ${
                      isActive 
                        ? "text-blue-600" 
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <Icon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
