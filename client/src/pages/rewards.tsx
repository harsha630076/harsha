import { useQuery } from "@tanstack/react-query";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy, 
  Gift, 
  Star, 
  Crown,
  Medal,
  Award
} from "lucide-react";

// Mock current user ID
const CURRENT_USER_ID = 1;

export default function Rewards() {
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

  if (isLoadingRewards || isLoadingLeaderboard || isLoadingUser) {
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
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold text-gray-800">Rewards & Leaderboard</h1>
            <Badge className="bg-[var(--police-blue)] text-white">
              {user?.points || 0} pts
            </Badge>
          </div>

          <Tabs defaultValue="leaderboard" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="store">Rewards Store</TabsTrigger>
            </TabsList>

            <TabsContent value="leaderboard" className="mt-6">
              <Card className="border border-gray-100 shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Trophy className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                    Top Contributors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leaderboard?.map((contributor: any, index: number) => (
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
                <Card className="mt-4 border border-blue-100 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={user.profilePicture || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100"}
                          alt={user.name}
                          className="w-10 h-10 rounded-full border-2 border-white shadow-sm"
                        />
                        <div>
                          <div className="font-medium text-gray-800">{user.name}</div>
                          <div className="text-xs text-gray-600">Your Position</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[var(--police-blue)]">#{user.rank}</div>
                        <div className="text-xs text-gray-600">{user.points} pts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="store" className="mt-6">
              <div className="space-y-4">
                {/* User Points Display */}
                <Card className="border border-blue-100 bg-blue-50">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Star className="h-5 w-5 text-[var(--police-blue)]" />
                        <span className="font-medium text-gray-800">Available Points</span>
                      </div>
                      <span className="text-2xl font-bold text-[var(--police-blue)]">
                        {user?.points || 0}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Rewards Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {rewards?.map((reward: any) => (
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
                            disabled={(user?.points || 0) < reward.pointsCost}
                          >
                            {(user?.points || 0) >= reward.pointsCost ? "Redeem" : "Insufficient Points"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Categories */}
                <Card className="border border-gray-100 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center">
                      <Gift className="h-4 w-4 mr-2 text-[var(--police-blue)]" />
                      Reward Categories
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {["Electronics", "Vouchers", "Education", "Home & Living"].map((category) => (
                        <Badge key={category} variant="outline" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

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
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
