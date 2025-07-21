import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Camera, 
  FileText, 
  Gift, 
  Trophy, 
  MapPin, 
  CheckCircle, 
  Clock,
  ArrowRight,
  Image,
  RotateCcw,
  Check,
  X,
  AlertTriangle,
  Navigation,
  Send
} from "lucide-react";
import { Link } from "wouter";

// Mock current user ID for demo
const CURRENT_USER_ID = 1;

// Report form schema
const reportSchema = z.object({
  description: z.string().min(10, "Description must be at least 10 characters"),
  location: z.string().min(3, "Location is required"),
  coordinates: z.string().optional(),
  violationType: z.string().min(1, "Violation type is required"),
});

type ReportFormData = z.infer<typeof reportSchema>;
type ReportStep = 'selection' | 'camera' | 'preview' | 'form';

export default function Home() {
  // Report overlay states
  const [showReportOverlay, setShowReportOverlay] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<ReportStep>('selection');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<string>('');
  const [userCoordinates, setUserCoordinates] = useState<string>('');
  const [currentTime, setCurrentTime] = useState<string>('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Report form
  const form = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      description: "",
      location: userLocation,
      coordinates: userCoordinates,
      violationType: "",
    },
  });

  const { data: userStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID, "stats"],
  });

  const { data: user, isLoading: isLoadingUser, refetch: refetchUser } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID],
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });

  const { data: leaderboard, isLoading: isLoadingLeaderboard } = useQuery({
    queryKey: ["/api/leaderboard"],
    queryFn: () => fetch("/api/leaderboard?limit=3").then(res => res.json()),
  });

  const { data: rewards, isLoading: isLoadingRewards } = useQuery({
    queryKey: ["/api/rewards"],
  });

  const { data: activities, isLoading: isLoadingActivities } = useQuery({
    queryKey: ["/api/activities/user", CURRENT_USER_ID],
    queryFn: () => fetch(`/api/activities/user/${CURRENT_USER_ID}?limit=3`).then(res => res.json()),
  });

  if (isLoadingUser || isLoadingStats) {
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
    (((userStats as any).points % 500) / 500) * 100 : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        {/* User Welcome Section with Arc Design */}
        <section className="relative overflow-hidden bg-[#115cc5]">
          {/* Content */}
          <div className="relative px-6 py-8 pb-16">
            <p className="text-blue-100 mb-4 text-sm">Welcome back! Keep making our roads safer.</p>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={(user as any)?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                  alt="User profile"
                  className="w-16 h-16 rounded-full border-3 border-white shadow-xl"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-xl text-white mb-1">{(user as any)?.name || "User"}</h2>
                <p className="text-blue-100 text-sm flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {(user as any)?.location || "Location"}
                </p>
              </div>
            </div>
          </div>
          
          {/* Outward Arc Bottom using SVG */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden">
            <svg 
              viewBox="0 0 400 50" 
              className="w-full h-12"
              preserveAspectRatio="none"
            >
              <path 
                d="M0,0 Q200,50 400,0 L400,50 L0,50 Z" 
                fill="white"
              />
            </svg>
          </div>
        </section>

        {/* Your Impact Card */}
        <section className="px-4 py-6">
          <Card className="border border-gray-100 shadow-md">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Your Impact</h3>
                <Badge className="bg-[var(--police-bg)] text-[var(--police-blue)] hover:bg-[var(--police-bg)]">
                  Rank #{(userStats as any)?.rank || 0}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[var(--police-blue)]">
                    {(userStats as any)?.points || 0}
                  </div>
                  <div className="text-xs text-gray-500">Reward Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-700">
                    {(userStats as any)?.totalReports || 0}
                  </div>
                  <div className="text-xs text-gray-500">Reports Submitted</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-[var(--success)]">
                    {(userStats as any)?.verifiedReports || 0}
                  </div>
                  <div className="text-xs text-gray-500">Verified</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-[var(--warning)]">
                    {(userStats as any)?.pendingReports || 0}
                  </div>
                  <div className="text-xs text-gray-500">Pending</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress to Level {((userStats as any)?.level || 1) + 1}</span>
                  <span className="text-[var(--police-blue)] font-medium">
                    {(userStats as any)?.points || 0} / {(((userStats as any)?.level || 1) + 1) * 500}
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
                <p className="text-xs text-gray-500 mt-2">
                  {(userStats as any)?.pointsToNextLevel || 500} points to next level
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Quick Actions */}
        <section className="px-4 pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card 
              className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 hover:shadow-md transition-all cursor-pointer"
              onClick={() => setShowReportOverlay(true)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[var(--police-blue)] rounded-lg flex items-center justify-center">
                    <Camera className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">Report Now</div>
                    <div className="text-xs text-gray-600">Capture violation</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Link href="/view-reports">
              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--success)] rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">My Reports</div>
                      <div className="text-xs text-gray-600">Track status</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/rewards">
              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                      <Gift className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Rewards</div>
                      <div className="text-xs text-gray-600">Redeem points</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/rewards">
              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[var(--warning)] rounded-lg flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">Leaderboard</div>
                      <div className="text-xs text-gray-600">Top contributors</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Top Contributors */}
        <section className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Top Contributors</h3>
            <Link href="/rewards">
              <Button variant="ghost" size="sm" className="text-[var(--police-blue)] p-0">
                View All
              </Button>
            </Link>
          </div>
          
          <Card className="border border-gray-100 shadow-md">
            <CardContent className="p-4">
              {isLoadingLeaderboard ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse flex items-center space-x-3 py-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-1"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                      <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {leaderboard?.slice(0, 3).map((contributor: any, index: number) => (
                    <div key={contributor.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={contributor.profilePicture || `https://images.unsplash.com/photo-150${7 + index}003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100`}
                            alt={contributor.name}
                            className="w-10 h-10 rounded-full border border-gray-200"
                          />
                          <div className={`absolute -top-1 -right-1 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold ${
                            index === 0 ? 'bg-[var(--warning)]' : 
                            index === 1 ? 'bg-gray-400' : 'bg-orange-500'
                          }`}>
                            {index + 1}
                          </div>
                        </div>
                        <div>
                          <div className="font-medium text-gray-800">{contributor.name}</div>
                          <div className="text-xs text-gray-500">{contributor.location}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-[var(--police-blue)]">{contributor.points}</div>
                        <div className="text-xs text-gray-500">{contributor.reportCount || 0} reports</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Rewards Store Snippets */}
        <section className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Rewards Store</h3>
            <Link href="/rewards">
              <Button variant="ghost" size="sm" className="text-[var(--police-blue)] p-0">
                View Store
              </Button>
            </Link>
          </div>
          
          <div className="flex space-x-3 overflow-x-auto pb-2">
            {isLoadingRewards ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="flex-shrink-0 w-32 animate-pulse">
                  <div className="bg-gray-200 rounded-xl h-32"></div>
                </div>
              ))
            ) : (
              (rewards as any)?.slice(0, 4).map((reward: any) => (
                <Card key={reward.id} className="flex-shrink-0 w-32 shadow-md border border-gray-100 hover:shadow-lg transition-all cursor-pointer">
                  <CardContent className="p-3">
                    <img
                      src={reward.imageUrl}
                      alt={reward.name}
                      className="w-full h-16 object-cover rounded-lg mb-2"
                    />
                    <div className="text-xs font-medium text-gray-800">{reward.name}</div>
                    <div className="text-xs text-[var(--police-blue)] font-semibold">
                      {reward.pointsCost} pts
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="px-4 pb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
          
          <div className="space-y-3">
            {isLoadingActivities ? (
              [1, 2, 3].map((i) => (
                <Card key={i} className="shadow-sm border border-gray-100">
                  <CardContent className="p-4">
                    <div className="animate-pulse flex space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              activities?.map((activity: any) => {
                const getActivityIcon = (type: string) => {
                  switch (type) {
                    case 'report_verified':
                      return { icon: CheckCircle, color: 'bg-[var(--success)]' };
                    case 'report_submitted':
                      return { icon: Clock, color: 'bg-[var(--warning)]' };
                    case 'rank_achieved':
                      return { icon: Trophy, color: 'bg-purple-600' };
                    default:
                      return { icon: CheckCircle, color: 'bg-gray-500' };
                  }
                };

                const { icon: Icon, color } = getActivityIcon(activity.type);
                const timeAgo = new Date(activity.createdAt).toLocaleString();

                return (
                  <Card key={activity.id} className="shadow-sm border border-gray-100">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-800">{activity.title}</span>
                            <span className="text-xs text-gray-500">{timeAgo}</span>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{activity.description}</p>
                          <div className="flex items-center space-x-4 text-xs">
                            {activity.points > 0 && (
                              <span className="text-[var(--success)] font-medium">+{activity.points} points</span>
                            )}
                            {activity.metadata && JSON.parse(activity.metadata).location && (
                              <span className="text-gray-500">{JSON.parse(activity.metadata).location}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
            
            <Button variant="outline" className="w-full border-[var(--police-blue)] text-[var(--police-blue)] hover:bg-[var(--police-bg)]">
              <ArrowRight className="h-4 w-4 mr-2" />
              View All Activity
            </Button>
          </div>
        </section>
      </main>

      {/* Report Bottom Sheet Overlay */}
      {showReportOverlay && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end justify-center"
          onClick={() => setShowReportOverlay(false)}
        >
          <div 
            className="w-full max-w-md mx-4 bg-white rounded-t-3xl shadow-2xl animate-in slide-in-from-bottom duration-300 ease-out"
            style={{ paddingBottom: 'calc(6rem + env(safe-area-inset-bottom))' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Handle Bar */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="px-6 pb-8">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Add Evidence
                </h3>
                <p className="text-sm text-gray-600">
                  Choose how to provide evidence for your report
                </p>
              </div>
              
              <div className="space-y-4">
                <Button
                  onClick={() => {
                    setShowReportOverlay(false);
                    // Navigate to camera functionality
                    window.location.href = '/report';
                  }}
                  className="w-full h-20 text-lg bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 hover:from-blue-600 hover:via-blue-700 hover:to-indigo-700 text-white flex items-center justify-between px-8 shadow-xl rounded-2xl transform hover:scale-[1.02] transition-all duration-200 border border-blue-400/20"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">Open Camera</div>
                      <div className="text-xs text-blue-100 opacity-90">Capture live evidence</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Button>
                
                <Button
                  onClick={() => {
                    setShowReportOverlay(false);
                    // Navigate to gallery functionality
                    window.location.href = '/report';
                  }}
                  variant="outline"
                  className="w-full h-20 text-lg border-2 border-purple-300/40 bg-gradient-to-br from-purple-50 via-purple-100 to-pink-50 hover:from-purple-100 hover:via-purple-150 hover:to-pink-100 text-purple-800 flex items-center justify-between px-8 rounded-2xl transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-200/60 rounded-full flex items-center justify-center">
                      <Image className="h-6 w-6 text-purple-700" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-purple-800">Open Gallery</div>
                      <div className="text-xs text-purple-600 opacity-80">Select existing photos</div>
                    </div>
                  </div>
                  <div className="w-8 h-8 bg-purple-200/40 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Button>
                
                <Button
                  onClick={() => setShowReportOverlay(false)}
                  variant="ghost"
                  className="w-full h-12 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation onReportClick={() => setShowReportOverlay(true)} />
    </div>
  );
}
