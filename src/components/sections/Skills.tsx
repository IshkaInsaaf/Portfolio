import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Code,
  Layout,
  Database,
  Wrench,
  LockKeyhole,
  Server,
  Network,
  Monitor,
  Award,
  Palette,
} from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Programming Languages",
    skills: ["Python", "Java", "C", "C++", "PHP", "JavaScript", "SQL"],
  },
  {
    icon: Layout,
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    icon: Server,
    title: "Backend & Databases",
    skills: ["MySQL", "REST APIs", "SQL (Basic Queries)"],
  },
  {
    icon: Wrench,
    title: "Version Control & Dev Tools",
    skills: ["Git", "GitHub", "Visual Studio Code", "Postman"],
  },
  {
    icon: LockKeyhole,
    title: "Cybersecurity Tools",
    skills: ["OWASP ZAP", "Wireshark", "GoPhish", "TOR Browser"],
  },
  {
    icon: Network,
    title: "Networking & Security Concepts",
    skills: [
      "TCP/IP",
      "HTTP / HTTPS",
      "IP Addressing",
      "DNS",
      "Firewalls",
      "VPN Concepts",
      "Authentication & Authorization",
    ],
  },
  {
    icon: Monitor,
    title: "Operating Systems & Virtualization",
    skills: ["Windows 10/11", "Linux (Parrot,Kali,Mint)", "Oracle VirtualBox"],
  },
  {
    icon: Palette,
    title: "Design Tools",
    skills: [
      "Figma",
      "UI/UX Wireframing",
      "Prototyping",
      "Responsive Design",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "CorelDRAW",
      "Canva"
    ],
  },
];

const certifications = [
  { name: "Python", issuer: "HackerRank" },
  { name: "Programming in Python", issuer: "University of Moratuwa" },
  { name: "Front-End Web Development", issuer: "University of Moratuwa" },
  { name: "Web Design for Beginners", issuer: "University of Moratuwa" },
  { name: "Fundamentals - Track", issuer: "SLASSCOM" },
  { name: "Python for Beginners", issuer: "Sololearn" },
  { name: "Introduction to Data Science", issuer: "CISCO Networking Academy" },
  { name: "SQL", issuer: "Sololearn" },
  { name: "Python Data Structures", issuer: "Sololearn" },
  { name: "Java", issuer: "Sololearn" },
  {
    name: "Applications of Robotics & IoT",
    issuer: "LINCOLN INSTITUTE OF GRADUATE STUDIES",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-card">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Skills & <span className="text-gradient">Certifications</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Technical expertise and validated credentials
        </p>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                <category.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center justify-center gap-2 mb-8">
            <Award className="h-6 w-6 text-accent" />
            <h3 className="text-2xl font-bold">Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-background border border-border flex items-center gap-3 hover:border-accent/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Award className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-sm">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
