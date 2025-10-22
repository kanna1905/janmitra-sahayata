import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ExternalLink, Phone, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Scheme {
  id: string;
  name: string;
  category: string;
  description: string;
  eligibility: string[];
  benefits: string;
  applyUrl: string;
  helpline: string;
}

const schemes: Scheme[] = [
  {
    id: "1",
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    category: "Agriculture",
    description: "Financial assistance of ₹6,000 per year to farmer families in three equal installments.",
    eligibility: [
      "All landholding farmer families",
      "Small and marginal farmers",
      "Family income below certain threshold"
    ],
    benefits: "₹6,000 per year (₹2,000 every 4 months)",
    applyUrl: "https://pmkisan.gov.in/",
    helpline: "155261 / 011-24300606"
  },
  {
    id: "2",
    name: "Ayushman Bharat (PM-JAY)",
    category: "Healthcare",
    description: "Free health insurance coverage of ₹5 lakhs per family per year for secondary and tertiary hospitalization.",
    eligibility: [
      "Poor and vulnerable families",
      "Based on SECC database",
      "No age limit"
    ],
    benefits: "₹5 lakh health cover per family per year",
    applyUrl: "https://pmjay.gov.in/",
    helpline: "14555"
  },
  {
    id: "3",
    name: "MGNREGA (Rural Employment Guarantee)",
    category: "Employment",
    description: "Guaranteed 100 days of wage employment in a financial year to rural households.",
    eligibility: [
      "Rural households",
      "Adult members willing to do unskilled manual work",
      "Job card required"
    ],
    benefits: "100 days of guaranteed wage employment",
    applyUrl: "https://nrega.nic.in/",
    helpline: "1800-345-22-44"
  },
  {
    id: "4",
    name: "Beti Bachao Beti Padhao",
    category: "Women & Child",
    description: "Scheme to address declining Child Sex Ratio and promote girls' education and empowerment.",
    eligibility: [
      "Girl child",
      "Parents/guardians",
      "Focus on select districts"
    ],
    benefits: "Education support, awareness programs, financial assistance",
    applyUrl: "https://wcd.nic.in/bbbp-schemes",
    helpline: "011-23388612"
  }
];

const Schemes = () => {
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
            <ChevronRight className="h-6 w-6 text-accent" />
            <h1 className="text-xl font-bold">Government Schemes</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Info Card */}
          <Card className="p-6 bg-accent/10 border-accent/30 animate-fade-in">
            <h2 className="text-lg font-semibold text-accent mb-2">
              Schemes & Benefits for You
            </h2>
            <p className="text-sm text-muted-foreground">
              Based on your profile and location, here are government schemes you may be eligible for. 
              Click on any scheme to learn more and apply directly.
            </p>
          </Card>

          {/* Schemes List */}
          {schemes.map((scheme, index) => (
            <Card 
              key={scheme.id} 
              className="p-6 shadow-soft hover:shadow-strong transition-smooth animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {scheme.name}
                      </h3>
                      <span className="inline-block mt-1 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                        {scheme.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {scheme.description}
                  </p>
                </div>

                {/* Benefits */}
                <div className="bg-secondary/10 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-secondary mb-1">Benefits:</p>
                  <p className="text-sm text-foreground">{scheme.benefits}</p>
                </div>

                {/* Eligibility */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Eligibility:</p>
                  <ul className="space-y-1">
                    {scheme.eligibility.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button 
                    asChild 
                    className="flex-1 gradient-primary"
                  >
                    <a href={scheme.applyUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Apply Now
                    </a>
                  </Button>
                  
                  <Button 
                    asChild 
                    variant="secondary"
                    className="flex-1"
                  >
                    <a href={`tel:${scheme.helpline}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Call Helpline
                    </a>
                  </Button>
                </div>

                {/* Helpline */}
                <p className="text-xs text-muted-foreground">
                  Helpline: <span className="font-medium">{scheme.helpline}</span>
                </p>
              </div>
            </Card>
          ))}

          {/* Need Help Card */}
          <Card className="p-6 bg-gradient-primary text-white shadow-strong">
            <h3 className="text-lg font-bold mb-2">Need Help Applying?</h3>
            <p className="text-sm mb-4 text-white/90">
              Our AI assistant can guide you through the application process in your language.
            </p>
            <Button asChild variant="secondary">
              <Link to="/chat">
                Talk to AI Assistant
              </Link>
            </Button>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Schemes;
