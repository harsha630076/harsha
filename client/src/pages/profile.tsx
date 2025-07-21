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
  TrendingUp,
  Shield
} from "lucide-react";
import type { User as UserType, Report } from "@shared/schema";

// Mock current user ID
const CURRENT_USER_ID = 1;

type UserStats = {
  totalReports: number;
  verifiedReports: number;
  pendingReports: number;
  points: number;
  rank: number;
  level: number;
  pointsToNextLevel: number;
};

export default function Profile() {
  const { data: user, isLoading: isLoadingUser } = useQuery<UserType>({
    queryKey: ["/api/users", CURRENT_USER_ID],
  });

  const { data: userStats, isLoading: isLoadingStats } = useQuery<UserStats>({
    queryKey: ["/api/users", CURRENT_USER_ID, "stats"],
  });

  const { data: reports, isLoading: isLoadingReports } = useQuery<Report[]>({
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
      earned: (userStats?.verifiedReports ?? 0) >= 10,
      date: (userStats?.verifiedReports ?? 0) >= 10 ? "2024-02-20" : null,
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
        {/* Enhanced Profile Header with Gradient */}
        <section className="bg-gradient-to-br from-[var(--police-blue)] via-[var(--police-blue)] to-[var(--police-light)] text-white px-4 py-6 pb-8 relative overflow-hidden">
          {/* Subtle overlay pattern */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
          
          <div className="text-center relative z-10">
            <div className="relative inline-block mb-3">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white via-white to-gray-200 p-1">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-100 to-white p-0.5">
                    <img
                      src={user?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                      alt="Profile"
                      className="w-full h-full rounded-full object-cover shadow-xl"
                    />
                  </div>
                </div>
              </div>
              <Button 
                size="sm" 
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-white text-[var(--police-blue)] hover:bg-gray-100 p-0 shadow-lg border-2 border-white"
              >
                <Camera className="h-3.5 w-3.5" />
              </Button>
            </div>
            <h1 className="text-xl font-semibold mb-1">{user?.name || "Loading..."}</h1>
            <p className="text-white/80 text-sm flex items-center justify-center mb-4">
              <MapPin className="h-4 w-4 mr-1" />
              {user?.location}
            </p>
            
            {/* Elegant Stats Row with Icons */}
            <div className="flex justify-center space-x-6 mt-3">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-white/30 rounded-full flex items-center justify-center mb-1 mx-auto">
                  <Star className="h-4 w-4 text-white" />
                </div>
                <div className="text-lg font-bold text-white">{userStats?.points || 0}</div>
                <div className="text-xs text-white/70">Points</div>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-white/30 rounded-full flex items-center justify-center mb-1 mx-auto">
                  <Trophy className="h-4 w-4 text-white" />
                </div>
                <div className="text-lg font-bold text-white">#{user?.rank || 0}</div>
                <div className="text-xs text-white/70">Rank</div>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-white/30 rounded-full flex items-center justify-center mb-1 mx-auto">
                  <Shield className="h-4 w-4 text-white" />
                </div>
                <div className="text-lg font-bold text-white">{user?.level || 1}</div>
                <div className="text-xs text-white/70">Level</div>
              </div>
            </div>
          </div>
          
          {/* Perfect Curved Bottom Edge */}
          <div className="absolute bottom-0 left-0 right-0 h-6 bg-white rounded-t-full"></div>
        </section>

        <div className="px-4 pt-4 pb-6 space-y-6">
          {/* Enhanced Progress Card with Icons */}
          <Card className="border border-gray-200 shadow-sm bg-gradient-to-br from-gray-50 to-white">
            <CardContent className="p-4">
              <div className="space-y-4">
                {/* Modern Progress Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-[var(--police-blue)]">
                      <TrendingUp className="h-4 w-4" />
                      <span className="text-sm font-semibold">Next - Level {(user?.level || 1) + 1}</span>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {userStats?.points || 0} / {((user?.level || 1) + 1) * 500}
                  </div>
                </div>
                
                {/* Modern Progress Bar */}
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 rounded-full transition-all duration-300 ease-out shadow-sm"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                  {/* Subtle glow effect */}
                  <div 
                    className="absolute top-0 h-full bg-gradient-to-r from-orange-300 via-orange-400 to-red-400 rounded-full opacity-30 blur-sm transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                
                {/* Progress Stats */}
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-5 h-5 rounded-full bg-[var(--police-blue)] flex items-center justify-center">
                        <Shield className="h-3 w-3 text-white" />
                      </div>
                      <span className="font-medium text-gray-700">Level {user?.level || 1}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center">
                        <Star className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-gray-600">{userStats?.points || 0} points</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                      <Trophy className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-gray-600">{userStats?.pointsToNextLevel || 500} to next</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics - Clean Grid */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center text-gray-900">
                <FileText className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                Reporting Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg border">
                  <div className="text-2xl font-bold text-gray-900">{userStats?.totalReports || 0}</div>
                  <div className="text-sm text-gray-600">Total Reports</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="text-2xl font-bold text-green-600">{userStats?.verifiedReports || 0}</div>
                  <div className="text-sm text-green-600">Verified</div>
                </div>
                <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <div className="text-2xl font-bold text-amber-600">{userStats?.pendingReports || 0}</div>
                  <div className="text-sm text-amber-600">Pending</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-2xl font-bold text-blue-600">
                    {userStats?.verifiedReports ? Math.round((userStats.verifiedReports / userStats.totalReports) * 100) : 0}%
                  </div>
                  <div className="text-sm text-blue-600">Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements - Clean List */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center text-gray-900">
                <Award className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  const isVerifiedContributor = achievement.id === 2;
                  
                  // Custom styling for Verified Contributor (bluish approach)
                  const bgColor = achievement.earned 
                    ? (isVerifiedContributor ? 'bg-blue-50 border-blue-200' : 'bg-green-50 border-green-200')
                    : 'bg-gray-50 border-gray-200';
                  
                  const iconBg = achievement.earned 
                    ? (isVerifiedContributor ? 'bg-[var(--police-blue)]' : 'bg-green-500')
                    : 'bg-gray-400';
                  
                  const dateColor = achievement.earned 
                    ? (isVerifiedContributor ? 'text-blue-600' : 'text-green-600')
                    : '';
                  
                  const checkIconColor = achievement.earned 
                    ? (isVerifiedContributor ? 'text-[var(--police-blue)]' : 'text-green-500')
                    : '';
                  
                  return (
                    <div 
                      key={achievement.id} 
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${bgColor}`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{achievement.title}</div>
                        <div className="text-xs text-gray-600">{achievement.description}</div>
                        {achievement.earned && achievement.date && (
                          <div className={`text-xs mt-1 ${dateColor}`}>
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                      {achievement.earned && (
                        <CheckCircle className={`h-5 w-5 ${checkIconColor}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center text-gray-900">
                <Settings className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                Account
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Support */}
          <Card className="border border-gray-200 shadow-sm bg-gray-50">
            <CardContent className="p-4">
              <h3 className="font-medium text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Contact our support team for assistance with the app or reporting issues.
              </p>
              <Button size="sm" className="bg-[var(--police-blue)] hover:bg-[var(--police-light)]">
                Contact Support
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
