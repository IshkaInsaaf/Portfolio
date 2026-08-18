import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-background via-background to-secondary/30">
      <div className="container-narrow text-center section-padding">
        <div className="animate-fade-in">
          {/* Avatar placeholder */}
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-4xl font-bold text-primary-foreground shadow-lg">
            II
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Ishka Insaaf</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-2">
            Software Engineering Undergraduate
          </p>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            A highly motivated and self-driven IT student passionate about
            building innovative solutions through teamwork and achieving
            objectives with excellence.
          </p>

          {/* Social links */}
          <div className="flex justify-center gap-4 mb-10">
            <Button
              variant="outline"
              size="icon"
              asChild
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <a
                href="https://www.linkedin.com/in/ishka-insaaf-3b093332b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              asChild
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <a
                href="https://github.com/ishka28"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="icon"
              asChild
              className="hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <a href="mailto:ishkainsaf28@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* CTA */}
          <Button onClick={scrollToProjects} size="lg" className="group">
            View My Projects
            <ChevronDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
