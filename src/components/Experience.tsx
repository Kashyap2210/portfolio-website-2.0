import { Building2, CheckCircle2 } from "lucide-react";
import { experiences } from "../data/portfolioData";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function Experience() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
              Experience
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-12"></div>

          <div className="max-w-5xl mx-auto mb-12">
            <div className="bg-gradient-to-br from-purple-900/30 to-amber-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8 mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-purple-600/20 p-3 rounded-lg">
                  <Building2 className="text-purple-400" size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Backend Engineer
                  </h3>
                  <p className="text-purple-300 text-lg mb-1">Bellex</p>
                  <p className="text-gray-400">
                    Oct 2024 - Present • Mumbai, Maharashtra
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-amber-400 mt-1 flex-shrink-0"
                    size={20}
                  />
                  <p className="text-gray-300">
                    Designed, developed, deployed, and optimized backend
                    services using NestJS, TypeScript, and MySQL
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-amber-400 mt-1 flex-shrink-0"
                    size={20}
                  />
                  <p className="text-gray-300">
                    Collaborated across teams to deliver production-ready
                    features and maintain reusable backend patterns
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-amber-400 mt-1 flex-shrink-0"
                    size={20}
                  />
                  <p className="text-gray-300">
                    Ensuring scalability, modularity, and clean architecture
                    across all projects
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-6xl mx-auto space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-[1.02] group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-purple-400 mt-1">{exp.company}</p>
                  </div>
                  <span className="text-gray-400 text-sm mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">{exp.description}</p>

                <div className="space-y-2 mb-4">
                  {exp.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-start gap-3">
                      <div className="bg-amber-600/20 rounded-full p-1 mt-1">
                        <CheckCircle2 className="text-amber-400" size={16} />
                      </div>
                      <p className="text-gray-300 text-sm">{achievement}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {exp.techStack.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-xs font-medium hover:bg-amber-600/20 hover:border-amber-500/30 hover:text-amber-300 transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
