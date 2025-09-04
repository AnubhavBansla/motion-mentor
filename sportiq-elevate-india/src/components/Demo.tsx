import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Play, 
  Camera, 
  RotateCcw, 
  TrendingUp, 
  Award,
  Timer,
  Target,
  CheckCircle,
  Upload
} from "lucide-react";

export default function Demo() {
  const [demoStep, setDemoStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const demoSteps = [
    { title: "Ready to Record", desc: "Position camera and start test" },
    { title: "Recording", desc: "AI analyzing movement in real-time" },
    { title: "Processing", desc: "Computing performance metrics" },
    { title: "Results Ready", desc: "Assessment complete with insights" }
  ];

  const mockResults = [
    { test: "Push-ups (30s)", score: 24, benchmark: 20, status: "above" },
    { test: "Vertical Jump", score: 58, benchmark: 50, status: "above" },
    { test: "Plank Hold", score: 85, benchmark: 60, status: "above" },
    { test: "Sprint (10m)", score: 3.2, benchmark: 3.5, status: "above" }
  ];

  const startDemo = () => {
    setIsProcessing(true);
    setDemoStep(1);
    
    // Simulate demo flow
    setTimeout(() => setDemoStep(2), 2000);
    setTimeout(() => setDemoStep(3), 4000);
    setTimeout(() => {
      setDemoStep(0);
      setIsProcessing(false);
    }, 7000);
  };

  const resetDemo = () => {
    setDemoStep(0);
    setIsProcessing(false);
  };

  return (
    <section id="demo" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Interactive Experience
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Experience <span className="text-gradient">MotionMentor in Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Try our interactive demo to see how AI-powered sports assessment works. 
            No installation required - experience the future of talent discovery.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Demo Interface */}
          <div className="space-y-6">
            <Card className="p-6 glass">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold mb-2 text-foreground">AI Assessment Interface</h3>
                <div className="text-sm text-muted-foreground">
                  {demoSteps[demoStep].title} - {demoSteps[demoStep].desc}
                </div>
              </div>

              {/* Mock Camera Interface */}
              <div className="relative w-full h-64 bg-muted rounded-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
                
                {demoStep === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
                      <p className="text-muted-foreground">Ready to start assessment</p>
                    </div>
                  </div>
                )}

                {demoStep === 1 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="relative">
                        <Target className="h-16 w-16 text-secondary mx-auto mb-4 animate-pulse" />
                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-secondary rounded-full animate-ping"></div>
                      </div>
                      <p className="text-secondary font-medium">Recording in progress...</p>
                    </div>
                  </div>
                )}

                {demoStep === 2 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-16 w-16 text-accent mx-auto mb-4 animate-pulse" />
                      <p className="text-accent font-medium">AI Processing...</p>
                      <Progress value={75} className="w-32 mx-auto mt-2" />
                    </div>
                  </div>
                )}

                {demoStep === 3 && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
                      <p className="text-secondary font-medium">Analysis Complete!</p>
                    </div>
                  </div>
                )}

                {/* Corner indicators */}
                <div className="absolute top-4 left-4">
                  <div className="flex items-center gap-2 text-xs">
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                    <span className="text-secondary font-medium">AI Active</span>
                  </div>
                </div>

                <div className="absolute top-4 right-4">
                  <Timer className="h-4 w-4 text-primary" />
                </div>
              </div>

              {/* Demo Controls */}
              <div className="flex gap-4">
                <Button 
                  onClick={startDemo}
                  disabled={isProcessing}
                  className="flex-1 bg-primary hover:bg-primary-dark text-primary-foreground hover-glow"
                >
                  <Play className="mr-2 h-4 w-4" />
                  {isProcessing ? "Processing..." : "Start Demo"}
                </Button>
                <Button 
                  variant="outline"
                  onClick={resetDemo}
                  className="px-6"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </Card>

            {/* Live Metrics */}
            {demoStep > 0 && (
              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <h4 className="font-semibold mb-4 text-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Real-time Metrics
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground text-sm">Form Score</span>
                    <span className="font-bold text-primary">92%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground text-sm">Consistency</span>
                    <span className="font-bold text-secondary">High</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground text-sm">Cheat Detection</span>
                    <span className="font-bold text-secondary">✓ Clean</span>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Results Dashboard */}
          <div className="space-y-6">
            <Card className="p-6 bg-gradient-card border-0 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Award className="h-6 w-6 text-accent" />
                <h3 className="text-xl font-semibold text-foreground">Assessment Results</h3>
              </div>

              <div className="space-y-4 mb-6">
                {mockResults.map((result, index) => (
                  <div key={index} className="p-4 bg-card rounded-lg border">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-foreground">{result.test}</span>
                      <Badge 
                        variant={result.status === 'above' ? 'default' : 'secondary'}
                        className="bg-secondary text-secondary-foreground"
                      >
                        Above Average
                      </Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Your Score: <strong>{result.score}</strong></span>
                      <span className="text-muted-foreground">Benchmark: {result.benchmark}</span>
                    </div>
                    <Progress 
                      value={(result.score / result.benchmark) * 100} 
                      className="mt-2 h-2"
                    />
                  </div>
                ))}
              </div>

              {/* Overall Score */}
              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">87</div>
                  <div className="text-primary font-medium">Overall Fitness Score</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Top 15% in your age group
                  </div>
                </div>
              </div>

              <Button className="w-full bg-secondary hover:bg-secondary-dark text-secondary-foreground hover-glow">
                <Upload className="mr-2 h-4 w-4" />
                Submit to SAI Database
              </Button>
            </Card>

            {/* Performance Insights */}
            <Card className="p-6 bg-gradient-card border-0 shadow-lg">
              <h4 className="font-semibold mb-4 text-foreground">Performance Insights</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    Excellent upper body strength demonstrated in push-up test
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    Impressive explosive power shown in vertical jump
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">
                    Consider improving endurance for marathon events
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}