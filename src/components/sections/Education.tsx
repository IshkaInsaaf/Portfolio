import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "G.C.E. Advanced Level",
    institution: "St. Mary's Convent Matara",
    period: "2019",
  },
  {
    degree: "Bachelor's Software Engineering Honours",
    institution: "The Open University of Sri Lanka",
    period: "Final Year",
  },
  {
    degree: "Diploma in Computing",
    institution: "OSLO Computer College",
    period: "2023",
  },
  {
    degree: "Cyber Security Foundations Course",
    institution: "American Corner Matara",
    period: "2025",
  },
];

const Education = () => {
  return (
    <section id="education" className="section-padding">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-gradient">Education</span> Journey
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Academic background and continuous learning
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {education.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background -translate-x-1/2 z-10" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}
                >
                  <div
                    className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors ${
                      index % 2 === 0 ? "" : "md:ml-auto"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "" : "md:justify-end"}`}
                    >
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-primary">
                        {item.period}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-1">{item.degree}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {item.institution}
                    </p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
