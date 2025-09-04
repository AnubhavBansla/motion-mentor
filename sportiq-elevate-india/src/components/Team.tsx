import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code, 
  Brain, 
  Palette, 
  BarChart3,
  Users,
  Award
} from "lucide-react";

export default function Team() {
  const teamMembers = [
    {
      name: "Anubhav Bansla",
      role: "Lead Developer",
      expertise: "Flutter & AI Integration",
      bio: "Full-stack developer with expertise in mobile app development and machine learning.",
      icon: Code,
      avatar: "AB",
      color: "bg-primary text-primary-foreground"
    },
    {
      name: "Mayank Kashyap", 
      role: "AI/ML Engineer",
      expertise: "Computer Vision & MediaPipe",
      bio: "AI researcher specializing in pose estimation and sports biomechanics analysis.",
      icon: Brain,
      avatar: "MK", 
      color: "bg-secondary text-secondary-foreground"
    },
    {
      name: "Diya Soni",
      role: "UI/UX Designer", 
      expertise: "User Experience Design",
      bio: "Design expert focused on creating intuitive interfaces for complex AI systems.",
      icon: Palette,
      avatar: "DS",
      color: "bg-accent text-accent-foreground"
    },
    {
      name: "Himkesh Soni",
      role: "UI/UX Designer",
      expertise: "Interface & Interaction Design",
      bio: "Creative designer specializing in mobile interfaces and user experience optimization.",
      icon: Palette,
      avatar: "HS",
      color: "bg-accent text-accent-foreground"
    },
    {
      name: "Satakshi Sharma",
      role: "Data Scientist",
      expertise: "Sports Analytics & ML",
      bio: "Sports science researcher with expertise in performance metrics and data analysis.",
      icon: BarChart3,
      avatar: "SS",
      color: "bg-primary text-primary-foreground"
    },
    {
      name: "Noor Afsheen",
      role: "Data Scientist",
      expertise: "Statistical Analysis & ML",
      bio: "Data analytics expert focused on sports performance modeling and predictive insights.",
      icon: BarChart3,
      avatar: "NA",
      color: "bg-secondary text-secondary-foreground"
    }
  ];

  const achievements = [
    {
      title: "Smart India Hackathon",
      subtitle: "2025 Finalists",
      description: "Selected among top 100 teams nationwide",
      icon: Award,
      color: "text-accent"
    },
    {
      title: "SAI Collaboration",
      subtitle: "Official Partnership",
      description: "Direct integration with Sports Authority of India",
      icon: Users,
      color: "text-secondary"
    },
    {
      title: "Technical Innovation",
      subtitle: "Patent Pending",
      description: "Novel AI approach for mobile sports assessment",
      icon: Brain,
      color: "text-primary"
    }
  ];

  return (
    <section id="team" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Meet Our Team
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            The Minds Behind <span className="text-gradient">MotionMentor</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A passionate team of technologists, researchers, and designers united by the vision 
            of democratizing sports talent discovery across India.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card key={index} className="p-6 text-center hover-lift bg-gradient-card border-0 shadow-lg group">
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-24 h-24 bg-muted rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-muted-foreground">
                  {member.avatar}
                </div>
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 p-2 rounded-xl ${member.color} opacity-90`}>
                  <member.icon className="h-4 w-4" />
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 text-foreground">{member.name}</h3>
              <div className="text-primary font-medium mb-1">{member.role}</div>
              <div className="text-sm text-muted-foreground mb-3">{member.expertise}</div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Social Links */}
              <div className="flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Team Achievements */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Team Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="p-6 text-center hover-lift bg-gradient-card border-0 shadow-lg">
                <div className={`inline-flex p-3 rounded-2xl bg-current/10 mb-4 ${achievement.color}`}>
                  <achievement.icon className={`h-6 w-6 ${achievement.color}`} />
                </div>
                <h4 className="text-lg font-bold mb-2 text-foreground">{achievement.title}</h4>
                <div className={`font-medium mb-3 ${achievement.color}`}>{achievement.subtitle}</div>
                <p className="text-muted-foreground text-sm">{achievement.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Values */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-8 text-foreground">Our Values</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-foreground">Inclusivity</h4>
              <p className="text-muted-foreground text-sm">
                Breaking barriers and creating equal opportunities for all athletes, regardless of geography or background.
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-secondary" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-foreground">Innovation</h4>
              <p className="text-muted-foreground text-sm">
                Pushing the boundaries of AI and mobile technology to solve real-world challenges in sports.
              </p>
            </div>
            
            <div className="p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-accent" />
              </div>
              <h4 className="text-lg font-semibold mb-3 text-foreground">Excellence</h4>
              <p className="text-muted-foreground text-sm">
                Committed to delivering the highest quality solutions that make a meaningful impact.
              </p>
            </div>
          </div>
        </div>

        {/* Join Us CTA */}
        <div className="mt-20">
          <Card className="p-8 text-center glass max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">Join Our Mission</h3>
            <p className="text-muted-foreground mb-6">
              We're always looking for passionate individuals who want to make a difference 
              in Indian sports. Interested in collaborating or joining our team?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground hover-glow">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Github className="mr-2 h-4 w-4" />
                View Our Work
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}