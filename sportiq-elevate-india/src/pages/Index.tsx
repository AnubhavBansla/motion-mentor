import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import Solution from "@/components/Solution";
import Technical from "@/components/Technical";
import Demo from "@/components/Demo";
import Impact from "@/components/Impact";
import Team from "@/components/Team";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <ProblemStatement />
      <Solution />
      <Technical />
      <Demo />
      <Impact />
      <Team />
      <Contact />
    </div>
  );
};

export default Index;
