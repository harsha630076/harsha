import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Gift, 
  Star, 
  Crown,
  Medal,
  Award,
  Shield,
  Target,
  Zap,
  Filter
} from "lucide-react";

// Mock current user ID
const CURRENT_USER_ID = 1;

export default function Rewards() {
  const [activeTab, setActiveTab] = useState("store");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const { data: rewards, isLoading: isLoadingRewards } = useQuery({
    queryKey: ["/api/rewards"],
  });

  const { data: leaderboard, isLoading: isLoadingLeaderboard } = useQuery({
    queryKey: ["/api/leaderboard"],
    queryFn: () => fetch("/api/leaderboard?limit=10").then(res => res.json()),
  });

  const { data: user, isLoading: isLoadingUser } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID],
  });

  const { data: userStats, isLoading: isLoadingStats } = useQuery({
    queryKey: ["/api/users", CURRENT_USER_ID, "stats"],
  });

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-500" />;
      default:
        return <Trophy className="h-4 w-4 text-gray-500" />;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-yellow-500";
      case 2:
        return "bg-gray-400";
      case 3:
        return "bg-orange-500";
      default:
        return "bg-blue-500";
    }
  };

  const filteredRewards = selectedCategory === "all" 
    ? rewards 
    : (rewards as any)?.filter((reward: any) => reward.category === selectedCategory);

  const categories = ["all", "Electronics", "Vouchers", "Education", "Home & Living"];

  const progressPercentage = userStats ? 
    (((userStats as any).points % 500) / 500) * 100 : 0;

  if (isLoadingRewards || isLoadingLeaderboard || isLoadingUser || isLoadingStats) {
    return (
      <div className="min-h-screen bg-gray-50">
        <TopHUD />
        <div className="max-w-md mx-auto bg-white min-h-screen pb-20">
          <div className="animate-pulse space-y-4 p-4">
            <div className="h-12 bg-gray-200 rounded-lg"></div>
            <div className="h-48 bg-gray-200 rounded-lg"></div>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        {/* Header with Toggle Buttons */}
        <div className="px-4 pt-6 pb-4">
          <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
            <Button
              onClick={() => setActiveTab("store")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                activeTab === "store"
                  ? "bg-white text-[var(--police-blue)] shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-gray-800"
              }`}
              variant="ghost"
            >
              <Gift className="h-4 w-4 mr-2" />
              Reward Store
            </Button>
            <Button
              onClick={() => setActiveTab("leaderboard")}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
                activeTab === "leaderboard"
                  ? "bg-white text-[var(--police-blue)] shadow-sm"
                  : "bg-transparent text-gray-600 hover:text-gray-800"
              }`}
              variant="ghost"
            >
              <Trophy className="h-4 w-4 mr-2" />
              Leaderboard
            </Button>
          </div>
        </div>

        {activeTab === "store" && (
          <div className="px-4 space-y-6">
            {/* User Profile Card - Compact */}
            <Card className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white border-0 shadow-xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={(user as any)?.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                        alt="Profile"
                        className="w-12 h-12 rounded-full border-2 border-white shadow-lg"
                      />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white flex items-center justify-center">
                        <Shield className="h-2 w-2 text-white" />
                      </div>
                    </div>
                    <div>
                      <h2 className="text-lg font-bold">{(user as any)?.name || "User"}</h2>
                      <p className="text-blue-100 text-xs">Level {((userStats as any)?.level || 1)}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1">
                    <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-500 px-2 py-1 text-xs">
                      <Star className="h-2 w-2 mr-1" />
                      Top
                    </Badge>
                    <Badge className="bg-green-500 text-green-900 hover:bg-green-500 px-2 py-1 text-xs">
                      <Target className="h-2 w-2 mr-1" />
                      Expert
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-3">
                  <div className="text-center">
                    <div className="text-xl font-bold">{(userStats as any)?.points || 0}</div>
                    <div className="text-xs text-blue-100">Points</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-yellow-300">{(userStats as any)?.totalReports || 0}</div>
                    <div className="text-xs text-blue-100">Reports</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-300">#{(userStats as any)?.rank || 0}</div>
                    <div className="text-xs text-blue-100">Rank</div>
                  </div>
                </div>

                {/* Progress Bar - Compact */}
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>Level {((userStats as any)?.level || 1) + 1}</span>
                    <span>{(userStats as any)?.points || 0} / {(((userStats as any)?.level || 1) + 1) * 500}</span>
                  </div>
                  <Progress value={progressPercentage} className="h-1.5 bg-white/30" />
                </div>
              </CardContent>
            </Card>

            {/* Category Filter - Horizontal Scrollable */}
            <div className="flex space-x-2 overflow-x-auto pb-2 px-1 scrollbar-hide">
              {categories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant="outline"
                  size="sm"
                  className={`flex-shrink-0 text-xs px-4 py-2 ${
                    selectedCategory === category
                      ? "bg-[var(--police-blue)] text-white border-[var(--police-blue)]"
                      : "text-gray-600 hover:text-[var(--police-blue)] bg-white"
                  }`}
                >
                  {category === "all" ? "All" : category}
                </Button>
              ))}
            </div>

            {/* Rewards Grid - Scrollable */}
            <div className="max-h-96 overflow-y-auto scrollbar-hide">
              <div className="grid grid-cols-2 gap-4 pr-2">
                {filteredRewards?.map((reward: any) => (
                  <Card key={reward.id} className="border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <img
                        src={reward.imageUrl}
                        alt={reward.name}
                        className="w-full h-24 object-cover rounded-lg mb-3"
                      />
                      <div className="space-y-2">
                        <h3 className="font-medium text-gray-800 text-sm">{reward.name}</h3>
                        <p className="text-xs text-gray-600 line-clamp-2">{reward.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[var(--police-blue)]">
                            {reward.pointsCost} pts
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {reward.category}
                          </Badge>
                        </div>
                        <Button 
                          size="sm" 
                          className="w-full bg-[var(--police-blue)] hover:bg-[var(--police-light)]"
                          disabled={((user as any)?.points || 0) < reward.pointsCost}
                        >
                          {((user as any)?.points || 0) >= reward.pointsCost ? (
                            <>
                              <Zap className="h-3 w-3 mr-1" />
                              Redeem
                            </>
                          ) : (
                            "Insufficient Points"
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* How to Earn Points */}
            <Card className="border border-green-100 bg-green-50">
              <CardHeader>
                <CardTitle className="text-sm text-green-800">How to Earn Points?</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs text-green-700 space-y-1">
                  <li>• Submit violation reports: +10 points</li>
                  <li>• Verified reports: +25 points bonus</li>
                  <li>• High-quality evidence: +5 bonus points</li>
                  <li>• Regular reporting: Weekly bonus points</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "leaderboard" && (
          <div className="px-4 space-y-4">
            <Card className="border border-gray-100 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Trophy className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {(leaderboard as any)?.map((contributor: any, index: number) => (
                    <div key={contributor.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={contributor.profilePicture || `https://images.unsplash.com/photo-150${7 + index}003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100`}
                            alt={contributor.name}
                            className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                          />
                          <div className={`absolute -top-1 -right-1 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold ${getRankBadgeColor(index + 1)}`}>
                            {index + 1}
                          </div>
                        </div>
                        <div>
                          <div className="font-medium text-gray-800 flex items-center space-x-2">
                            <span>{contributor.name}</span>
                            {index < 3 && getRankIcon(index + 1)}
                          </div>
                          <div className="text-xs text-gray-500">{contributor.location}</div>
                          <div className="text-xs text-gray-500">{contributor.reportCount || 0} reports</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[var(--police-blue)] text-lg">
                          {contributor.points}
                        </div>
                        <div className="text-xs text-gray-500">points</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* User's Position */}
            {user && (
              <Card className="border border-blue-100 bg-blue-50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={(user as any).profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                        alt={(user as any).name}
                        className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                      />
                      <div>
                        <div className="font-medium text-gray-800">{(user as any).name}</div>
                        <div className="text-xs text-gray-600">Your Position</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[var(--police-blue)]">#{(user as any).rank}</div>
                      <div className="text-xs text-gray-600">{(user as any).points} pts</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
}
