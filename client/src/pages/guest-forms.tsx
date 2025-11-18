import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Hotel, ArrowLeft, FileText, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { ThemeToggle } from "@/components/theme-toggle";

export default function GuestForms() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  
  const [preArrivalNotes, setPreArrivalNotes] = useState("");
  const [feedbackRating, setFeedbackRating] = useState("5");
  const [feedbackComments, setFeedbackComments] = useState("");

  const handlePreArrivalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Received",
      description: "We've noted your pre-arrival preferences.",
    });
    setPreArrivalNotes("");
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank You!",
      description: "Your feedback helps us improve our service.",
    });
    setFeedbackRating("5");
    setFeedbackComments("");
    setTimeout(() => navigate("/guest/dashboard"), 1500);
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
      <main className="max-w-3xl mx-auto p-4 md:p-6">
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-serif font-bold">Forms & Feedback</h1>
          </div>
          <p className="text-muted-foreground">
            Share your preferences and feedback with us
          </p>
        </div>

        <Tabs defaultValue="pre-arrival" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pre-arrival" data-testid="tab-pre-arrival">
              Pre-Arrival
            </TabsTrigger>
            <TabsTrigger value="feedback" data-testid="tab-feedback">
              Post-Stay Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pre-arrival">
            <Card>
              <CardHeader>
                <CardTitle>Pre-Arrival Requests</CardTitle>
                <CardDescription>
                  Let us know if you have any special requests before your arrival
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePreArrivalSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="pre-arrival-notes">Special Requests</Label>
                    <Textarea
                      id="pre-arrival-notes"
                      placeholder="e.g., Early check-in, extra pillows, dietary restrictions..."
                      value={preArrivalNotes}
                      onChange={(e) => setPreArrivalNotes(e.target.value)}
                      rows={6}
                      data-testid="textarea-pre-arrival"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/guest/dashboard")}
                      className="flex-1"
                      data-testid="button-cancel-pre-arrival"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" data-testid="button-submit-pre-arrival">
                      Submit Requests
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Share Your Experience
                </CardTitle>
                <CardDescription>
                  Your feedback helps us provide better service
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFeedbackSubmit} className="space-y-6">
                  <div className="space-y-3">
                    <Label>How would you rate your stay?</Label>
                    <RadioGroup
                      value={feedbackRating}
                      onValueChange={setFeedbackRating}
                      className="flex gap-4"
                    >
                      {["1", "2", "3", "4", "5"].map((rating) => (
                        <div key={rating} className="flex items-center">
                          <RadioGroupItem
                            value={rating}
                            id={`rating-${rating}`}
                            data-testid={`radio-rating-${rating}`}
                          />
                          <Label
                            htmlFor={`rating-${rating}`}
                            className="ml-2 cursor-pointer flex items-center gap-1"
                          >
                            {rating}
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="feedback-comments">Comments</Label>
                    <Textarea
                      id="feedback-comments"
                      placeholder="Tell us about your experience..."
                      value={feedbackComments}
                      onChange={(e) => setFeedbackComments(e.target.value)}
                      rows={6}
                      data-testid="textarea-feedback"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => navigate("/guest/dashboard")}
                      className="flex-1"
                      data-testid="button-cancel-feedback"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1" data-testid="button-submit-feedback">
                      Submit Feedback
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
