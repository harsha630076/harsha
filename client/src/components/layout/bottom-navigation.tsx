import { Home, FileText, Camera, Gift, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "@/lib/i18n";

interface BottomNavigationProps {
  onReportClick?: () => void;
  onEvidenceClick?: () => void;
}

export default function BottomNavigation({ onReportClick, onEvidenceClick }: BottomNavigationProps) {
  const [location] = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { path: "/dashboard", icon: Home, label: t('navigation.home') },
    { path: "/view-reports", icon: FileText, label: t('navigation.reports') },
    { path: "/report", icon: Camera, label: t('navigation.report'), isCenter: true },
    { path: "/rewards", icon: Gift, label: t('navigation.rewards') },
    { path: "/profile", icon: User, label: t('navigation.profile') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto relative">
        {/* Responsive CSS for fine-tuning across devices */}
        <style jsx>{`
          /* Base responsive styles using CSS clamp for smooth scaling */
          .nav-icon {
            width: clamp(1.25rem, 5vw, 1.75rem);
            height: clamp(1.25rem, 5vw, 1.75rem);
            margin-bottom: clamp(0.125rem, 0.5vw, 0.25rem);
            transition: all 0.2s ease;
          }
          .nav-text {
            font-size: clamp(0.625rem, 2.5vw, 0.875rem);
            line-height: clamp(0.75rem, 3vw, 1rem);
            transition: all 0.2s ease;
          }
          .nav-button {
            padding-top: clamp(0.375rem, 1.5vw, 0.625rem);
            padding-bottom: clamp(0.375rem, 1.5vw, 0.625rem);
            min-width: 44px;
            min-height: 44px;
          }
          .nav-spacing-normal {
            margin-left: clamp(0.25rem, 1vw, 0.5rem);
            margin-right: clamp(0.25rem, 1vw, 0.5rem);
          }
          .nav-spacing-adjacent {
            margin-left: clamp(2.5rem, 10vw, 3.5rem);
            margin-right: clamp(2.5rem, 10vw, 3.5rem);
          }
          .nav-container {
            padding-left: clamp(1.5rem, 6vw, 2.5rem);
            padding-right: clamp(1.5rem, 6vw, 2.5rem);
            padding-top: clamp(0.75rem, 3vw, 1.25rem);
            padding-bottom: clamp(0.5rem, 2vw, 0.75rem);
          }
          .center-btn {
            width: clamp(3.5rem, 15vw, 4.5rem);
            height: clamp(3.5rem, 15vw, 4.5rem);
            transition: all 0.2s ease;
          }
          .center-icon {
            width: clamp(1.25rem, 6vw, 1.75rem);
            height: clamp(1.25rem, 6vw, 1.75rem);
            transition: all 0.2s ease;
          }

          /* Device-specific fine-tuning with !important to override clamp */
          @media (max-width: 320px) {
            /* Extra small screens (iPhone SE, older Android) */
            .nav-icon { width: 18px !important; height: 18px !important; margin-bottom: 2px !important; }
            .nav-text { font-size: 9px !important; line-height: 11px !important; }
            .center-btn { width: 48px !important; height: 48px !important; }
            .center-icon { width: 16px !important; height: 16px !important; }
            .nav-container { padding-left: 12px !important; padding-right: 12px !important; }
            .nav-spacing-adjacent { margin-left: 32px !important; margin-right: 32px !important; }
            .nav-button { padding-top: 6px !important; padding-bottom: 6px !important; }
          }
          @media (min-width: 321px) and (max-width: 374px) {
            /* Small screens */
            .nav-icon { width: 20px !important; height: 20px !important; margin-bottom: 2px !important; }
            .nav-text { font-size: 10px !important; line-height: 12px !important; }
            .center-btn { width: 54px !important; height: 54px !important; }
            .center-icon { width: 18px !important; height: 18px !important; }
            .nav-button { padding-top: 7px !important; padding-bottom: 7px !important; }
          }
          @media (min-width: 375px) and (max-width: 414px) {
            /* Standard mobile screens (iPhone 6/7/8, iPhone X/11/12) */
            .nav-icon { width: 22px !important; height: 22px !important; margin-bottom: 3px !important; }
            .nav-text { font-size: 11px !important; line-height: 13px !important; }
            .center-btn { width: 60px !important; height: 60px !important; }
            .center-icon { width: 22px !important; height: 22px !important; }
            .nav-button { padding-top: 8px !important; padding-bottom: 8px !important; }
          }
          @media (min-width: 415px) and (max-width: 767px) {
            /* Large mobile screens */
            .nav-icon { width: 24px !important; height: 24px !important; margin-bottom: 3px !important; }
            .nav-text { font-size: 12px !important; line-height: 14px !important; }
            .center-btn { width: 66px !important; height: 66px !important; }
            .center-icon { width: 24px !important; height: 24px !important; }
            .nav-button { padding-top: 9px !important; padding-bottom: 9px !important; }
          }
          @media (min-width: 768px) {
            /* Tablet and larger screens */
            .nav-icon { width: 28px !important; height: 28px !important; margin-bottom: 4px !important; }
            .nav-text { font-size: 14px !important; line-height: 16px !important; }
            .center-btn { width: 72px !important; height: 72px !important; }
            .center-icon { width: 28px !important; height: 28px !important; }
            .nav-container { padding-left: 40px !important; padding-right: 40px !important; }
            .nav-spacing-adjacent { margin-left: 56px !important; margin-right: 56px !important; }
            .nav-button { padding-top: 10px !important; padding-bottom: 10px !important; }
          }
        `}</style>
        {/* Center button elevated above the nav bar - Responsive sizing */}
        <div className="absolute left-1/2 transform -translate-x-1/2 z-10"
             style={{ top: 'clamp(-1.75rem, -4vw, -1.25rem)' }}>
          {navItems.filter(item => item.isCenter).map((item) => {
            const Icon = item.icon;

            const handleCameraClick = () => {
              if (onReportClick) {
                onReportClick();
              } else if (onEvidenceClick) {
                onEvidenceClick();
              }
            };

            return (
              <button
                key={item.path}
                onClick={handleCameraClick}
                className="center-btn flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
                style={{
                  boxShadow: '0 4px 20px rgba(99, 102, 241, 0.3), 0 8px 32px rgba(99, 102, 241, 0.15)'
                }}
              >
                <Icon className="center-icon" />
              </button>
            );
          })}
        </div>
        
        {/* Main navigation bar with smooth curve that encompasses camera button - Responsive */}
        <div
          className="bg-white/95 backdrop-blur-sm relative"
          style={{
            borderRadius: 'clamp(1.5rem, 6vw, 2rem) clamp(1.5rem, 6vw, 2rem) 0 0',
            boxShadow: '0 -8px 32px rgba(0, 0, 0, 0.1), 0 -4px 16px rgba(0, 0, 0, 0.06), 0 -2px 8px rgba(0, 0, 0, 0.04)'
          }}
        >
          {/* Large semi-circular cutout with soft shadow - Responsive */}
          <div
            className="absolute left-1/2 transform -translate-x-1/2 bg-white/95"
            style={{
              top: 'clamp(-2.75rem, -8vw, -2.25rem)',
              width: 'clamp(5.5rem, 18vw, 7rem)',
              height: 'clamp(3.5rem, 12vw, 4.5rem)',
              borderRadius: 'clamp(2.75rem, 9vw, 3.5rem) clamp(2.75rem, 9vw, 3.5rem) 0 0',
              boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.08), 0 -2px 8px rgba(0, 0, 0, 0.04)'
            }}
          ></div>
          
          <div className="nav-container flex items-center justify-between">
            {navItems.filter(item => !item.isCenter).map((item, index) => {
              const Icon = item.icon;
              const isActive = location === item.path;

              // Add extra margin for items adjacent to center button (Reports and Rewards)
              const isAdjacentToCenter = index === 1 || index === 2; // Reports and Rewards positions

              return (
                <Link key={item.path} href={item.path}>
                  <button
                    className={`nav-button flex flex-col items-center transition-all transform active:scale-95 rounded-xl ${
                      isAdjacentToCenter ? 'nav-spacing-adjacent' : 'nav-spacing-normal'
                    } ${
                      isActive
                        ? "text-blue-600"
                        : "text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    <Icon className="nav-icon" />
                    <span className="nav-text font-medium">
                      {item.label}
                    </span>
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
