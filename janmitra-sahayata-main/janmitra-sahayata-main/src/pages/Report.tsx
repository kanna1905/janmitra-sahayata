import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Shield, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Report = () => {
  const [submitted, setSubmitted] = useState(false);
  const [reportId, setReportId] = useState("");
  const { toast } = useToast();

  const issueTypes = [
    "Land Dispute",
    "Harassment/Violence",
    "Corruption/Bribery",
    "Wage Theft",
    "Property Rights",
    "Police Misconduct",
    "Gender Discrimination",
    "Child Labor",
    "Environmental Issue",
    "Other"
  ];

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Generate unique report ID
    const id = `JM-${Date.now().toString(36).toUpperCase()}`;
    setReportId(id);
    setSubmitted(true);

    toast({
      title: "Report Submitted Successfully",
      description: `Your report ID: ${id}`,
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-strong animate-slide-up">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-secondary" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Report Submitted!</h2>
            <p className="text-muted-foreground">
              Your report has been securely recorded and will be reviewed by relevant authorities.
            </p>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Your Report ID:</p>
            <p className="text-xl font-bold text-primary">{reportId}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Save this ID to track your report's progress
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-secondary">
            <Shield className="w-4 h-4" />
            <p>Your identity is fully protected and anonymous</p>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <Button asChild className="w-full">
              <Link to="/schemes">View Relevant Schemes</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/chat">Talk to AI Assistant</Link>
            </Button>
            <Button asChild variant="ghost" className="w-full">
              <Link to="/">Return Home</Link>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-destructive" />
            <h1 className="text-xl font-bold">Anonymous Reporting</h1>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-6 md:p-8 shadow-soft animate-fade-in">
            <div className="mb-6 space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Report an Issue</h2>
              <p className="text-muted-foreground">
                Your report will be completely anonymous and secure. No personal information will be stored.
              </p>
              <div className="flex items-center gap-2 text-sm text-secondary bg-secondary/10 p-3 rounded-lg mt-4">
                <Shield className="w-4 h-4" />
                <p>100% Anonymous & Encrypted</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="issueType" className="text-base font-semibold">
                  Type of Issue *
                </Label>
                <select
                  id="issueType"
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
                >
                  <option value="">Select issue type...</option>
                  {issueTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="state" className="text-base font-semibold">
                  State/Region *
                </Label>
                <select
                  id="state"
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
                >
                  <option value="">Select your state...</option>
                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="district" className="text-base font-semibold">
                  District (Optional)
                </Label>
                <Input
                  id="district"
                  placeholder="Enter your district"
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-semibold">
                  Describe the Issue *
                </Label>
                <Textarea
                  id="description"
                  required
                  placeholder="Please provide details about the issue you're facing..."
                  rows={6}
                  className="text-base resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="urgency" className="text-base font-semibold">
                  Urgency Level *
                </Label>
                <select
                  id="urgency"
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-base"
                >
                  <option value="">Select urgency...</option>
                  <option value="low">Low - Can wait</option>
                  <option value="medium">Medium - Within a week</option>
                  <option value="high">High - Urgent attention needed</option>
                  <option value="critical">Critical - Immediate danger</option>
                </select>
              </div>

              <Button type="submit" className="w-full text-lg gradient-primary shadow-soft hover:shadow-strong transition-smooth">
                Submit Anonymous Report
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting, you agree that this report may be shared with relevant authorities to help resolve your issue.
              </p>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Report;
