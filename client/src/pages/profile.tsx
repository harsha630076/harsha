import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useLocation } from "wouter";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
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
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
  const { data: user, isLoading: isLoadingUser } = useQuery<UserType>({
    queryKey: ["/api/users", CURRENT_USER_ID],
  });

  const { data: userStats, isLoading: isLoadingStats } = useQuery<UserStats>({
    queryKey: ["/api/users", CURRENT_USER_ID, "stats"],
  });

  const { data: reports, isLoading: isLoadingReports } = useQuery<Report[]>({
    queryKey: ["/api/reports/user", CURRENT_USER_ID],
  });

  const { data: activities } = useQuery<any[]>({
    queryKey: ["/api/activities/user", CURRENT_USER_ID],
  });

  // Handler functions
  const handleEditProfile = () => {
    setIsEditProfileOpen(true);
  };

  const handleSettings = () => {
    setIsSettingsOpen(true);
  };

  const handleSignOut = () => {
    toast({
      title: "Signed out successfully",
      description: "You have been logged out of your account.",
    });
    setLocation("/");
  };

  const handleContactSupport = () => {
    toast({
      title: "Support Contact",
      description: "support@ipolice.com",
    });
  };

  const handleProfilePictureChange = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        toast({
          title: "Photo upload",
          description: `Selected: ${file.name}. Upload functionality will be implemented soon.`,
        });
      }
    };
    input.click();
  };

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
      description: "Had 2+ reports verified",
      icon: CheckCircle,
      earned: (userStats?.verifiedReports ?? 0) >= 2,
      date: (userStats?.verifiedReports ?? 0) >= 2 ? "2024-02-20" : null,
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
    {
      id: 5,
      title: "Community Guardian",
      description: "Submit 5+ violation reports",
      icon: Shield,
      earned: (userStats?.totalReports ?? 0) >= 5,
      date: (userStats?.totalReports ?? 0) >= 5 ? "2024-04-01" : null,
    },
    {
      id: 6,
      title: "Rapid Responder",
      description: "Submit 3 reports in one day",
      icon: TrendingUp,
      earned: false,
      date: null,
    },
    {
      id: 7,
      title: "Top 10 Elite",
      description: "Reach top 10 in leaderboard",
      icon: Star,
      earned: (user?.rank || 999) <= 10,
      date: (user?.rank || 999) <= 10 ? "2024-04-15" : null,
    },
    {
      id: 8,
      title: "Consistency King",
      description: "Report violations for 7 days straight",
      icon: Award,
      earned: false,
      date: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        {/* Modern Profile Header with Stylish Gradient */}
        <section className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white px-4 py-6 pb-8 relative overflow-hidden">
          {/* Modern mesh gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-purple-500/10 to-cyan-400/20"></div>
          <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-blue-800/30 to-slate-900/50"></div>
          {/* Subtle glass effect */}
          <div className="absolute inset-0 backdrop-blur-[0.5px] bg-gradient-to-t from-black/10 via-transparent to-white/[0.02]"></div>
          
          <div className="text-center relative z-10">
            <div className="relative inline-block mb-3 profile-header-animate">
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
                onClick={handleProfilePictureChange}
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

          {/* Achievements - Scrollable List */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between text-gray-900">
                <div className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                  Achievements
                </div>
                <span className="text-sm text-gray-500">
                  {achievements.filter(a => a.earned).length}/{achievements.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-64 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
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

          {/* Recent Activity */}
          <Card className="border border-gray-200 shadow-sm bg-white">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center text-gray-900">
                <Clock className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="max-h-48 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                {activities && activities.length > 0 ? (
                  activities.slice(0, 10).map((activity: any, index: number) => (
                    <div key={activity.id || index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-[var(--police-blue)] flex items-center justify-center mt-0.5">
                        {activity.type === 'report_verified' && <CheckCircle className="h-4 w-4 text-white" />}
                        {activity.type === 'report_submitted' && <FileText className="h-4 w-4 text-white" />}
                        {activity.type === 'rank_achieved' && <Trophy className="h-4 w-4 text-white" />}
                        {activity.type === 'reward_claimed' && <Award className="h-4 w-4 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm text-gray-900">{activity.title}</div>
                        <div className="text-xs text-gray-600 mt-1">{activity.description}</div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(activity.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                      {activity.points > 0 && (
                        <div className="text-xs text-[var(--police-blue)] font-medium">
                          +{activity.points} pts
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                    <p>No recent activity</p>
                  </div>
                )}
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
                <Dialog open={isEditProfileOpen} onOpenChange={setIsEditProfileOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-start" onClick={handleEditProfile}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-sm w-[90vw] mx-auto max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Edit Profile</DialogTitle>
                      <DialogDescription>
                        Update your personal information and profile details.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue={user?.name} />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" defaultValue={user?.location} />
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" onClick={() => setIsEditProfileOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          toast({
                            title: "Profile updated",
                            description: "Your profile has been updated successfully.",
                          });
                          setIsEditProfileOpen(false);
                        }}>
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-start" onClick={handleSettings}>
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-sm w-[90vw] mx-auto max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Settings</DialogTitle>
                      <DialogDescription>
                        Manage your app preferences, privacy settings, and account options.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6">
                      {/* Notifications Section */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b pb-2">Notifications</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Push Notifications</div>
                              <div className="text-xs text-gray-500">Receive notifications on your device</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Email Notifications</div>
                              <div className="text-xs text-gray-500">Get updates via email</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Report Status Updates</div>
                              <div className="text-xs text-gray-500">Notify when reports are verified</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                        </div>
                      </div>

                      {/* Privacy Section */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b pb-2">Privacy</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Public Profile</div>
                              <div className="text-xs text-gray-500">Show your profile on leaderboard</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Location Sharing</div>
                              <div className="text-xs text-gray-500">Share location with reports</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Activity Visibility</div>
                              <div className="text-xs text-gray-500">Show your activity to others</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" />
                          </div>
                        </div>
                      </div>

                      {/* Account Section */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b pb-2">Account</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Two-Factor Authentication</div>
                              <div className="text-xs text-gray-500">Add extra security to your account</div>
                            </div>
                            <Button size="sm" variant="outline" className="min-h-[36px] px-3">Enable</Button>
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Change Password</div>
                              <div className="text-xs text-gray-500">Update your account password</div>
                            </div>
                            <Button size="sm" variant="outline" className="min-h-[36px] px-3">Change</Button>
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Data Export</div>
                              <div className="text-xs text-gray-500">Download your data</div>
                            </div>
                            <Button size="sm" variant="outline" className="min-h-[36px] px-3">Export</Button>
                          </div>
                        </div>
                      </div>

                      {/* App Preferences */}
                      <div className="space-y-4">
                        <h4 className="font-medium text-gray-900 border-b pb-2">App Preferences</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Dark Mode</div>
                              <div className="text-xs text-gray-500">Switch to dark theme</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" />
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Language</div>
                              <div className="text-xs text-gray-500">App display language</div>
                            </div>
                            <select className="text-sm border rounded px-3 py-2 min-h-[36px] bg-white">
                              <option>English</option>
                              <option>Hindi</option>
                              <option>Kannada</option>
                            </select>
                          </div>
                          <div className="flex items-center justify-between py-2">
                            <div className="flex-1 min-w-0 pr-4">
                              <div className="text-sm font-medium">Auto-sync</div>
                              <div className="text-xs text-gray-500">Sync data automatically</div>
                            </div>
                            <input type="checkbox" className="toggle flex-shrink-0" defaultChecked />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-2 pt-4 border-t">
                        <Button variant="outline" onClick={() => setIsSettingsOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => {
                          toast({
                            title: "Settings saved",
                            description: "Your preferences have been updated.",
                          });
                          setIsSettingsOpen(false);
                        }}>
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>

                <Button 
                  variant="outline" 
                  className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50"
                  onClick={handleSignOut}
                >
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
              <Button 
                size="sm" 
                className="bg-[var(--police-blue)] hover:bg-[var(--police-light)]"
                onClick={handleContactSupport}
              >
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
