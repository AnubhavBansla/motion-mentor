import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Cloud, 
  Brain, 
  Database, 
  Shield,
  ArrowRight,
  Camera,
  Cpu,
  Target,
  BarChart3,
  CheckCircle2,
  Upload
} from "lucide-react";

export default function Technical() {
  const techStack = [
    {
      category: "Frontend",
      tech: "Flutter",
      icon: Smartphone,
      description: "Cross-platform mobile development",
      color: "bg-primary text-primary-foreground"
    },
    {
      category: "Backend", 
      tech: "AWS/GCP",
      icon: Cloud,
      description: "Scalable cloud infrastructure",
      color: "bg-secondary text-secondary-foreground"
    },
    {
      category: "AI/ML",
      tech: "MediaPipe + TensorFlow",
      icon: Brain,
      description: "Pose estimation & custom models",
      color: "bg-accent text-accent-foreground"
    },
    {
      category: "Database",
      tech: "Firebase",
      icon: Database,
      description: "Secure real-time storage",
      color: "bg-primary text-primary-foreground"
    }
  ];

  const processFlow = [
    { icon: Camera, title: "Video Capture", desc: "High-quality recording on device" },
    { icon: Cpu, title: "On-Device AI", desc: "Real-time pose detection processing" },
    { icon: Target, title: "Pose Detection", desc: "MediaPipe analysis of movement" },
    { icon: BarChart3, title: "Metric Calculation", desc: "Performance scoring algorithms" },
    { icon: CheckCircle2, title: "Cheat Detection", desc: "Integrity verification system" },
    { icon: Upload, title: "Secure Upload", desc: "Encrypted transmission to SAI" }
  ];

  return (
    <section id="technical" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            Technical Excellence
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-gradient">Technical Implementation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Built on cutting-edge AI and cloud technologies to ensure scalability, 
            accuracy, and accessibility across India's diverse smartphone ecosystem.
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Technology Stack
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((item, index) => (
              <Card key={index} className="p-6 text-center hover-lift border-0 shadow-lg bg-gradient-card">
                <div className={`inline-flex p-3 rounded-2xl ${item.color} mb-4`}>
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="text-sm text-accent font-medium mb-1">{item.category}</div>
                <h4 className="text-lg font-bold mb-2 text-foreground">{item.tech}</h4>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Architecture Flow */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            System Architecture Flow
          </h3>
          
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              {processFlow.map((step, index) => (
                <div key={index} className="relative">
                  <Card className="p-4 text-center hover-lift h-full bg-gradient-card border-0 shadow-md">
                    <div className="inline-flex p-3 bg-primary/10 rounded-xl mb-3">
                      <step.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="font-semibold text-sm mb-2 text-foreground">{step.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                  </Card>
                  {index < processFlow.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-1/2 -right-2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Technical Features */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold mb-8 text-foreground">
              AI & Machine Learning
            </h3>
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">MediaPipe Integration</h4>
                    <p className="text-muted-foreground text-sm">
                      Real-time pose detection with 33 body landmarks for precise movement analysis
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Target className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Custom ML Models</h4>
                    <p className="text-muted-foreground text-sm">
                      TensorFlow models trained specifically for Indian athletic assessments
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <CheckCircle2 className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Cheat Detection</h4>
                    <p className="text-muted-foreground text-sm">
                      Advanced computer vision algorithms ensure assessment integrity
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-8 text-foreground">
              Security & Infrastructure
            </h3>
            <div className="space-y-6">
              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">End-to-End Encryption</h4>
                    <p className="text-muted-foreground text-sm">
                      Military-grade encryption for secure data transmission to SAI servers
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Cloud className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Scalable Cloud</h4>
                    <p className="text-muted-foreground text-sm">
                      Auto-scaling infrastructure handles millions of concurrent assessments
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-card border-0 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Smartphone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Device Compatibility</h4>
                    <p className="text-muted-foreground text-sm">
                      Optimized for entry-level smartphones with minimal hardware requirements
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}