import { Card } from "@/components/ui/card";
import { MapPin, DollarSign, BarChart3 } from "lucide-react";

export default function ProblemStatement() {
  const problems = [
    {
      icon: MapPin,
      title: "Geographic Barriers",
      description: "Remote areas lack access to proper sports facilities and evaluation centers",
      color: "text-primary"
    },
    {
      icon: DollarSign,
      title: "High Costs",
      description: "Travel and infrastructure costs make talent assessment expensive and limited",
      color: "text-secondary"
    },
    {
      icon: BarChart3,
      title: "Limited Scalability",
      description: "Current methods can't handle mass assessments across India's diverse population",
      color: "text-accent"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            The Challenge We're <span className="text-gradient">Solving</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            India's sports talent remains untapped due to systemic barriers that prevent 
            equal access to professional assessment and development opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <Card key={index} className="p-8 text-center hover-lift bg-gradient-card border-0 shadow-lg">
              <div className="mb-6">
                <div className={`inline-flex p-4 rounded-2xl bg-current/10 ${problem.color}`}>
                  <problem.icon className={`h-8 w-8 ${problem.color}`} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{problem.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {problem.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Impact Statistics */}
        <div className="mt-20 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">70%</div>
              <div className="text-muted-foreground">Rural Athletes Excluded</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-secondary mb-2">₹50K+</div>
              <div className="text-muted-foreground">Average Assessment Cost</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">1:1000</div>
              <div className="text-muted-foreground">Evaluator to Athlete Ratio</div>
            </div>
            <div>
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">90%</div>
              <div className="text-muted-foreground">Talent Goes Undiscovered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}