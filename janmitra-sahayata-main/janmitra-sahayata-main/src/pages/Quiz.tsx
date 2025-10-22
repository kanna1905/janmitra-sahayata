import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Award, Trophy, Star, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: "1",
    question: "Which fundamental right guarantees equal treatment for all citizens?",
    options: [
      "Right to Freedom",
      "Right to Equality",
      "Right to Education",
      "Right to Property"
    ],
    correctAnswer: 1,
    explanation: "The Right to Equality (Article 14-18) ensures all citizens are equal before the law and prohibits discrimination."
  },
  {
    id: "2",
    question: "What is the age limit for free and compulsory education in India?",
    options: [
      "6 to 12 years",
      "6 to 14 years",
      "6 to 16 years",
      "6 to 18 years"
    ],
    correctAnswer: 1,
    explanation: "Under Article 21A, children aged 6 to 14 years have the right to free and compulsory education."
  },
  {
    id: "3",
    question: "Under MGNREGA, how many days of guaranteed employment does a rural household get?",
    options: [
      "50 days",
      "75 days",
      "100 days",
      "150 days"
    ],
    correctAnswer: 2,
    explanation: "MGNREGA guarantees 100 days of wage employment in a financial year to rural households."
  },
  {
    id: "4",
    question: "Which article prohibits child labor in hazardous industries?",
    options: [
      "Article 21",
      "Article 23",
      "Article 24",
      "Article 25"
    ],
    correctAnswer: 2,
    explanation: "Article 24 prohibits employment of children below 14 years in factories, mines, and other hazardous work."
  },
  {
    id: "5",
    question: "What should you do if you witness or face discrimination?",
    options: [
      "Stay silent",
      "Report to police or authorities",
      "Ignore it",
      "Confront alone"
    ],
    correctAnswer: 1,
    explanation: "Always report discrimination to police, authorities, or use platforms like Janmitra for anonymous reporting."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const { toast } = useToast();

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return; // Already answered
    
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
      toast({
        title: "Correct! 🎉",
        description: "+1 point",
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setCompleted(true);
    }
  };

  const getBadge = (score: number) => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return { name: "Rights Champion", icon: Trophy, color: "text-yellow-500" };
    if (percentage >= 60) return { name: "Rights Defender", icon: Star, color: "text-blue-500" };
    return { name: "Rights Learner", icon: Award, color: "text-green-500" };
  };

  if (completed) {
    const badge = getBadge(score);
    const BadgeIcon = badge.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center space-y-6 shadow-strong animate-slide-up">
          <div className="flex justify-center">
            <div className={`w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center ${badge.color}`}>
              <BadgeIcon className="w-12 h-12" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">Quiz Complete!</h2>
            <p className="text-lg font-semibold text-primary">
              You earned: {badge.name}
            </p>
          </div>

          <div className="bg-muted p-6 rounded-lg">
            <p className="text-4xl font-bold text-primary mb-2">
              {score} / {questions.length}
            </p>
            <p className="text-sm text-muted-foreground">Questions Correct</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {score >= 4 
                ? "Excellent work! You have a strong understanding of your rights."
                : score >= 3
                ? "Good job! Keep learning to strengthen your knowledge."
                : "Keep learning! Understanding your rights is crucial for justice."}
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-4">
            <Button 
              onClick={() => {
                setCurrentQuestion(0);
                setSelectedAnswer(null);
                setShowExplanation(false);
                setScore(0);
                setCompleted(false);
              }}
              className="w-full gradient-primary"
            >
              Take Quiz Again
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link to="/learn">Learn More Rights</Link>
            </Button>
            <Button asChild variant="ghost" className="w-full">
              <Link to="/">Return Home</Link>
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/5">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Award className="h-6 w-6 text-warning" />
              <h1 className="text-xl font-bold">Rights Quiz</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-sm font-medium">
              {currentQuestion + 1} / {questions.length}
            </div>
            <div className="text-sm font-bold text-primary">
              Score: {score}
            </div>
          </div>
        </div>
      </header>

      {/* Quiz Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-6 md:p-8 shadow-soft animate-fade-in">
            {/* Question */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground mb-2">Question {currentQuestion + 1}</p>
              <h2 className="text-xl md:text-2xl font-bold text-foreground">
                {question.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-smooth ${
                    selectedAnswer === null
                      ? "border-border hover:border-primary hover:bg-primary/5"
                      : index === question.correctAnswer
                      ? "border-secondary bg-secondary/10"
                      : selectedAnswer === index
                      ? "border-destructive bg-destructive/10"
                      : "border-border bg-muted/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {selectedAnswer !== null && index === question.correctAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                    )}
                    <span className="text-sm md:text-base font-medium">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className="bg-muted p-4 rounded-lg mb-6 animate-slide-up">
                <p className="text-sm font-semibold text-foreground mb-2">Explanation:</p>
                <p className="text-sm text-muted-foreground">
                  {question.explanation}
                </p>
              </div>
            )}

            {/* Next Button */}
            {showExplanation && (
              <Button 
                onClick={handleNext}
                className="w-full gradient-primary"
              >
                {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
              </Button>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
