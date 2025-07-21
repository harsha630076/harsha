import React from "react";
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
  BarChart3,
  ChevronDown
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
    const [isExpanded, setIsExpanded] = React.useState(false);
    
    const getViolationEmoji = (type: string) => {
      switch (type.toLowerCase()) {
        case 'parking': return '🚗';
        case 'traffic': return '🚦';
        case 'noise': return '🔊';
        case 'waste': return '🗑️';
        case 'construction': return '🚧';
        default: return '⚠️';
      }
    };

    const getStatusBadge = (status: string) => {
      switch (status) {
        case "verified": 
          return <div className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">✓ Verified</div>;
        case "rejected": 
          return <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">✕ Rejected</div>;
        default: 
          return <div className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-medium">⏱ Pending</div>;
      }
    };

    return (
      <Card className="shadow-md hover:shadow-lg transition-all duration-200 mb-4 bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          <div className="flex" style={{ minHeight: '100px' }}>
            {/* Thumbnail Section */}
            <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center flex-shrink-0">
              {report.mediaUrl ? (
                report.mediaType === "image" ? (
                  <img
                    src={report.mediaUrl}
                    alt="Evidence"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-center text-white">
                      <FileText className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-xs">Video</span>
                    </div>
                  </div>
                )
              ) : (
                <span className="text-2xl">{getViolationEmoji(report.violationType)}</span>
              )}
            </div>

            {/* Content Section */}
            <div className="flex-1 p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-base line-clamp-1 mb-1">{report.title}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">📍 {report.location}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>📅 {new Date(report.createdAt).toLocaleDateString('en-IN', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <AlertTriangle className="h-3 w-3" />
                      <span className="capitalize">🚨 {report.violationType} violation</span>
                    </div>
                  </div>
                </div>
                <div className="ml-3 flex flex-col items-end space-y-2">
                  {report.status === "verified" && report.points > 0 && (
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
                      <Star className="h-3 w-3" />
                      <span>{report.points}</span>
                    </div>
                  )}
                  {getStatusBadge(report.status)}
                </div>
              </div>

              {/* Expand/Collapse Button */}
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <span>{isExpanded ? 'Show less' : 'View details'}</span>
                  <ChevronDown className={`h-3 w-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-gray-100 space-y-2">
                  <div className="text-sm text-gray-700">
                    <p className="font-medium mb-1">Description:</p>
                    <p className="text-xs leading-relaxed">{report.description}</p>
                  </div>
                  
                  {report.status === "verified" && report.verifiedAt && (
                    <div className="bg-green-50 p-2 rounded-lg">
                      <p className="text-xs text-green-800">
                        <strong>Verified:</strong> {new Date(report.verifiedAt).toLocaleDateString('en-IN', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  )}
                  
                  {report.mediaUrl && (
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <p className="text-xs text-blue-800">
                        <strong>Evidence:</strong> {report.mediaType === 'image' ? 'Photo' : 'Video'} attached
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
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

        {/* Compact Stats Section */}
        <div className="px-4 -mt-4 mb-4">
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4">
            <div className="grid grid-cols-4 gap-3">
              <div className="text-center">
                <div className="text-xl font-bold text-gray-800">{allReports.length}</div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <FileText className="h-3 w-3 mr-1 text-blue-500" />
                  Total
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-green-600">{verifiedReports.length}</div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                  Verified
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-yellow-600">{pendingReports.length}</div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <Clock className="h-3 w-3 mr-1 text-yellow-500" />
                  Pending
                </div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-purple-600">
                  {allReports.length > 0 ? Math.round((verifiedReports.length / allReports.length) * 100) : 0}%
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <TrendingUp className="h-3 w-3 mr-1 text-purple-500" />
                  Success
                </div>
              </div>
            </div>
          </div>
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
