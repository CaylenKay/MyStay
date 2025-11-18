import { useState } from "react";
import { Search, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

type Conversation = {
  id: string;
  guestName: string;
  roomNumber: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
};

type Message = {
  id: string;
  sender: "guest" | "staff";
  content: string;
  timestamp: string;
};

const conversations: Conversation[] = [
  {
    id: "1",
    guestName: "John Smith",
    roomNumber: "305",
    lastMessage: "Thank you for the extra towels!",
    timestamp: "5 min ago",
    unread: 2,
  },
  {
    id: "2",
    guestName: "Sarah Johnson",
    roomNumber: "412",
    lastMessage: "Is the maintenance team coming soon?",
    timestamp: "12 min ago",
    unread: 1,
  },
  {
    id: "3",
    guestName: "Mike Davis",
    roomNumber: "207",
    lastMessage: "Great recommendations, thanks!",
    timestamp: "1 hour ago",
    unread: 0,
  },
];

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "guest",
    content: "Hi, I need some extra towels please",
    timestamp: "10:30 AM",
  },
  {
    id: "2",
    sender: "staff",
    content: "Of course! I'll send housekeeping to your room right away.",
    timestamp: "10:31 AM",
  },
  {
    id: "3",
    sender: "guest",
    content: "Thank you for the extra towels!",
    timestamp: "10:45 AM",
  },
];

export default function StaffMessages() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(
    conversations[0].id
  );
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setNewMessage("");
  };

  const currentConversation = conversations.find((c) => c.id === selectedConversation);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Messages</h1>
        <p className="text-muted-foreground">
          Chat with guests and manage conversations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-16rem)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1 flex flex-col">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
                data-testid="input-search-conversations"
              />
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {conversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-all mb-2 hover-elevate ${
                    selectedConversation === conv.id ? "bg-accent" : ""
                  }`}
                  data-testid={`conversation-${conv.id}`}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {conv.guestName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-medium text-sm truncate">{conv.guestName}</p>
                        {conv.unread > 0 && (
                          <Badge className="h-5 px-2 text-xs">{conv.unread}</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Room {conv.roomNumber}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {conv.lastMessage}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{conv.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>

        {/* Message Thread */}
        <Card className="lg:col-span-2 flex flex-col">
          {currentConversation ? (
            <>
              <div className="p-4 border-b">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {currentConversation.guestName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{currentConversation.guestName}</p>
                    <p className="text-sm text-muted-foreground">
                      Room {currentConversation.roomNumber}
                    </p>
                  </div>
                </div>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {mockMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.sender === "staff" ? "flex-row-reverse" : ""
                      }`}
                    >
                      {message.sender === "guest" && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-xs">
                            {currentConversation.guestName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`flex flex-col ${
                          message.sender === "staff" ? "items-end" : "items-start"
                        } max-w-[70%]`}
                      >
                        <Card
                          className={`px-4 py-2 ${
                            message.sender === "staff"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                        </Card>
                        <span className="text-xs text-muted-foreground mt-1 px-1">
                          {message.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-4 border-t">
                <form onSubmit={handleSend} className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    data-testid="input-staff-message"
                  />
                  <Button type="submit" size="icon" data-testid="button-send-message">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Select a conversation to view messages
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
