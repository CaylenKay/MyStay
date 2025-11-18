import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Clock, CheckCircle2, Users, Phone } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const requestVolumeData = [
  { day: "Mon", housekeeping: 12, maintenance: 8, concierge: 15, total: 35 },
  { day: "Tue", housekeeping: 15, maintenance: 6, concierge: 12, total: 33 },
  { day: "Wed", housekeeping: 18, maintenance: 10, concierge: 14, total: 42 },
  { day: "Thu", housekeeping: 14, maintenance: 12, concierge: 16, total: 42 },
  { day: "Fri", housekeeping: 20, maintenance: 9, concierge: 18, total: 47 },
  { day: "Sat", housekeeping: 22, maintenance: 7, concierge: 20, total: 49 },
  { day: "Sun", housekeeping: 16, maintenance: 5, concierge: 14, total: 35 },
];

const responseTimeData = [
  { day: "Mon", avgTime: 12 },
  { day: "Tue", avgTime: 10 },
  { day: "Wed", avgTime: 15 },
  { day: "Thu", avgTime: 9 },
  { day: "Fri", avgTime: 11 },
  { day: "Sat", avgTime: 8 },
  { day: "Sun", avgTime: 10 },
];

const departmentData = [
  { name: "Housekeeping", value: 102, color: "hsl(var(--chart-1))" },
  { name: "Maintenance", value: 57, color: "hsl(var(--chart-2))" },
  { name: "Concierge", value: 109, color: "hsl(var(--chart-3))" },
  { name: "Front Desk", value: 45, color: "hsl(var(--chart-4))" },
];

export default function StaffAnalytics() {
  const [dateRange, setDateRange] = useState("7");

  const stats = [
    {
      title: "Total Requests",
      value: "283",
      change: "+12%",
      trend: "up",
      icon: CheckCircle2,
      color: "text-status-online",
    },
    {
      title: "Avg Response Time",
      value: "10.7 min",
      change: "-15%",
      trend: "down",
      icon: Clock,
      color: "text-status-online",
    },
    {
      title: "Completion Rate",
      value: "94%",
      change: "+3%",
      trend: "up",
      icon: TrendingUp,
      color: "text-status-online",
    },
    {
      title: "Active Staff",
      value: "24",
      change: "+2",
      trend: "up",
      icon: Users,
      color: "text-primary",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-muted-foreground">
            Insights and performance metrics for hotel operations
          </p>
        </div>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-48" data-testid="select-date-range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription className="text-xs">{stat.title}</CardDescription>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-1" data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, "-")}`}>
                {stat.value}
              </div>
              <div className="flex items-center gap-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-status-online" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-status-online" />
                )}
                <span className={`text-xs ${stat.color}`}>{stat.change}</span>
                <span className="text-xs text-muted-foreground">vs last period</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Tabs defaultValue="volume" className="space-y-6">
        <TabsList className="grid w-full md:w-auto grid-cols-3">
          <TabsTrigger value="volume" data-testid="tab-volume">
            Request Volume
          </TabsTrigger>
          <TabsTrigger value="response" data-testid="tab-response">
            Response Time
          </TabsTrigger>
          <TabsTrigger value="department" data-testid="tab-department">
            By Department
          </TabsTrigger>
        </TabsList>

        <TabsContent value="volume" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Request Volume by Department</CardTitle>
              <CardDescription>
                Daily breakdown of service requests across all departments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={requestVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Legend />
                  <Bar dataKey="housekeeping" fill="hsl(var(--chart-1))" name="Housekeeping" />
                  <Bar dataKey="maintenance" fill="hsl(var(--chart-2))" name="Maintenance" />
                  <Bar dataKey="concierge" fill="hsl(var(--chart-3))" name="Concierge" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="response" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Average Response Time</CardTitle>
              <CardDescription>
                Daily average time to respond to guest requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={responseTimeData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" label={{ value: "Minutes", angle: -90, position: "insideLeft" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="avgTime"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    name="Avg Response Time (min)"
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="department" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Requests by Department</CardTitle>
                <CardDescription>
                  Distribution of total requests across departments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department Statistics</CardTitle>
                <CardDescription>Detailed breakdown by department</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {departmentData.map((dept) => (
                  <div key={dept.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: dept.color }}
                        />
                        <span className="font-medium">{dept.name}</span>
                      </div>
                      <span className="text-2xl font-bold">{dept.value}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
