import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Scale, Users, Home, Briefcase, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface Right {
  id: string;
  title: string;
  icon: React.ReactNode;
  summary: string;
  details: string[];
  color: string;
}

const rights: Right[] = [
  {
    id: "1",
    title: "Right to Equality",
    icon: <Scale className="w-8 h-8" />,
    summary: "All citizens are equal before the law. No discrimination based on religion, race, caste, sex, or place of birth.",
    details: [
      "Equal treatment in public places",
      "Equal opportunity in public employment",
      "Abolition of untouchability",
      "No discrimination in shops, restaurants, or public spaces"
    ],
    color: "text-blue-500"
  },
  {
    id: "2",
    title: "Right to Freedom",
    icon: <Users className="w-8 h-8" />,
    summary: "Freedom of speech, expression, assembly, association, movement, and residence.",
    details: [
      "Freedom to speak and express yourself",
      "Freedom to form associations and unions",
      "Freedom to move anywhere in India",
      "Freedom to practice any profession or trade"
    ],
    color: "text-green-500"
  },
  {
    id: "3",
    title: "Right Against Exploitation",
    icon: <Heart className="w-8 h-8" />,
    summary: "Protection against human trafficking, forced labor, and child labor in hazardous work.",
    details: [
      "No human trafficking or forced labor",
      "Children under 14 cannot work in factories",
      "Protection from slavery and bonded labor",
      "Right to fair wages and working conditions"
    ],
    color: "text-red-500"
  },
  {
    id: "4",
    title: "Right to Education",
    icon: <BookOpen className="w-8 h-8" />,
    summary: "Free and compulsory education for all children aged 6 to 14 years.",
    details: [
      "Free education up to age 14",
      "Right to quality education",
      "No discrimination in admission",
      "Midday meals in government schools"
    ],
    color: "text-purple-500"
  },
  {
    id: "5",
    title: "Right to Work",
    icon: <Briefcase className="w-8 h-8" />,
    summary: "Right to work, fair wages, and humane working conditions under MGNREGA and labor laws.",
    details: [
      "100 days of guaranteed work (MGNREGA)",
      "Minimum wage protection",
      "Safe working conditions",
      "Protection against unfair dismissal"
    ],
    color: "text-orange-500"
  },
  {
    id: "6",
    title: "Right to Property & Land",
    icon: <Home className="w-8 h-8" />,
    summary: "Protection of property rights and fair compensation for land acquisition.",
    details: [
      "Right to own property",
      "Fair compensation for acquired land",
      "Protection against illegal eviction",
      "Land rights for women and marginalized groups"
    ],
    color: "text-indigo-500"
  }
];

const Learn = () => {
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
            <BookOpen className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Know Your Rights</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Intro Card */}
          <Card className="p-6 gradient-card border-2 border-primary/20 animate-fade-in">
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Your Fundamental Rights
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Every citizen of India has fundamental rights guaranteed by the Constitution. 
              Understanding these rights empowers you to stand up for justice and seek help when needed.
            </p>
          </Card>

          {/* Rights Cards */}
          {rights.map((right, index) => (
            <Card 
              key={right.id}
              className="p-6 shadow-soft hover:shadow-strong transition-smooth cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="space-y-4">
                {/* Header with Icon */}
                <div className="flex items-start gap-4">
                  <div className={`${right.color} mt-1`}>
                    {right.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {right.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {right.summary}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-foreground mb-3">
                    What this means for you:
                  </p>
                  <ul className="space-y-2">
                    {right.details.map((detail, idx) => (
                      <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                        <span className={`${right.color} mt-0.5 text-lg`}>✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-4 pt-4">
            <Card className="p-6 gradient-primary text-white shadow-strong">
              <h3 className="text-lg font-bold mb-2">Test Your Knowledge</h3>
              <p className="text-sm mb-4 text-white/90">
                Take a quiz and earn badges while learning about your civic rights!
              </p>
              <Button asChild variant="secondary">
                <Link to="/quiz">Start Quiz</Link>
              </Button>
            </Card>

            <Card className="p-6 bg-gradient-secondary text-white shadow-strong">
              <h3 className="text-lg font-bold mb-2">Need Help?</h3>
              <p className="text-sm mb-4 text-white/90">
                Talk to our AI assistant about any rights violation you're facing.
              </p>
              <Button asChild variant="secondary">
                <Link to="/chat">Get Help Now</Link>
              </Button>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Learn;
