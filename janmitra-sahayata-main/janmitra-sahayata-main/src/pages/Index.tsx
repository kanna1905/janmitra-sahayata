import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageSquare, Shield, BookOpen, Globe, Award, BarChart3 } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Hero Section */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Decorative crest + Title */}
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-4">
              <div className="w-24 h-24 rounded-full glass flex items-center justify-center shadow-strong">
                {/* simple crest/scale svg for legal feel */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-12 h-12 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v4m0 0A4 4 0 0 1 16 11v2a4 4 0 0 1-8 0v-2a4 4 0 0 1 4-4z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 14l-2 4m10-4l2 4M6 19h12" />
                </svg>
              </div>

              <div className="text-left">
                <h1 className="text-5xl md:text-7xl lg:text-8xl leading-tight font-extrabold bg-gradient-hero bg-clip-text text-transparent tracking-tight lowercase">
                  janmitra
                </h1>
                <p className="text-lg md:text-xl text-foreground font-semibold mt-1">
                  The Citizen's Legal Ally
                </p>
              </div>
            </div>

            <p className="text-md md:text-lg text-muted-foreground italic max-w-2xl mx-auto mt-4">
              Because access to justice should be clear, local, and trusted.
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="max-w-3xl mx-auto p-6 md:p-8 shadow-soft animate-slide-up">
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              Empowering rural citizens of India to understand, report, and act on civic or legal issues 
              in their own language — <span className="font-semibold text-primary">safely and anonymously</span>.
            </p>
          </Card>

          {/* Main Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 animate-slide-up">
            <Button asChild size="lg" className="w-full sm:w-auto text-lg gradient-primary shadow-soft hover:shadow-strong transition-smooth">
              <Link to="/chat">
                <MessageSquare className="mr-2 h-5 w-5" />
                Start in English
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto text-lg border-2 border-primary hover:bg-primary/10">
              <Link to="/chat">
                <Globe className="mr-2 h-5 w-5" />
                Choose Language
              </Link>
            </Button>
            
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto text-lg">
              <Link to="/learn">
                <BookOpen className="mr-2 h-5 w-5" />
                Learn Your Rights
              </Link>
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 max-w-6xl mx-auto">
          <FeatureCard
            icon={<MessageSquare className="w-8 h-8" />}
            title="AI Assistant"
            description="Get help in 12+ Indian languages with voice and text support"
            link="/chat"
          />
          
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Anonymous Reporting"
            description="Report issues safely without revealing your identity"
            link="/report"
          />
          
          <FeatureCard
            icon={<BookOpen className="w-8 h-8" />}
            title="Know Your Rights"
            description="Learn about your rights through simple, visual content"
            link="/learn"
          />
          
          <FeatureCard
            icon={<Globe className="w-8 h-8" />}
            title="Government Schemes"
            description="Discover schemes and benefits you're eligible for"
            link="/schemes"
          />
          
          <FeatureCard
            icon={<Award className="w-8 h-8" />}
            title="Gamified Learning"
            description="Earn badges and rewards while learning civic rights"
            link="/quiz"
          />
          
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Authority Dashboard"
            description="NGOs and officials can track and respond to issues"
            link="/dashboard"
          />
        </div>

        {/* Footer */}
        <footer className="text-center mt-16 text-muted-foreground">
          <p className="text-sm">
            Turning confusion into clarity and silence into action
          </p>
        </footer>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, link }: { icon: React.ReactNode; title: string; description: string; link: string }) => (
  <Link to={link}>
    <Card className="p-6 h-full hover:shadow-strong transition-smooth cursor-pointer group gradient-card border-2 hover:border-primary/50">
      <div className="text-primary mb-4 group-hover:scale-110 transition-smooth">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  </Link>
);

export default Index;
