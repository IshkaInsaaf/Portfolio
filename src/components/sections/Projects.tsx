import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Online Appointment Management System",
    year: "2022",
    description:
      "Web-based system allowing users to book and manage appointments with real-time availability checking.",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Figma"],
    contributions:
      "Design wireframes, UI designing, SRS documentation, Implementation, Test case writing,and other documentations.",
    github: "https://github.com/Medical-Cpstone/Sri-Lankans-Heart-Center",
  },
  {
    title: "Bridge Bootcamp Invoicing System",
    year: "2023",
    description:
      "Design and development of an Invoicing System. The project is divided into two main phases: design and development. In the design phase, we focused on creating user interfaces, UML diagrams, and a comprehensive database design.",
    technologies: [
      "JavaScript",
      "HTML",
      "CSS",
      "Spring Boot",
      "MySQL",
      "figma",
    ],
    contributions: "Designed Wireframes, UI design, UML diagrams.",
    github: "https://github.com/Akthar-Farvees/fcb-invoice-system",
  },
  {
    title: "Software Testing & API Evaluation Projects",
    year: "2023/2024",
    description:
      "Quality assurance project focused on automated testing, performance evaluation, and API testing of web applications.",
    technologies: [
      "Selenium",
      "Apache JMeter",
      "Postman",
      "Test Automation",
      "API Testing",
      "Test Case Design",
      "Software Quality Assurance",
    ],
    contributions:
      "Performed automated functional testing using Selenium, conducted performance, load, and stress testing using Apache JMeter, and tested RESTful APIs using Postman. Designed test cases, validated API responses, analyzed test results, and identified functional and performance issues to improve overall system quality.",
  },
  {
    title: "CKD Prediction System",
    year: "2024",
    description:
      "Machine learning system for predicting Chronic Kidney Disease using Support Vector Machine algorithms.",
    technologies: [
      "Machine Learning",
      "SVM",
      "WEKA",
      "Data Mining",
      "Data Preprocessing",
      "Cross validation",
      "Classification Algorithms",
    ],
    contributions:
      "Conducted research on Chronic Kidney Disease prediction. Built and trained the SVM model, performed data preprocessing, and achieved high prediction accuracy.",
    github:
      "https://github.com/ishka28/CKD-prediction-System/blob/main/M.I.F.%20Ishka_721430546_MiniProject.pdf",
  },
  {
    title: "Weather API App",
    year: "2025",
    description:
      "Desktop application that fetches real-time weather data from external APIs with a modern GUI interface.",
    technologies: ["Python", "PyQt5", "REST APIs"],
    contributions:
      "Designed the GUI, implemented API integration, and handled data parsing for weather information display.",
    github: "https://github.com/ishka28/Weather-API-App",
  },
  {
    title: "Daccord",
    year: "2025",
    description:
      "Frontend web application inspired by Discord, designed to provide a modern and interactive user interface for real-time communication platforms.",
    technologies: [
      "React",
      "JavaScript",
      "HTML5",
      "Tailwind CSS",
      "Component-Based UI Design",
      "Responsive Web Design",
    ],
    contributions:
      "Designed and developed the complete frontend of a Discord-like web application using React. Implemented reusable components, responsive layouts, and interactive user interfaces to simulate chat channels and server-based navigation, focusing on clean design and user experience.",
    github: "https://github.com/ishka28/Daccordp",
  },
  {
    title: "AI-Enhanced Automated Timetabling For Hybrid Learning",
    year: "2025",
    description:
      "Research-based study on academic timetabling systems, focusing on scheduling constraints and optimization approaches.",
    technologies: [
      "Genetic Algorithm(GA)",
      "Decision Tree",
      "Python",
      "Flask/Django",
      "WEKA",
      "PostgreSQL/MySQL",
    ],
    contributions:
      "Conducted research on academic timetabling problems and existing scheduling approaches. Analyzed constraints such as resource allocation, time conflicts, and classroom availability, and documented findings and system design concepts for an effective timetabling solution.",
    github:
      "https://github.com/ishka28/AI-Enhanced-Automated-Timetabling-For-Hybrid-Learning",
  },
  {
    title: "Portfolio",
    year: "2025",
    description:
      "Personal portfolio website developed to showcase projects, technical skills, and academic background in a clean and professional manner.",
    technologies: [
      "React",
      "TypeScript",
      "HTML5",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
    contributions:
      "Designed and developed a responsive personal portfolio website using React. Structured the site to highlight projects, skills, and background information, focusing on modern UI design, reusability of components, and a smooth user experience.",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          A showcase of my technical work and contributions
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-shadow border-border hover:border-primary/50"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {project.year}
                  </Badge>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="text-xs bg-primary/5 border-primary/20"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">My Role:</strong>{" "}
                  {project.contributions}
                </p>
              </CardContent>
              <CardFooter>
                {project.github && (
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
