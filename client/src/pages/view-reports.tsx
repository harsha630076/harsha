import { useQuery } from "@tanstack/react-query";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  MapPin, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Calendar,
  Star,
  TrendingUp,
  Award,
  AlertTriangle,
  Eye,
  Filter,
  BarChart3
} from "lucide-react";

// Mock current user ID
const CURRENT_USER_ID = 1;

interface Report {
  id: number;
  title: string;
  description: string;
  location: string;
  violationType: string;
  status: string;
  points: number;
  createdAt: string;
  verifiedAt?: string;
  mediaUrl?: string;
  mediaType?: string;
}

export default function ViewReports() {
  const { data: reports, isLoading } = useQuery<Report[]>({
    queryKey: ["/api/reports/user", CURRENT_USER_ID],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const filterReports = (reports: Report[], status?: string) => {
    if (!status) return reports;
    return reports.filter(report => report.status === status);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <TopHUD />
        <div className="max-w-md mx-auto bg-white min-h-screen pb-20">
          <div className="animate-pulse space-y-4 p-4">
            <div className="h-12 bg-gray-200 rounded-lg"></div>
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
        <BottomNavigation />
      </div>
    );
  }

  const allReports: Report[] = reports || [];
  const pendingReports = filterReports(allReports, "pending");
  const verifiedReports = filterReports(allReports, "verified");
  const rejectedReports = filterReports(allReports, "rejected");

  const ReportCard = ({ report }: { report: Report }) => {
    const getStatusColor = (status: string) => {
      switch (status) {
        case "verified": return "text-green-600 bg-green-100";
        case "rejected": return "text-red-600 bg-red-100";
        default: return "text-yellow-600 bg-yellow-100";
      }
    };

    const getStatusIcon = (status: string) => {
      switch (status) {
        case "verified": return "🟢";
        case "rejected": return "🔴";
        default: return "🟡";
      }
    };

    return (
      <Card className="shadow-md hover:shadow-lg transition-all duration-200 mb-3 bg-white border border-gray-200">
        <CardContent className="p-4">
          {/* Compact Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800 text-base line-clamp-1">{report.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-1">{report.description}</p>
            </div>
            <div className="flex items-center space-x-2 ml-3">
              <span className="text-lg">{getStatusIcon(report.status)}</span>
              {report.status === "verified" && report.points > 0 && (
                <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">
                  +{report.points}
                </div>
              )}
            </div>
          </div>

          {/* Compact Info Row */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span className="truncate max-w-20">{report.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <AlertTriangle className="h-3 w-3" />
                <span className="capitalize">{report.violationType}</span>
              </div>
            </div>
            <span>{new Date(report.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</span>
          </div>

          {/* Media Preview */}
          {report.mediaUrl && (
            <div className="relative mb-3">
              {report.mediaType === "image" ? (
                <img
                  src={report.mediaUrl}
                  alt="Evidence"
                  className="w-full h-20 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-20 bg-gray-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                    <span className="text-xs text-gray-500">Video</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Status Bar */}
          <div className="flex items-center justify-between">
            <Badge className={`${getStatusColor(report.status)} text-xs px-2 py-1 rounded-full font-medium`}>
              {report.status}
            </Badge>
            
            {report.status === "verified" && report.verifiedAt && (
              <div className="flex items-center space-x-1 text-green-600">
                <CheckCircle className="h-3 w-3" />
                <span className="text-xs">Verified</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20 shadow-xl">
        {/* Modern Header Section */}
        <div className="bg-gradient-to-r from-[var(--police-blue)] to-blue-600 text-white px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold">My Reports</h1>
              <p className="text-blue-100 text-sm">Track your civic contributions</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <BarChart3 className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Summary Stats Section */}
        <div className="px-4 -mt-6 mb-6">
          <Card className="bg-gradient-to-br from-white to-gray-50 border-gray-200 shadow-lg">
            <CardContent className="p-5">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{allReports.length}</p>
                  <p className="text-sm text-gray-600">Total</p>
                </div>
                <div>
                  <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{verifiedReports.length}</p>
                  <p className="text-sm text-gray-600">Verified</p>
                </div>
                <div>
                  <div className="bg-yellow-100 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{pendingReports.length}</p>
                  <p className="text-sm text-gray-600">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="px-4 pb-6">{/* Filter Tabs Section */}

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-gray-100 p-1 rounded-xl shadow-inner">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-[var(--police-blue)] rounded-lg font-medium transition-all"
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="pending" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-yellow-600 rounded-lg font-medium transition-all"
              >
                Pending
              </TabsTrigger>
              <TabsTrigger 
                value="verified" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-green-600 rounded-lg font-medium transition-all"
              >
                Verified
              </TabsTrigger>
              <TabsTrigger 
                value="rejected" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-red-600 rounded-lg font-medium transition-all"
              >
                Rejected
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              {allReports.length === 0 ? (
                <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-dashed border-gray-300 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No reports yet</h3>
                    <p className="text-gray-600 mb-6">Start making a difference in your community by reporting violations</p>
                    <Button className="bg-gradient-to-r from-[var(--police-blue)] to-blue-600 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-xl shadow-lg transition-all">
                      Submit Your First Report
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="max-h-96 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-2">
                  {allReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="mt-6">
              {pendingReports.length === 0 ? (
                <Card className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-dashed border-yellow-300 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="h-8 w-8 text-yellow-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No pending reports</h3>
                    <p className="text-gray-600">All your reports have been processed</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="max-h-96 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-2">
                  {pendingReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="verified" className="mt-6">
              {verifiedReports.length === 0 ? (
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-dashed border-green-300 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No verified reports yet</h3>
                    <p className="text-gray-600">Keep reporting to earn verification badges</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="max-h-96 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-2">
                  {verifiedReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="rejected" className="mt-6">
              {rejectedReports.length === 0 ? (
                <Card className="bg-gradient-to-br from-red-50 to-rose-50 border-2 border-dashed border-red-300 shadow-lg">
                  <CardContent className="p-8 text-center">
                    <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <XCircle className="h-8 w-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">No rejected reports</h3>
                    <p className="text-gray-600">Great job maintaining quality reports!</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="max-h-96 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pr-2">
                  {rejectedReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
