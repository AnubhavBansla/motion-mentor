import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  Github,
  Linkedin,
  FileText,
  Calendar,
  Zap,
  CheckCircle
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', organization: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      value: "team@motionmentor.ai",
      action: "Send Message",
      color: "text-primary"
    },
    {
      icon: Phone,
      title: "Call Us",
      value: "+91 98765 43210",
      action: "Schedule Call",
      color: "text-secondary"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      value: "MUJ, Jaipur, Rajasthan, India",
      action: "Get Directions",
      color: "text-accent"
    }
  ];

  const quickActions = [
    {
      title: "Technical Documentation",
      description: "Detailed implementation specs and API documentation",
      icon: FileText,
      action: "Download PDF",
      color: "bg-primary text-primary-foreground"
    },
    {
      title: "Schedule Presentation",
      description: "Book a live demo session with our technical team",
      icon: Calendar,
      action: "Book Now", 
      color: "bg-secondary text-secondary-foreground"
    },
    {
      title: "View Source Code",
      description: "Explore our open-source implementation on GitHub",
      icon: Github,
      action: "View Repository",
      color: "bg-accent text-accent-foreground"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            Get In Touch
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Revolutionize <span className="text-gradient">Sports Talent Discovery?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Let's collaborate to bring MotionMentor to every corner of India. Whether you're from SAI, 
            a sports organization, or just passionate about our mission, we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card className="p-8 bg-gradient-card border-0 shadow-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">Send us a Message</h3>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-secondary mb-2">Message Sent!</h4>
                  <p className="text-muted-foreground">
                    Thank you for your interest. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Your full name"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="your@email.com"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Organization
                    </label>
                    <Input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      placeholder="Your organization or institution"
                      className="bg-background border-border"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your interest in MotionMentor..."
                      rows={5}
                      required
                      className="bg-background border-border"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary-dark text-primary-foreground hover-glow"
                    size="lg"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Contact Information & Quick Actions */}
          <div className="space-y-6">
            {/* Contact Info */}
            <Card className="p-6 bg-gradient-card border-0 shadow-lg">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Get in Touch</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-card rounded-lg border">
                    <div className={`p-2 rounded-lg bg-current/10 ${info.color}`}>
                      <info.icon className={`h-5 w-5 ${info.color}`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{info.title}</div>
                      <div className="text-muted-foreground text-sm">{info.value}</div>
                    </div>
                    <Button variant="ghost" size="sm" className={info.color}>
                      {info.action}
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6 bg-gradient-card border-0 shadow-lg">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Quick Actions</h3>
              <div className="space-y-4">
                {quickActions.map((action, index) => (
                  <div key={index} className="p-4 bg-card rounded-lg border hover-lift transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${action.color}`}>
                        <action.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground mb-1">{action.title}</h4>
                        <p className="text-muted-foreground text-sm mb-3">{action.description}</p>
                        <Button size="sm" variant="outline">
                          {action.action}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Social Links */}
            <Card className="p-6 bg-gradient-card border-0 shadow-lg">
              <h3 className="text-xl font-semibold mb-4 text-foreground">Follow Our Journey</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Stay updated with our latest developments and achievements in the Smart India Hackathon 2025.
              </p>
              <div className="flex gap-3">
                <Button size="icon" variant="outline" className="hover:bg-primary hover:text-primary-foreground">
                  <Github className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="hover:bg-secondary hover:text-secondary-foreground">
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="hover:bg-accent hover:text-accent-foreground">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 text-center">
          <Card className="p-8 glass max-w-4xl mx-auto">
            <div className="mb-6">
              <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-4 text-foreground">
                Join the Sports Revolution
              </h3>
              <p className="text-xl text-muted-foreground mb-8">
                MotionMentor is more than just technology – it's a movement to democratize sports 
                talent discovery across India. Let's build the future of sports together.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">Smart India Hackathon</div>
                <div className="text-muted-foreground">Problem Statement #25073</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary mb-2">Sports Authority of India</div>
                <div className="text-muted-foreground">Official Partner</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent mb-2">2025</div>
                <div className="text-muted-foreground">National Implementation</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary-dark text-primary-foreground hover-glow"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Presentation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              >
                <FileText className="mr-2 h-5 w-5" />
                Download Documentation
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}