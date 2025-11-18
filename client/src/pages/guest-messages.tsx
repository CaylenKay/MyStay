import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { Hotel, Send, Phone, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";

type Message = {
  id: string;
  senderType: "guest" | "staff";
  senderName: string;
  content: string;
  timestamp: Date;
};

const mockMessages: Message[] = [
  {
    id: "1",
    senderType: "staff",
    senderName: "Front Desk",
    content: "Welcome to MyStay! How can we assist you today?",
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: "2",
    senderType: "guest",
    senderName: "You",
    content: "Hi! Could I get some extra towels please?",
    timestamp: new Date(Date.now() - 1800000),
  },
  {
    id: "3",
    senderType: "staff",
    senderName: "Housekeeping",
    content: "Of course! We'll send someone to your room within 15 minutes.",
    timestamp: new Date(Date.now() - 1200000),
  },
];

export default function GuestMessages() {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: Date.now().toString(),
      senderType: "guest",
      senderName: "You",
      content: newMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, message]);
    setNewMessage("");
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link href="/guest/dashboard">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Hotel className="h-5 w-5 text-primary" />
            <div>
              <h1 className="font-semibold">Hotel Staff</h1>
              <p className="text-xs text-muted-foreground">Always here to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="default"
              size="icon"
              className="rounded-full"
              data-testid="button-call-staff"
            >
              <Phone className="h-4 w-4" />
              <span className="sr-only">Call staff</span>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.senderType === "guest" ? "flex-row-reverse" : ""
              }`}
            >
              {message.senderType === "staff" && (
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {message.senderName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={`flex flex-col ${
                  message.senderType === "guest" ? "items-end" : "items-start"
                } max-w-[70%]`}
              >
                {message.senderType === "staff" && (
                  <span className="text-xs text-muted-foreground mb-1 px-1">
                    {message.senderName}
                  </span>
                )}
                <Card
                  className={`px-4 py-2 ${
                    message.senderType === "guest"
                      ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
                      : "bg-muted rounded-2xl rounded-tl-sm"
                  }`}
                  data-testid={`message-${message.id}`}
                >
                  <p className="text-sm">{message.content}</p>
                </Card>
                <span className="text-xs text-muted-foreground mt-1 px-1">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t bg-card p-4">
        <form onSubmit={handleSend} className="max-w-3xl mx-auto">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="flex-1"
              data-testid="input-message"
            />
            <Button type="submit" size="icon" data-testid="button-send">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
