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
    <nav className="fixed bottom-4 left-4 right-4 z-50">
      <div className="max-w-md mx-auto">
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl border border-gray-200/20 shadow-2xl px-4 py-2">
          <div className="flex items-center justify-around">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              
              if (item.isCenter) {
                if (item.path === "/report" && onReportClick) {
                  return (
                    <button 
                      key={item.path}
                      onClick={onReportClick}
                      className="flex items-center justify-center w-12 h-12 -mt-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95"
                    >
                      <Icon className="h-6 w-6" />
                    </button>
                  );
                }
                return (
                  <Link key={item.path} href={item.path}>
                    <button className="flex items-center justify-center w-12 h-12 -mt-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-110 active:scale-95">
                      <Icon className="h-6 w-6" />
                    </button>
                  </Link>
                );
              }
              
              return (
                <Link key={item.path} href={item.path}>
                  <button
                    className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all transform active:scale-95 ${
                      isActive 
                        ? "bg-gray-100 text-blue-600 shadow-md" 
                        : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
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
