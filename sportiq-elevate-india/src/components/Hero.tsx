import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Zap, TrendingUp, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  const goToDemo = () => navigate('/demo');

  const aiMetrics = [
    { label: "Vertical Jump", value: "58 cm", status: "Excellent" },
    { label: "Push-ups (30s)", value: "24 reps", status: "Above Average" },
    { label: "Analysis Status", value: "Complete", status: "No Cheating Detected" }
  ];

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-gradient-mesh">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full animate-float blur-xl"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-secondary/20 rounded-full animate-float-delay blur-xl"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent/20 rounded-full animate-float blur-xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
              <span className="text-gradient">Democratizing</span>
              <br />
              <span className="text-foreground">Sports Talent</span>
              <br />
              <span className="text-foreground">Assessment</span>
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl">
              AI-powered mobile platform that enables remote fitness testing and talent discovery 
              for athletes across India, breaking geographical barriers to sports excellence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                onClick={goToDemo}
                className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-8 py-4 text-lg hover-glow transition-all duration-300"
              >
                <Zap className="mr-2 h-5 w-5" />
                Try Interactive Demo
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg transition-all duration-300"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Video
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8 mt-12 justify-center lg:justify-start">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary">10,000+</div>
                <div className="text-muted-foreground">Athletes Assessed</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-secondary">80%</div>
                <div className="text-muted-foreground">Cost Reduction</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-accent">95%</div>
                <div className="text-muted-foreground">Accuracy Rate</div>
              </div>
            </div>
          </div>

          {/* Right Column - AI Analysis Preview */}
          <div className="relative">
            <Card className="glass p-6 hover-lift">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">Live AI Analysis</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                    <span className="text-sm text-secondary font-medium">Processing</span>
                  </div>
                </div>
                
                {/* Mock Video Preview */}
                <div className="w-full h-48 bg-muted rounded-lg mb-4 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="h-12 w-12 text-primary mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Pose Detection Active</p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-3">
                  {aiMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg border">
                      <div>
                        <div className="font-medium text-foreground">{metric.label}</div>
                        <div className="text-sm text-muted-foreground">{metric.status}</div>
                      </div>
                      <div className="text-2xl font-bold text-primary">{metric.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-secondary" />
                    <span className="text-sm font-medium text-secondary">No cheating detected</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}