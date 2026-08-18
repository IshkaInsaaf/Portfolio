import { User, Target, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: User,
      title: "Background",
      description:
        "Currently pursuing Bachelor's Software Engineering Honours at The Open University of Sri Lanka with a strong foundation in full-stack development.",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description:
        "Passionate about teamwork and achieving objectives with excellence. I thrive in collaborative environments and deliver results.",
    },
    {
      icon: Zap,
      title: "Fast Learner",
      description:
        "Self-motivated and quick to adapt to new technologies. Always eager to expand my skill set and take on new challenges.",
    },
  ];

  return (
    <section id="about" className="section-padding bg-card">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Get to know the person behind the code
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
