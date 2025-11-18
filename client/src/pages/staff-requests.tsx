import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, Clock, User, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type Request = {
  id: string;
  type: string;
  category: string;
  description: string;
  priority: "low" | "normal" | "high" | "urgent";
  status: "new" | "assigned" | "in-progress" | "completed";
  guestName: string;
  roomNumber: string;
  assignedTo?: string;
  createdAt: string;
};

const mockRequests: Request[] = [
  {
    id: "1",
    type: "Housekeeping",
    category: "Cleaning",
    description: "Need extra towels and toiletries",
    priority: "normal",
    status: "new",
    guestName: "John Smith",
    roomNumber: "305",
    createdAt: "10 min ago",
  },
  {
    id: "2",
    type: "Maintenance",
    category: "AC/Heating",
    description: "Air conditioning not working properly",
    priority: "urgent",
    status: "assigned",
    guestName: "Sarah Johnson",
    roomNumber: "412",
    assignedTo: "Mike R.",
    createdAt: "15 min ago",
  },
  {
    id: "3",
    type: "Concierge",
    category: "Recommendations",
    description: "Looking for restaurant recommendations nearby",
    priority: "normal",
    status: "in-progress",
    guestName: "Mike Davis",
    roomNumber: "207",
    assignedTo: "Lisa K.",
    createdAt: "25 min ago",
  },
  {
    id: "4",
    type: "Housekeeping",
    category: "Bedding",
    description: "Request for extra pillows",
    priority: "low",
    status: "completed",
    guestName: "Emma Wilson",
    roomNumber: "156",
    assignedTo: "Tom H.",
    createdAt: "1 hour ago",
  },
];

export default function StaffRequests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");

  const columns = {
    new: mockRequests.filter((r) => r.status === "new"),
    assigned: mockRequests.filter((r) => r.status === "assigned"),
    "in-progress": mockRequests.filter((r) => r.status === "in-progress"),
    completed: mockRequests.filter((r) => r.status === "completed"),
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive";
      case "high":
        return "default";
      case "normal":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Service Requests</h1>
        <p className="text-muted-foreground">
          Manage and track all guest service requests
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search requests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-requests"
          />
        </div>
        <Select value={filterDepartment} onValueChange={setFilterDepartment}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-department">
            <SelectValue placeholder="All Departments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="housekeeping">Housekeeping</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="concierge">Concierge</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterPriority} onValueChange={setFilterPriority}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-priority-filter">
            <SelectValue placeholder="All Priorities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="urgent">Urgent</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="normal">Normal</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(columns).map(([status, requests]) => (
          <div key={status} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold capitalize flex items-center gap-2">
                {status.replace("-", " ")}
                <Badge variant="secondary" className="text-xs">
                  {requests.length}
                </Badge>
              </h3>
            </div>
            <div className="space-y-3">
              {requests.map((request) => (
                <Card
                  key={request.id}
                  className="hover-elevate transition-all cursor-pointer"
                  data-testid={`request-card-${request.id}`}
                >
                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <Badge variant={getPriorityColor(request.priority)} className="text-xs">
                        {request.priority}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {request.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-medium line-clamp-2">
                      {request.description}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 pt-0 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>Room {request.roomNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <User className="h-3 w-3" />
                      <span>{request.guestName}</span>
                    </div>
                    {request.assignedTo && (
                      <div className="flex items-center gap-2 mt-2">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-xs bg-primary/10">
                            {request.assignedTo
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs">{request.assignedTo}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                      <Clock className="h-3 w-3" />
                      <span>{request.createdAt}</span>
                    </div>
                    {status === "new" && (
                      <Button size="sm" className="w-full mt-2" data-testid={`button-assign-${request.id}`}>
                        Assign to Me
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
              {requests.length === 0 && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  No requests
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
