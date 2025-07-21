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
        {/* Compact Profile Header */}
        <section className="bg-[var(--police-blue)] text-white px-4 py-4 relative overflow-hidden">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src={user?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                alt="Profile"
                className="w-16 h-16 rounded-full border-2 border-white shadow-lg"
              />
              <Button 
                size="sm" 
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-white text-[var(--police-blue)] hover:bg-gray-100 p-0 shadow-md"
              >
                <Camera className="h-3 w-3" />
              </Button>
            </div>
            
            <div className="flex-1">
              <h1 className="text-lg font-semibold mb-1">{user?.name}</h1>
              <p className="text-white/80 text-xs flex items-center mb-2">
                <MapPin className="h-3 w-3 mr-1" />
                {user?.location}
              </p>
              
              {/* Compact Stats Row */}
              <div className="flex space-x-4">
                <div className="text-center">
                  <div className="text-sm font-bold text-white">{userStats?.points || 0}</div>
                  <div className="text-xs text-white/70">Points</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-white">#{user?.rank || 0}</div>
                  <div className="text-xs text-white/70">Rank</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-white">L{user?.level || 1}</div>
                  <div className="text-xs text-white/70">Level</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Small Curved Bottom Edge */}
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-white rounded-t-full"></div>
        </section>

        <div className="px-4 pt-2 pb-6 space-y-4">
          {/* Combined Progress & Stats Card */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-4">
              {/* Level Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1 text-[var(--police-blue)]" />
                    Level {user?.level || 1}
                  </span>
                  <span className="text-xs text-gray-500">{userStats?.pointsToNextLevel || 500} to next</span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
              </div>
              
              {/* Compact Stats Grid */}
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center p-2 bg-gray-50 rounded border">
                  <div className="text-lg font-bold text-gray-900">{userStats?.totalReports || 0}</div>
                  <div className="text-xs text-gray-600">Total</div>
                </div>
                <div className="text-center p-2 bg-green-50 rounded border border-green-200">
                  <div className="text-lg font-bold text-green-600">{userStats?.verifiedReports || 0}</div>
                  <div className="text-xs text-green-600">Verified</div>
                </div>
                <div className="text-center p-2 bg-amber-50 rounded border border-amber-200">
                  <div className="text-lg font-bold text-amber-600">{userStats?.pendingReports || 0}</div>
                  <div className="text-xs text-amber-600">Pending</div>
                </div>
                <div className="text-center p-2 bg-blue-50 rounded border border-blue-200">
                  <div className="text-lg font-bold text-blue-600">
                    {userStats?.verifiedReports ? Math.round((userStats.verifiedReports / userStats.totalReports) * 100) : 0}%
                  </div>
                  <div className="text-xs text-blue-600">Success</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compact Achievements */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center text-gray-900">
                <Award className="h-4 w-4 mr-2 text-[var(--police-blue)]" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3">
              <div className="grid grid-cols-2 gap-2">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div 
                      key={achievement.id} 
                      className={`flex items-center space-x-2 p-2 rounded border ${
                        achievement.earned ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded flex items-center justify-center ${
                        achievement.earned ? 'bg-green-500' : 'bg-gray-400'
                      }`}>
                        <Icon className="h-3 w-3 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-800 truncate">{achievement.title}</div>
                        {achievement.earned && (
                          <CheckCircle className="h-3 w-3 text-green-500 inline" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Compact Account Actions & Support */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardContent className="p-3">
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start h-8">
                  <Edit className="h-3 w-3 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start h-8">
                  <Settings className="h-3 w-3 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start h-8 text-red-600 border-red-200 hover:bg-red-50">
                  <LogOut className="h-3 w-3 mr-2" />
                  Sign Out
                </Button>
                
                <div className="pt-2 border-t">
                  <Button size="sm" className="w-full bg-[var(--police-blue)] hover:bg-[var(--police-light)] h-8 text-xs">
                    Contact Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
