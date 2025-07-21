import { useQuery } from "@tanstack/react-query";
import TopHUD from "@/components/layout/top-hud";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  MapPin, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Calendar,
  Star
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

  const ReportCard = ({ report }: { report: Report }) => (
    <Card className="shadow-sm border border-gray-100 mb-3">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-medium text-gray-800 mb-1">{report.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{report.description}</p>
          </div>
          <Badge className={`ml-3 ${getStatusColor(report.status)} flex items-center space-x-1`}>
            {getStatusIcon(report.status)}
            <span className="capitalize">{report.status}</span>
          </Badge>
        </div>

        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>{report.location}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(report.createdAt)}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span className="capitalize">{report.violationType} Violation</span>
            </div>
            
            {report.status === "verified" && report.points > 0 && (
              <div className="flex items-center space-x-1 text-green-600">
                <Star className="h-4 w-4" />
                <span className="font-medium">+{report.points} pts</span>
              </div>
            )}
          </div>
        </div>

        {report.mediaUrl && (
          <div className="mt-3">
            {report.mediaType === "image" ? (
              <img
                src={report.mediaUrl}
                alt="Evidence"
                className="w-full h-24 object-cover rounded-lg border"
              />
            ) : (
              <div className="w-full h-24 bg-gray-100 rounded-lg border flex items-center justify-center">
                <span className="text-sm text-gray-500">Video Evidence</span>
              </div>
            )}
          </div>
        )}

        {report.status === "verified" && report.verifiedAt && (
          <div className="mt-3 p-2 bg-green-50 rounded-lg">
            <p className="text-xs text-green-700">
              Verified on {formatDate(report.verifiedAt)}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <TopHUD />
      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold text-gray-800">My Reports</h1>
            <Badge variant="outline" className="text-[var(--police-blue)]">
              {allReports.length} Total
            </Badge>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="verified">Verified</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              {allReports.length === 0 ? (
                <Card className="border border-gray-100 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">No reports found</p>
                    <Button className="bg-[var(--police-blue)] hover:bg-[var(--police-light)]">
                      Submit Your First Report
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {allReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="mt-6">
              {pendingReports.length === 0 ? (
                <Card className="border border-gray-100 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No pending reports</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {pendingReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="verified" className="mt-6">
              {verifiedReports.length === 0 ? (
                <Card className="border border-gray-100 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No verified reports yet</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {verifiedReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="rejected" className="mt-6">
              {rejectedReports.length === 0 ? (
                <Card className="border border-gray-100 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <XCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No rejected reports</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {rejectedReports.map((report: Report) => (
                    <ReportCard key={report.id} report={report} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Stats Summary */}
          {allReports.length > 0 && (
            <Card className="mt-6 border border-blue-100 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-[var(--police-blue)]">
                  Reports Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-green-600">
                      {verifiedReports.length}
                    </div>
                    <div className="text-xs text-gray-600">Verified</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-yellow-600">
                      {pendingReports.length}
                    </div>
                    <div className="text-xs text-gray-600">Pending</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-red-600">
                      {rejectedReports.length}
                    </div>
                    <div className="text-xs text-gray-600">Rejected</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}
