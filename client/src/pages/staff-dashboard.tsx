import { Link } from "wouter";
import { ClipboardList, MessageSquare, Phone, TrendingUp, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const kpiCards = [
  {
    title: "Active Requests",
    value: "12",
    change: "+3 from yesterday",
    icon: ClipboardList,
    trend: "up",
  },
  {
    title: "Avg Response Time",
    value: "8 min",
    change: "-2 min from yesterday",
    icon: Clock,
    trend: "down",
  },
  {
    title: "Completed Today",
    value: "28",
    change: "+5 from yesterday",
    icon: CheckCircle2,
    trend: "up",
  },
  {
    title: "Urgent Items",
    value: "3",
    change: "Needs attention",
    icon: AlertCircle,
    trend: "urgent",
  },
];

const recentRequests = [
  {
    id: "1",
    type: "Housekeeping",
    room: "305",
    guest: "John Smith",
    priority: "high",
    status: "in-progress",
    time: "10 min ago",
  },
  {
    id: "2",
    type: "Maintenance",
    room: "412",
    guest: "Sarah Johnson",
    priority: "urgent",
    status: "new",
    time: "15 min ago",
  },
  {
    id: "3",
    type: "Concierge",
    room: "207",
    guest: "Mike Davis",
    priority: "normal",
    status: "in-progress",
    time: "25 min ago",
  },
];

export default function StaffDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of hotel operations and guest services
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs">{kpi.title}</CardDescription>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1" data-testid={`kpi-${kpi.title.toLowerCase().replace(/\s+/g, "-")}`}>
                {kpi.value}
              </div>
              <p
                className={`text-xs ${
                  kpi.trend === "up"
                    ? "text-status-online"
                    : kpi.trend === "down"
                    ? "text-status-online"
                    : "text-status-busy"
                }`}
              >
                {kpi.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Requests */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Requests</CardTitle>
                <CardDescription>Latest service requests from guests</CardDescription>
              </div>
              <Link href="/staff/requests">
                <a className="text-sm text-primary hover:underline" data-testid="link-view-all-requests">
                  View All
                </a>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-start justify-between p-3 rounded-lg border hover-elevate transition-all"
                  data-testid={`request-${request.id}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{request.type}</span>
                      <Badge
                        variant={request.priority === "urgent" ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {request.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Room {request.room} • {request.guest}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{request.time}</p>
                  </div>
                  <Badge
                    variant={request.status === "new" ? "default" : "outline"}
                    className="text-xs"
                  >
                    {request.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
            <CardDescription>Completion rates for today</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Housekeeping</span>
                <span className="font-medium">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Maintenance</span>
                <span className="font-medium">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Concierge</span>
                <span className="font-medium">95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Front Desk</span>
                <span className="font-medium">90%</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
          <Link href="/staff/messages">
            <a data-testid="link-quick-messages">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Messages</CardTitle>
                      <CardDescription className="text-xs">5 unread</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </a>
          </Link>
        </Card>

        <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
          <Link href="/staff/calls">
            <a data-testid="link-quick-calls">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-status-online/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-status-online" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Call Logs</CardTitle>
                      <CardDescription className="text-xs">18 today</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </a>
          </Link>
        </Card>

        <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
          <Link href="/staff/analytics">
            <a data-testid="link-quick-analytics">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Analytics</CardTitle>
                      <CardDescription className="text-xs">View insights</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </a>
          </Link>
        </Card>
      </div>
    </div>
  );
}
