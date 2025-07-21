import { useQuery } from "@tanstack/react-query";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  MapPin, 
  Star, 
  Trophy, 
  FileText, 
  CheckCircle, 
  Clock,
  Settings,
  LogOut,
  Edit,
  Camera,
  Award,
  TrendingUp
} from "lucide-react";

// Mock current user ID
const CURRENT_USER_ID = 1;

export default function Profile() {
  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID],
  });

  const { data: userStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID, "stats"],
  });

  const { data: reports, isLoading: isLoadingReports } = useQuery({
    queryKey: ["/api/reports/user", CURRENT_USER_ID],
  });

  if (isLoadingUser || isLoadingStats || isLoadingReports) {
    return (
      <div className="min-h-screen bg-gray-50">
        <TopHUD />
        <div className="max-w-md mx-auto bg-white min-h-screen pb-20">
          <div className="animate-pulse space-y-4 p-4">
            <div className="h-32 bg-gray-200 rounded-lg"></div>
            <div className="h-48 bg-gray-200 rounded-lg"></div>
            <div className="h-32 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
        <BottomNavigation />
      </div>
    );
  }

  const progressPercentage = userStats ? 
    ((userStats.points % 500) / 500) * 100 : 0;

  const achievements = [
    {
      id: 1,
      title: "First Reporter",
      description: "Submitted your first violation report",
      icon: FileText,
      earned: true,
      date: "2024-01-15",
    },
    {
      id: 2,
      title: "Verified Contributor",
      description: "Had 10 reports verified",
      icon: CheckCircle,
      earned: userStats?.verifiedReports >= 10,
      date: userStats?.verifiedReports >= 10 ? "2024-02-20" : null,
    },
    {
      id: 3,
      title: "Top 50 Contributor",
      description: "Reached top 50 in leaderboard",
      icon: Trophy,
      earned: (user?.rank || 999) <= 50,
      date: (user?.rank || 999) <= 50 ? "2024-03-10" : null,
    },
    {
      id: 4,
      title: "Safety Champion",
      description: "Earned 1000+ reward points",
      icon: Award,
      earned: (userStats?.points || 0) >= 1000,
      date: (userStats?.points || 0) >= 1000 ? "2024-03-25" : null,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        {/* Profile Header - Vibrant and Joyful */}
        <section className="bg-gradient-to-br from-emerald-400 via-blue-500 to-purple-600 text-white px-4 py-8 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-white animate-pulse"></div>
            <div className="absolute top-20 right-8 w-8 h-8 rounded-full bg-yellow-300 animate-bounce"></div>
            <div className="absolute bottom-16 left-12 w-12 h-12 rounded-full bg-pink-300"></div>
            <div className="absolute bottom-8 right-16 w-6 h-6 rounded-full bg-white animate-ping"></div>
          </div>
          
          <div className="text-center relative z-10">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 shadow-2xl animate-pulse">
                <img
                  src={user?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                  alt="Profile"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <Button 
                size="sm" 
                className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white hover:scale-110 transition-transform p-0 shadow-lg"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <h1 className="text-2xl font-bold mb-2 text-white drop-shadow-lg">{user?.name}</h1>
            <p className="text-white/90 text-sm flex items-center justify-center mb-4">
              <MapPin className="h-4 w-4 mr-1" />
              {user?.location}
            </p>
            
            {/* Animated Stats Cards */}
            <div className="flex justify-center space-x-3 mt-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 transform hover:scale-105 transition-all duration-300 shadow-lg">
                <div className="text-xl font-bold text-white">{userStats?.points || 0}</div>
                <div className="text-xs text-white/80">Points</div>
              </div>
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl px-4 py-3 transform hover:scale-105 transition-all duration-300 shadow-lg">
                <div className="text-xl font-bold text-white">#{user?.rank || 0}</div>
                <div className="text-xs text-white/90">Rank</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-3 transform hover:scale-105 transition-all duration-300 shadow-lg">
                <div className="text-xl font-bold text-white">{user?.level || 1}</div>
                <div className="text-xs text-white/80">Level</div>
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 py-6 space-y-6">
          {/* Progress Card - Fun and Vibrant */}
          <div className="bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 rounded-3xl p-4 shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-2 right-2 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
            <div className="absolute bottom-2 left-2 w-6 h-6 bg-yellow-300/30 rounded-full"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-bold text-lg flex items-center mb-4">
                <TrendingUp className="h-6 w-6 mr-2 text-yellow-300" />
                Level Progress
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/90 font-semibold">Level {user?.level || 1}</span>
                  <span className="text-white/90 font-semibold">Level {(user?.level || 1) + 1}</span>
                </div>
                <div className="bg-white/20 rounded-full h-4 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-white/80">
                  <span>{userStats?.points || 0} points</span>
                  <span>{userStats?.pointsToNextLevel || 500} to next level</span>
                </div>
              </div>
            </div>
          </div>

          {/* Statistics - Colorful and Playful */}
          <div className="bg-gradient-to-br from-blue-400 via-cyan-500 to-teal-500 rounded-3xl p-4 shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 bg-yellow-300/40 rounded-full animate-bounce"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-bold text-lg flex items-center mb-4">
                <FileText className="h-6 w-6 mr-2 text-yellow-300" />
                Reporting Statistics
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 bg-white/20 backdrop-blur-sm rounded-2xl hover:bg-white/30 transition-all">
                  <div className="text-2xl font-bold text-white">{userStats?.totalReports || 0}</div>
                  <div className="text-xs text-white/80">Total Reports</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl hover:scale-105 transition-transform shadow-lg">
                  <div className="text-2xl font-bold text-white">{userStats?.verifiedReports || 0}</div>
                  <div className="text-xs text-white/90">Verified</div>
                </div>
                <div className="text-center p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl hover:scale-105 transition-transform shadow-lg">
                  <div className="text-2xl font-bold text-white">{userStats?.pendingReports || 0}</div>
                  <div className="text-xs text-white/90">Pending</div>
                </div>
                <div className="text-center p-3 bg-white/20 backdrop-blur-sm rounded-2xl hover:bg-white/30 transition-all">
                  <div className="text-2xl font-bold text-white">
                    {userStats?.verifiedReports ? Math.round((userStats.verifiedReports / userStats.totalReports) * 100) : 0}%
                  </div>
                  <div className="text-xs text-white/80">Success Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements - Golden and Celebrative */}
          <div className="bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 rounded-3xl p-4 shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
            <div className="absolute bottom-2 left-4 w-4 h-4 bg-white/30 rounded-full animate-ping"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-bold text-lg flex items-center mb-4">
                <Award className="h-6 w-6 mr-2 text-yellow-200" />
                Achievements
              </h3>
              <div className="space-y-3">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div 
                      key={achievement.id} 
                      className={`flex items-center space-x-3 p-3 rounded-2xl transition-all hover:scale-105 ${
                        achievement.earned ? 'bg-white/30 backdrop-blur-sm border border-white/40' : 'bg-white/10 backdrop-blur-sm border border-white/20'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
                        achievement.earned ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-white/20'
                      }`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-white">{achievement.title}</div>
                        <div className="text-sm text-white/80">{achievement.description}</div>
                        {achievement.earned && achievement.date && (
                          <div className="text-xs text-yellow-200 mt-1">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                      {achievement.earned && (
                        <CheckCircle className="h-6 w-6 text-green-300" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Account Actions - Clean and Modern */}
          <div className="bg-gradient-to-br from-slate-600 via-slate-700 to-gray-800 rounded-3xl p-4 shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-4 right-4 w-12 h-12 bg-white/5 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 bg-blue-400/20 rounded-full -ml-4 -mb-4"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-bold text-lg flex items-center mb-4">
                <Settings className="h-6 w-6 mr-2 text-blue-400" />
                Account
              </h3>
              <div className="space-y-3">
                <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 justify-start">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button className="w-full bg-red-500/80 hover:bg-red-600 text-white border-red-400 justify-start">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          </div>

          {/* Support - Compact and Fun */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-4 shadow-xl">
            <h3 className="font-bold text-white mb-2 flex items-center">
              <span className="text-lg">🚀</span>
              <span className="ml-2">Need Help?</span>
            </h3>
            <p className="text-white/90 text-sm mb-3">
              Contact our support team for assistance with the app or reporting issues.
            </p>
            <Button className="bg-white text-indigo-600 hover:bg-white/90 font-semibold rounded-xl">
              Contact Support
            </Button>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
