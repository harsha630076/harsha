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
                  className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 active:scale-95 border-4 border-white"
                >
                  <Icon className="h-7 w-7" />
                </button>
              );
            }
            return (
              <Link key={item.path} href={item.path}>
                <button className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 active:scale-95 border-4 border-white">
                  <Icon className="h-7 w-7" />
                </button>
              </Link>
            );
          })}
        </div>
        
        {/* Main navigation bar with curve */}
        <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-lg relative">
          {/* Curve cutout for center button */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-20 h-8 bg-white/95 rounded-t-full"></div>
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-24 h-4 bg-gray-50 rounded-t-full"></div>
          
          <div className="flex items-center justify-around px-4 py-3 pt-6">
            {navItems.filter(item => !item.isCenter).map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              return (
                <Link key={item.path} href={item.path}>
                  <button
                    className={`flex flex-col items-center transition-all transform active:scale-95 px-3 py-2 rounded-xl ${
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
