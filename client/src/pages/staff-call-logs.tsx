import { useState } from "react";
import { Phone, Search, Clock, User, MapPin, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type CallLog = {
  id: string;
  guestName: string;
  roomNumber: string;
  staffName: string;
  duration: string;
  callType: "inbound" | "outbound";
  timestamp: string;
  notes?: string;
};

const mockCallLogs: CallLog[] = [
  {
    id: "1",
    guestName: "John Smith",
    roomNumber: "305",
    staffName: "Jane Doe",
    duration: "3:45",
    callType: "inbound",
    timestamp: "Today at 10:30 AM",
    notes: "Guest requested wake-up call for tomorrow at 7 AM",
  },
  {
    id: "2",
    guestName: "Sarah Johnson",
    roomNumber: "412",
    staffName: "Mike Roberts",
    duration: "2:12",
    callType: "inbound",
    timestamp: "Today at 9:15 AM",
    notes: "Reported AC issue, dispatched maintenance",
  },
  {
    id: "3",
    guestName: "Mike Davis",
    roomNumber: "207",
    staffName: "Lisa Kim",
    duration: "5:30",
    callType: "inbound",
    timestamp: "Yesterday at 3:45 PM",
    notes: "Provided restaurant recommendations and made reservation",
  },
  {
    id: "4",
    guestName: "Emma Wilson",
    roomNumber: "156",
    staffName: "Tom Harris",
    duration: "1:20",
    callType: "outbound",
    timestamp: "Yesterday at 2:10 PM",
    notes: "Called to confirm late checkout request - approved",
  },
];

export default function StaffCallLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedCall, setSelectedCall] = useState<CallLog | null>(null);

  const formatDuration = (duration: string) => {
    return duration;
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Call Logs</h1>
        <p className="text-muted-foreground">
          View and manage VoIP call history with guests
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search call logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
            data-testid="input-search-calls"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full sm:w-48" data-testid="select-call-type">
            <SelectValue placeholder="All Calls" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Calls</SelectItem>
            <SelectItem value="inbound">Inbound</SelectItem>
            <SelectItem value="outbound">Outbound</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Call Logs Table */}
      <div className="space-y-3">
        {mockCallLogs.map((call) => (
          <Card key={call.id} className="hover-elevate transition-all">
            <CardContent className="p-4">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                    call.callType === "inbound"
                      ? "bg-status-online/10 text-status-online"
                      : "bg-primary/10 text-primary"
                  }`}>
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <p className="font-semibold">{call.guestName}</p>
                      <Badge
                        variant={call.callType === "inbound" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {call.callType}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>Room {call.roomNumber}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{call.staffName}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{formatDuration(call.duration)}</span>
                      </div>
                      <span>{call.timestamp}</span>
                    </div>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedCall(call)}
                      data-testid={`button-view-notes-${call.id}`}
                    >
                      <FileText className="h-4 w-4 mr-2" />
                      {call.notes ? "View Notes" : "Add Notes"}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Call Notes</DialogTitle>
                      <DialogDescription>
                        {call.guestName} • Room {call.roomNumber} • {call.timestamp}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                          id="notes"
                          defaultValue={call.notes}
                          rows={6}
                          placeholder="Add notes about this call..."
                          data-testid="textarea-call-notes"
                        />
                      </div>
                      <Button className="w-full" data-testid="button-save-notes">
                        Save Notes
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              {call.notes && (
                <p className="mt-3 text-sm text-muted-foreground pl-14">
                  {call.notes}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {mockCallLogs.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Phone className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No call logs found</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
