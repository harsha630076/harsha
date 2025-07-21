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
        {/* Profile Header */}
        <section className="bg-gradient-to-r from-blue-50 to-blue-100 text-blue-900 px-4 py-8 border-b border-blue-200">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <img
                src={user?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                alt="Profile"
                className="w-20 h-20 rounded-full border-4 border-blue-300 shadow-lg"
              />
              <Button 
                size="sm" 
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white hover:bg-blue-700 p-0"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <h1 className="text-xl font-semibold mb-1">{user?.name}</h1>
            <p className="text-blue-700 text-sm flex items-center justify-center">
              <MapPin className="h-4 w-4 mr-1" />
              {user?.location}
            </p>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="text-center bg-white/60 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-blue-900">{userStats?.points || 0}</div>
                <div className="text-xs text-blue-700">Points</div>
              </div>
              <div className="text-center bg-white/60 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-blue-900">#{user?.rank || 0}</div>
                <div className="text-xs text-blue-700">Rank</div>
              </div>
              <div className="text-center bg-white/60 rounded-lg px-3 py-2">
                <div className="text-lg font-bold text-blue-900">{user?.level || 1}</div>
                <div className="text-xs text-blue-700">Level</div>
              </div>
            </div>
          </div>
        </section>

        <div className="px-4 py-6 space-y-6">
          {/* Progress Card */}
          <Card className="border border-blue-200 shadow-md bg-gradient-to-r from-blue-50 to-blue-100">
            <CardHeader>
              <CardTitle className="text-lg flex items-center text-blue-900">
                <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
                Level Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-700">Level {user?.level || 1}</span>
                  <span className="text-blue-700">Level {(user?.level || 1) + 1}</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <div className="flex justify-between text-xs text-blue-600">
                  <span>{userStats?.points || 0} points</span>
                  <span>{userStats?.pointsToNextLevel || 500} to next level</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="border border-blue-200 shadow-md bg-gradient-to-r from-blue-50 to-blue-100">
            <CardHeader>
              <CardTitle className="text-lg flex items-center text-blue-900">
                <FileText className="h-5 w-5 mr-2 text-blue-600" />
                Reporting Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/70 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-900">{userStats?.totalReports || 0}</div>
                  <div className="text-xs text-blue-600">Total Reports</div>
                </div>
                <div className="text-center p-3 bg-emerald-50 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-emerald-600">{userStats?.verifiedReports || 0}</div>
                  <div className="text-xs text-emerald-600">Verified</div>
                </div>
                <div className="text-center p-3 bg-amber-50 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-amber-600">{userStats?.pendingReports || 0}</div>
                  <div className="text-xs text-amber-600">Pending</div>
                </div>
                <div className="text-center p-3 bg-blue-200/50 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-700">
                    {userStats?.verifiedReports ? Math.round((userStats.verifiedReports / userStats.totalReports) * 100) : 0}%
                  </div>
                  <div className="text-xs text-blue-600">Success Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="border border-blue-200 shadow-md bg-gradient-to-r from-blue-50 to-blue-100">
            <CardHeader>
              <CardTitle className="text-lg flex items-center text-blue-900">
                <Award className="h-5 w-5 mr-2 text-blue-600" />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {achievements.map((achievement) => {
                  const Icon = achievement.icon;
                  return (
                    <div 
                      key={achievement.id} 
                      className={`flex items-center space-x-3 p-3 rounded-lg ${
                        achievement.earned ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        achievement.earned ? 'bg-green-500' : 'bg-gray-400'
                      }`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{achievement.title}</div>
                        <div className="text-xs text-gray-600">{achievement.description}</div>
                        {achievement.earned && achievement.date && (
                          <div className="text-xs text-green-600 mt-1">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                      {achievement.earned && (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <Card className="border border-blue-200 shadow-md bg-gradient-to-r from-blue-50 to-blue-100">
            <CardHeader>
              <CardTitle className="text-lg flex items-center text-blue-900">
                <Settings className="h-5 w-5 mr-2 text-blue-600" />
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
          <Card className="border border-blue-100 bg-blue-50">
            <CardContent className="p-4">
              <h3 className="font-medium text-[var(--police-blue)] mb-2">Need Help?</h3>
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
