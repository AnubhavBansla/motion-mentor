import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Eye, 
  Gamepad2, 
  Wifi, 
  ArrowRight,
  Play,
  BarChart3,
  CheckCircle
} from "lucide-react";

export default function Solution() {
  const features = [
    {
      icon: Smartphone,
      title: "On-Device AI Processing",
      description: "Real-time analysis without internet dependency",
      color: "bg-primary text-primary-foreground"
    },
    {
      icon: Eye,
      title: "Advanced Cheat Detection",
      description: "Computer vision ensures fair and accurate assessments",
      color: "bg-secondary text-secondary-foreground"
    },
    {
      icon: Gamepad2,
      title: "Gamified Experience",
      description: "Engaging interface with badges and leaderboards",
      color: "bg-accent text-accent-foreground"
    },
    {
      icon: Wifi,
      title: "Works Offline",
      description: "Functions on entry-level smartphones without internet",
      color: "bg-primary text-primary-foreground"
    }
  ];

  const processSteps = [
    { step: 1, title: "Record Test", desc: "Athlete performs fitness test using smartphone" },
    { step: 2, title: "AI Analysis", desc: "On-device processing analyzes movement and form" },
    { step: 3, title: "Get Results", desc: "Instant feedback with detailed performance metrics" }
  ];

  return (
    <section id="solution" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            AI-Powered Innovation
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Our <span className="text-gradient">AI-Powered Solution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            MotionMentor transforms any smartphone into a professional sports assessment tool, 
            making talent discovery accessible to every athlete in India.
          </p>
        </div>

        {/* Key Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover-lift text-center border-0 shadow-lg bg-gradient-card">
              <div className={`inline-flex p-3 rounded-2xl ${feature.color} mb-4`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Process Flow */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-2xl text-2xl font-bold mb-4 shadow-glow">
                  {step.step}
                </div>
                <h4 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h4>
                <p className="text-muted-foreground">{step.desc}</p>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 h-6 w-6 text-muted-foreground" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Solution Benefits */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold mb-8 text-foreground">
              Transforming Sports Assessment
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Universal Accessibility</h4>
                  <p className="text-muted-foreground">Any athlete with a smartphone can access professional-grade assessment tools</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Bias-Free Evaluation</h4>
                  <p className="text-muted-foreground">AI ensures consistent, objective scoring regardless of location or background</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Scalable Infrastructure</h4>
                  <p className="text-muted-foreground">Can handle thousands of simultaneous assessments nationwide</p>
                </div>
              </div>
            </div>
            <Button className="mt-8 bg-primary hover:bg-primary-dark text-primary-foreground hover-glow">
              <Play className="mr-2 h-4 w-4" />
              Watch Demo Video
            </Button>
          </div>

          <Card className="p-8 glass">
            <div className="text-center mb-6">
              <BarChart3 className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-2xl font-bold text-foreground">Performance Impact</h4>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Assessment Speed</span>
                <span className="font-bold text-primary">10x Faster</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Cost Reduction</span>
                <span className="font-bold text-secondary">80% Less</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Reach Expansion</span>
                <span className="font-bold text-accent">1000x More</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Accuracy Rate</span>
                <span className="font-bold text-primary">95%+</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}