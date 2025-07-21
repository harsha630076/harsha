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
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            if (item.isCenter) {
              if (item.path === "/report" && onReportClick) {
                return (
                  <button 
                    key={item.path}
                    onClick={onReportClick}
                    className="flex flex-col items-center p-3 -mt-3 bg-police-blue text-white rounded-full shadow-lg hover:bg-police-light transition-all transform hover:scale-105"
                  >
                    <Icon className="h-5 w-5 mb-1" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                );
              }
              return (
                <Link key={item.path} href={item.path}>
                  <button className="flex flex-col items-center p-3 -mt-3 bg-police-blue text-white rounded-full shadow-lg hover:bg-police-light transition-all transform hover:scale-105">
                    <Icon className="h-5 w-5 mb-1" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                </Link>
              );
            }
            
            return (
              <Link key={item.path} href={item.path}>
                <button
                  className={`flex flex-col items-center p-2 transition-colors ${
                    isActive ? "text-police-blue" : "text-gray-400 hover:text-police-blue"
                  }`}
                >
                  <Icon className="h-5 w-5 mb-1" />
                  <span className="text-xs">{item.label}</span>
                </button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
