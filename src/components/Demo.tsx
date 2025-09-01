import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { CalendarIcon, Clock, MapPin } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const Demo = () => {
  const [selectedDate, setSelectedDate] = useState();
  const [selectedTime, setSelectedTime] = useState("");
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    email: "",
    companyName: "",
    website: "",
    industry: "",
    businessSize: "",
    goals: [] as string[],
    otherGoals: "",
    currentManagement: "",
    painPoints: ""
  });

  const timeSlots = [
    "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM",
    "08:30 PM", "09:00 PM", "09:30 PM", "10:00 PM"
  ];

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    if (selectedDate && time) {
      setShowBookingForm(true);
    }
  };

  const handleGoalChange = (goal, checked) => {
    setFormData(prev => ({
      ...prev,
      goals: checked
        ? [...prev.goals, goal]
        : prev.goals.filter(g => g !== goal)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Booking submitted:", { selectedDate, selectedTime, formData });
  };

  if (showBookingForm) {
    return (
      <section id="demo" className="py-20 bg-gradient-to-b from-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-gradient">Book a Free Demo – Meet Your 24/7 AI Employee</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Let us show you exactly how your business can grow with AI automation.
            </p>
          </div>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-primary">
            <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <div className="flex items-center space-x-2 text-primary">
                <CalendarIcon className="h-5 w-5" />
                <span className="font-semibold">
                  {selectedDate && format(selectedDate, "PPP")} at {selectedTime}
                </span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground mt-2">
                <Clock className="h-4 w-4" />
                <span>30 Minutes</span>
                <MapPin className="h-4 w-4 ml-4" />
                <span>Asia/Calcutta (GMT+5:30)</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="firstName" className="text-foreground">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
                    className="mt-2"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="mt-2"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="mt-2"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="companyName" className="text-foreground">Company Name</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="website" className="text-foreground">Website (if any)</Label>
                  <Input
                    id="website"
                    value={formData.website}
                    onChange={(e) => setFormData(prev => ({ ...prev, website: e.target.value }))}
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label className="text-foreground">Industry Type (Choose one)</Label>
                <Select value={formData.industry} onValueChange={(value) => setFormData(prev => ({ ...prev, industry: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plumbing">Plumbing</SelectItem>
                    <SelectItem value="hvac">HVAC</SelectItem>
                    <SelectItem value="roofing">Roofing</SelectItem>
                    <SelectItem value="electrical">Electrical</SelectItem>
                    <SelectItem value="lawncare">Lawn Care</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-foreground">Business Size:</Label>
                <Select value={formData.businessSize} onValueChange={(value) => setFormData(prev => ({ ...prev, businessSize: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select business size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="solo">Solo</SelectItem>
                    <SelectItem value="2-5">2–5 Employees</SelectItem>
                    <SelectItem value="6-20">6–20 Employees</SelectItem>
                    <SelectItem value="21+">21+ Employees</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-foreground">What would you like to achieve from this demo? (Select all that apply)</Label>
                <div className="mt-3 space-y-3">
                  {[
                    "Get more Online reviews (so that your business looks more credible and ranks higher locally)",
                    "Automate Appointment booking (so that leads are captured even after business hours)",
                    "Reduce Missed calls (so that you never lose a potential customer)",
                    "Use a 24/7 AI Assistant (so that your business works while you sleep)",
                    "Reduce Admin workload (so that your team can focus on high-value tasks)",
                    "Increase Leads and Conversions (so that marketing efforts result in real revenue)"
                  ].map((goal, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Checkbox
                        id={`goal-${index}`}
                        checked={formData.goals.includes(goal)}
                        onCheckedChange={(checked) => handleGoalChange(goal, checked)}
                      />
                      <Label htmlFor={`goal-${index}`} className="text-sm text-muted-foreground leading-relaxed">
                        {goal}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="currentManagement" className="text-foreground">How are you currently managing appointments, reviews, and inquiries?</Label>
                <Textarea
                  id="currentManagement"
                  value={formData.currentManagement}
                  onChange={(e) => setFormData(prev => ({ ...prev, currentManagement: e.target.value }))}
                  className="mt-2"
                  placeholder="Tell us about your current process..."
                />
              </div>

              <div>
                <Label htmlFor="painPoints" className="text-foreground">What specific pain points would you like us to focus on during the demo?</Label>
                <Textarea
                  id="painPoints"
                  value={formData.painPoints}
                  onChange={(e) => setFormData(prev => ({ ...prev, painPoints: e.target.value }))}
                  className="mt-2"
                  placeholder="Describe your main challenges..."
                />
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox id="consent" required />
                <Label htmlFor="consent" className="text-sm text-muted-foreground">
                  I agree to be contacted for the Demo and further communication.
                </Label>
              </div>

              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowBookingForm(false)}
                  className="btn-ghost"
                >
                  Back to Calendar
                </Button>
                <Button type="submit" className="btn-hero flex-1">
                  Book Demo
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-20 bg-gradient-to-b from-background to-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Cut costs, Boost revenue, and Streamline Operations effortlessly.</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-2">
            See how AI Employee can transform your business.
          </p>
          <h3 className="text-2xl font-bold text-primary mb-6">Book a Free demo Now</h3>
          <p className="text-muted-foreground">
            No Risk, No Commitment—Just a Smarter, More Profitable Way to Grow Your Business!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calendar */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-primary">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Select Date & Time</h3>
                  <div className="text-sm text-muted-foreground">30 Mins</div>
                </div>

                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className={cn("p-3 pointer-events-auto border rounded-lg")}
                  fromDate={new Date()}
                />
              </div>

              {selectedDate && (
                <div>
                  <h4 className="text-md font-semibold text-foreground mb-3">
                    {format(selectedDate, "EEEE, MMMM d, yyyy")}
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        className={cn(
                          "text-sm py-2",
                          selectedTime === time ? "btn-hero" : "btn-ghost"
                        )}
                        onClick={() => handleTimeSelect(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div className="text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>GMT+05:30 Asia/Calcutta (GMT+5:30)</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Demo Info */}
          <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border transition-all duration-300 hover:shadow-lg hover:border-primary">
            <h3 className="text-xl font-bold text-foreground mb-4">What You'll Get in This Demo:</h3>
            <div className="space-y-4">
              {[
                "Live demonstration of AI Employee handling calls and chats",
                "See how it captures leads and books appointments automatically",
                "Learn how it manages your reputation and reviews",
                "Personalized setup walkthrough for your business",
                "Custom pricing based on your specific needs",
                "Q&A session to address your unique challenges"
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <h4 className="font-semibold text-primary mb-2">100% Money Back Guarantee</h4>
              <p className="text-sm text-muted-foreground">
                Try AI Employee today—no commitments, just results. See how it can transform your business in just a few days!
              </p>
            </div>

            <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <h4 className="font-semibold text-accent mb-2">Special Launch Offer</h4>
              <p className="text-sm text-muted-foreground">
                Get your first 7 days free – no risk, no commitment, no pressure to continue.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Demo;
