import { Link } from "wouter";
import { Hotel, ArrowLeft, User, Mail, Phone, Calendar, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export default function GuestProfile() {
  const guestEmail = localStorage.getItem("guestEmail") || "guest@example.com";
  const reservationCode = localStorage.getItem("reservationCode") || "ABC123";

  const mockProfile = {
    name: "John Smith",
    email: guestEmail,
    phone: "+1 (555) 123-4567",
    loyaltyTier: "Standard",
    checkIn: "Nov 18, 2025",
    checkOut: "Nov 22, 2025",
    roomNumber: "305",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="flex items-center justify-between p-4 max-w-3xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/guest/dashboard">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Hotel className="h-5 w-5 text-primary" />
            <span className="font-serif font-bold text-xl">MyStay</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {mockProfile.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1">{mockProfile.name}</h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" data-testid="badge-reservation">
                    {reservationCode}
                  </Badge>
                  <Badge className="bg-status-online/10 text-status-online border-status-online/20">
                    {mockProfile.loyaltyTier} Member
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Contact Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium" data-testid="text-email">{mockProfile.email}</p>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium" data-testid="text-phone">{mockProfile.phone}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reservation Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Current Reservation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Room Number</p>
              <p className="text-2xl font-bold" data-testid="text-room-number">{mockProfile.roomNumber}</p>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Check-In</p>
                <p className="font-medium" data-testid="text-check-in">{mockProfile.checkIn}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Check-Out</p>
                <p className="font-medium" data-testid="text-check-out">{mockProfile.checkOut}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loyalty Program */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Loyalty Program
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Current Tier</span>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  {mockProfile.loyaltyTier}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Points Balance</span>
                <span className="font-bold">1,250 pts</span>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Earn more points with every stay to unlock exclusive benefits and upgrades.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
