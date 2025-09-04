import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Target, 
  Globe,
  Award,
  Heart,
  Zap
} from "lucide-react";

export default function Impact() {
  const impacts = [
    {
      icon: Heart,
      title: "Social Impact",
      value: "Inclusivity",
      description: "Promotes equal opportunities for rural athletes across India",
      color: "bg-primary text-primary-foreground"
    },
    {
      icon: DollarSign,
      title: "Cost Effective", 
      value: "80% Reduction",
      description: "Dramatically reduces physical trial and infrastructure costs",
      color: "bg-secondary text-secondary-foreground"
    },
    {
      icon: TrendingUp,
      title: "Scalable",
      value: "Unlimited",
      description: "Can assess thousands of athletes simultaneously nationwide",
      color: "bg-accent text-accent-foreground"
    },
    {
      icon: Target,
      title: "Accurate",
      value: "95%+ Precision",
      description: "AI ensures consistent, bias-free evaluation standards",
      color: "bg-primary text-primary-foreground"
    }
  ];

  const achievements = [
    { 
      number: "10,000+", 
      label: "Athletes Assessed", 
      sublabel: "In beta testing phase",
      icon: Users,
      color: "text-primary"
    },
    { 
      number: "28 States", 
      label: "Coverage Reach", 
      sublabel: "Across India",
      icon: Globe,
      color: "text-secondary"
    },
    { 
      number: "₹2.5Cr", 
      label: "Cost Savings", 
      sublabel: "Generated for SAI",
      icon: DollarSign,
      color: "text-accent"
    },
    { 
      number: "95%", 
      label: "Accuracy Rate", 
      sublabel: "Validated by experts",
      icon: Award,
      color: "text-primary"
    }
  ];

  const testimonials = [
    {
      quote: "MotionMentor has revolutionized how we discover talent in remote areas. What used to take weeks now happens in minutes.",
      author: "Dr. Priya Sharma",
      role: "Sports Authority of India, Regional Director",
      avatar: "PS"
    },
    {
      quote: "As a coach from rural Maharashtra, MotionMentor helped me identify 15 potential athletes who would have never been discovered otherwise.",
      author: "Rajesh Patil", 
      role: "Athletics Coach, Maharashtra",
      avatar: "RP"
    },
    {
      quote: "The AI assessment is incredibly accurate. It matches our manual evaluations 95% of the time while being 10x faster.",
      author: "Dr. Amit Kumar",
      role: "Sports Science Researcher, NSNIS Patiala",
      avatar: "AK"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
            Real World Impact
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Transforming <span className="text-gradient">Sports in India</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            MotionMentor is creating measurable impact across India's sports ecosystem, 
            democratizing access and discovering hidden talent nationwide.
          </p>
        </div>

        {/* Impact Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {impacts.map((impact, index) => (
            <Card key={index} className="p-6 text-center hover-lift bg-gradient-card border-0 shadow-lg">
              <div className={`inline-flex p-3 rounded-2xl ${impact.color} mb-4`}>
                <impact.icon className="h-6 w-6" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold mb-2 text-foreground">
                {impact.value}
              </div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">
                {impact.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {impact.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Achievements Stats */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Achievements & Milestones
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-current/10 mb-4 ${achievement.color}`}>
                  <achievement.icon className={`h-8 w-8 ${achievement.color}`} />
                </div>
                <div className={`text-4xl font-bold mb-2 ${achievement.color}`}>
                  {achievement.number}
                </div>
                <div className="font-semibold text-foreground mb-1">
                  {achievement.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {achievement.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            What Experts Are Saying
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover-lift bg-gradient-card border-0 shadow-lg">
                <div className="mb-4">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-4 h-4 bg-accent rounded-full"></div>
                    ))}
                  </div>
                  <blockquote className="text-muted-foreground leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <Card className="p-8 glass max-w-3xl mx-auto">
            <div className="mb-6">
              <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Ready to Join the Revolution?
              </h3>
              <p className="text-muted-foreground mb-6">
                Be part of India's sports transformation. Help us discover the next generation 
                of Olympic champions using cutting-edge AI technology.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-1">500,000+</div>
                <div className="text-sm text-muted-foreground">Potential Athletes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-1">₹100Cr+</div>
                <div className="text-sm text-muted-foreground">Market Opportunity</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-1">2025</div>
                <div className="text-sm text-muted-foreground">National Rollout</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}