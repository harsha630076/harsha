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
    const getGradientClass = (status: string) => {
      switch (status) {
        case "verified":
          return "bg-gradient-to-r from-green-50 to-emerald-50 border-green-200";
        case "rejected":
          return "bg-gradient-to-r from-red-50 to-rose-50 border-red-200";
        default:
          return "bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200";
      }
    };

    return (
      <Card className={`shadow-lg hover:shadow-xl transition-all duration-300 mb-4 ${getGradientClass(report.status)} border-l-4`}>
        <CardContent className="p-5">
          {/* Header Section */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${
                  report.status === 'verified' ? 'bg-green-500' : 
                  report.status === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'
                }`}></div>
                <h3 className="font-bold text-gray-800 text-lg">{report.title}</h3>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{report.description}</p>
            </div>
            <Badge className={`ml-3 ${getStatusColor(report.status)} flex items-center space-x-1 px-3 py-1 shadow-sm`}>
              {getStatusIcon(report.status)}
              <span className="capitalize font-medium">{report.status}</span>
            </Badge>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex items-center space-x-3 p-2 bg-white/70 rounded-lg">
              <div className="bg-blue-100 p-1.5 rounded-lg">
                <MapPin className="h-4 w-4 text-blue-600" />
              </div>
              <span className="text-gray-700 font-medium">{report.location}</span>
            </div>
            
            <div className="flex items-center space-x-3 p-2 bg-white/70 rounded-lg">
              <div className="bg-purple-100 p-1.5 rounded-lg">
                <Calendar className="h-4 w-4 text-purple-600" />
              </div>
              <span className="text-gray-700">{formatDate(report.createdAt)}</span>
            </div>

            <div className="flex items-center justify-between p-2 bg-white/70 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-100 p-1.5 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                </div>
                <span className="capitalize text-gray-700 font-medium">{report.violationType} Violation</span>
              </div>
              
              {report.status === "verified" && report.points > 0 && (
                <div className="flex items-center space-x-1 bg-green-100 px-2 py-1 rounded-full">
                  <Award className="h-4 w-4 text-green-600" />
                  <span className="font-bold text-green-700">+{report.points} pts</span>
                </div>
              )}
            </div>
          </div>

          {/* Media Section */}
          {report.mediaUrl && (
            <div className="mt-4">
              {report.mediaType === "image" ? (
                <div className="relative">
                  <img
                    src={report.mediaUrl}
                    alt="Evidence"
                    className="w-full h-32 object-cover rounded-xl border-2 border-white shadow-md"
                  />
                  <div className="absolute top-2 right-2 bg-black/50 text-white px-2 py-1 rounded-lg text-xs font-medium">
                    Evidence
                  </div>
                </div>
              ) : (
                <div className="w-full h-32 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl border-2 border-white shadow-md flex items-center justify-center">
                  <div className="text-center">
                    <FileText className="h-8 w-8 text-gray-500 mx-auto mb-1" />
                    <span className="text-sm text-gray-600 font-medium">Video Evidence</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Verification Badge */}
          {report.status === "verified" && report.verifiedAt && (
            <div className="mt-4 p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl border border-green-200">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <p className="text-sm text-green-800 font-medium">
                  Verified on {formatDate(report.verifiedAt)}
                </p>
              </div>
            </div>
          )}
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

        {/* Summary Cards Section */}
        <div className="px-4 -mt-6 mb-6">
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Total Reports Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-600 text-sm font-medium">Total Reports</p>
                    <p className="text-2xl font-bold text-blue-700">{allReports.length}</p>
                  </div>
                  <div className="bg-blue-200 p-2 rounded-xl">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Success Rate Card */}
            <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-600 text-sm font-medium">Success Rate</p>
                    <p className="text-2xl font-bold text-green-700">
                      {allReports.length > 0 ? Math.round((verifiedReports.length / allReports.length) * 100) : 0}%
                    </p>
                  </div>
                  <div className="bg-green-200 p-2 rounded-xl">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Stats Card */}
          <Card className="bg-gradient-to-br from-white to-gray-50 border-gray-200 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-700">Reports Breakdown</h3>
                <Eye className="h-4 w-4 text-gray-500" />
              </div>
              
              <div className="space-y-3">
                {/* Verified Progress */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Verified</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{verifiedReports.length}</span>
                </div>
                <Progress value={allReports.length > 0 ? (verifiedReports.length / allReports.length) * 100 : 0} className="h-2 bg-gray-200" />

                {/* Pending Progress */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Pending</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{pendingReports.length}</span>
                </div>
                <Progress value={allReports.length > 0 ? (pendingReports.length / allReports.length) * 100 : 0} className="h-2 bg-gray-200" />

                {/* Rejected Progress */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Rejected</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{rejectedReports.length}</span>
                </div>
                <Progress value={allReports.length > 0 ? (rejectedReports.length / allReports.length) * 100 : 0} className="h-2 bg-gray-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="px-4 pb-6">{/* Filter Tabs Section */}

          <Tabs defaultValue="all" className="w-full">
            {/* Modern Filter Tabs */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <Filter className="h-5 w-5 mr-2 text-[var(--police-blue)]" />
                Filter Reports
              </h2>
            </div>
            
            <TabsList className="grid w-full grid-cols-4 bg-gray-100 p-1 rounded-xl shadow-inner">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-[var(--police-blue)] rounded-lg font-medium transition-all"
              >
                All
                <Badge variant="secondary" className="ml-1 bg-gray-200 text-gray-600 text-xs">
                  {allReports.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="pending" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-yellow-600 rounded-lg font-medium transition-all"
              >
                Pending
                <Badge variant="secondary" className="ml-1 bg-yellow-100 text-yellow-600 text-xs">
                  {pendingReports.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="verified" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-green-600 rounded-lg font-medium transition-all"
              >
                Verified
                <Badge variant="secondary" className="ml-1 bg-green-100 text-green-600 text-xs">
                  {verifiedReports.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger 
                value="rejected" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-red-600 rounded-lg font-medium transition-all"
              >
                Rejected
                <Badge variant="secondary" className="ml-1 bg-red-100 text-red-600 text-xs">
                  {rejectedReports.length}
                </Badge>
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
