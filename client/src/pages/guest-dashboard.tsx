import { Link } from "wouter";
import { Hotel, MessageSquare, Phone, ClipboardList, Utensils, FileText, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";

const serviceCards = [
  {
    title: "Housekeeping",
    description: "Request cleaning, towels, or amenities",
    icon: ClipboardList,
    href: "/guest/services?type=housekeeping",
    color: "text-blue-500",
  },
  {
    title: "Maintenance",
    description: "Report issues or request repairs",
    icon: ClipboardList,
    href: "/guest/services?type=maintenance",
    color: "text-orange-500",
  },
  {
    title: "Concierge",
    description: "Get recommendations and assistance",
    icon: ClipboardList,
    href: "/guest/services?type=concierge",
    color: "text-purple-500",
  },
  {
    title: "Room Service",
    description: "Order food and beverages",
    icon: Utensils,
    href: "/guest/orders",
    color: "text-green-500",
  },
];

export default function GuestDashboard() {
  const guestEmail = localStorage.getItem("guestEmail") || "Guest";
  const guestName = localStorage.getItem("guestName") || "Guest";
  const reservationCode = localStorage.getItem("reservationCode") || "";

  const handleLogout = () => {
    localStorage.removeItem("guestId");
    localStorage.removeItem("guestEmail");
    localStorage.removeItem("guestName");
    localStorage.removeItem("reservationCode");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <Link href="/guest/dashboard">
            <a className="flex items-center gap-2" data-testid="link-home">
              <Hotel className="h-6 w-6 text-primary" />
              <span className="font-serif font-bold text-xl">MyStay</span>
            </a>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              data-testid="button-logout"
              className="h-9 w-9"
            >
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-serif font-bold">
            Welcome Back, {guestName}
          </h1>
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-muted-foreground">{guestEmail}</p>
            <Badge variant="secondary" data-testid="badge-reservation">
              {reservationCode}
            </Badge>
            <Badge className="bg-status-online/10 text-status-online border-status-online/20">
              Standard Member
            </Badge>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
            <Link href="/guest/messages">
              <a data-testid="link-messages">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Messages</CardTitle>
                        <CardDescription>Chat with staff</CardDescription>
                      </div>
                    </div>
                    <Badge>2 new</Badge>
                  </div>
                </CardHeader>
              </a>
            </Link>
          </Card>

          <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
            <Link href="/guest/messages">
              <a data-testid="link-call">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg bg-status-online/10 flex items-center justify-center">
                      <Phone className="h-6 w-6 text-status-online" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">Call Front Desk</CardTitle>
                      <CardDescription>VoIP calling available</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </a>
            </Link>
          </Card>
        </div>

        {/* Services Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Services & Requests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceCards.map((service) => (
              <Card
                key={service.title}
                className="hover-elevate active-elevate-2 transition-all cursor-pointer"
                asChild
              >
                <Link href={service.href}>
                  <a data-testid={`link-service-${service.title.toLowerCase().replace(" ", "-")}`}>
                    <CardHeader>
                      <service.icon className={`h-10 w-10 ${service.color} mb-2`} />
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                  </a>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
            <Link href="/guest/forms">
              <a data-testid="link-forms">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                    <div>
                      <CardTitle className="text-lg">Forms & Feedback</CardTitle>
                      <CardDescription>
                        Pre-arrival requests and post-stay feedback
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </a>
            </Link>
          </Card>

          <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer" asChild>
            <Link href="/guest/profile">
              <a data-testid="link-profile">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <User className="h-8 w-8 text-muted-foreground" />
                    <div>
                      <CardTitle className="text-lg">My Profile</CardTitle>
                      <CardDescription>
                        View and manage your guest profile
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </a>
            </Link>
          </Card>
        </div>
      </main>
    </div>
  );
}
