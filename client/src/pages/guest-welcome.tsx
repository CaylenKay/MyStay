import { useState } from "react";
import { useLocation } from "wouter";
import { Hotel, Search, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/Luxury_hotel_lobby_hero_3acb3649.png";

export default function GuestWelcome() {
  const [, setLocation] = useLocation();
  const [reservationCode, setReservationCode] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // Fetch guest by email
      const response = await fetch(`/api/guests/email/${encodeURIComponent(email)}`);
      
      if (response.ok) {
        const guest = await response.json();
        localStorage.setItem("guestId", guest.id);
        localStorage.setItem("guestEmail", guest.email);
        localStorage.setItem("guestName", guest.name);
        localStorage.setItem("reservationCode", guest.reservationCode || reservationCode);
        setLocation("/guest/dashboard");
      } else {
        toast({
          title: "Guest Not Found",
          description: "Please check your email and try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to access reservation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section with Hotel Image */}
      <div className="relative h-96 md:h-[32rem] overflow-hidden">
        <img
          src={heroImage}
          alt="Luxury hotel lobby"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-white">
            <Hotel className="h-6 w-6" />
            <span className="font-serif font-bold text-xl">MyStay</span>
          </div>
          <ThemeToggle />
        </div>

        {/* Welcome Content */}
        <div className="absolute inset-0 flex items-end justify-center pb-12 px-4">
          <Card className="w-full max-w-md backdrop-blur-xl bg-card/95 shadow-2xl">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <KeyRound className="h-5 w-5 text-primary" />
                <CardTitle className="text-2xl font-serif">Welcome to MyStay</CardTitle>
              </div>
              <CardDescription>
                Access your reservation and hotel services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCheckIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-testid="input-guest-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reservation">Reservation Code</Label>
                  <Input
                    id="reservation"
                    placeholder="e.g., ABC123"
                    value={reservationCode}
                    onChange={(e) => setReservationCode(e.target.value)}
                    required
                    data-testid="input-reservation-code"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-check-in">
                  <Search className="h-4 w-4 mr-2" />
                  {isLoading ? "Checking..." : "Access My Stay"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Features Section */}
      <div className="flex-1 bg-background py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-12">
            Everything You Need for a Perfect Stay
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <MessageSquare className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Real-Time Support</CardTitle>
                <CardDescription>
                  Instant messaging with our staff and VoIP calling to the front desk
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <ClipboardList className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Service Requests</CardTitle>
                <CardDescription>
                  Request housekeeping, maintenance, or concierge services with a tap
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <Utensils className="h-10 w-10 text-primary mb-2" />
                <CardTitle>In-Room Dining</CardTitle>
                <CardDescription>
                  Browse our menu and order room service directly to your room
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

import { MessageSquare, ClipboardList, Utensils } from "lucide-react";
