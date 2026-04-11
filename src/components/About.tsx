import { Code2, Database, Server } from "lucide-react";
import type { IHighlightDetails } from "../../types/portfolio";
import { aboutText, totalItExperience } from "../data/portfolioData";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function About() {
  const { ref, isVisible } = useIntersectionObserver();

  const highlights: IHighlightDetails[] = [
    {
      icon: Server,
      title: "Backend Architecture",
      description:
        "Expert in designing scalable REST APIs with NestJS and Node.js",
    },
    {
      icon: Database,
      title: "Database Optimization",
      description: "Optimizing SQL queries and designing efficient data models",
    },
    {
      icon: Code2,
      title: "Clean Code Advocate",
      description: "Reducing code duplication by 40% through reusable patterns",
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
              Me
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-12"></div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-900/20 to-amber-900/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 mb-12 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-300">
              {aboutText.split("\n\n").map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-300 text-lg leading-relaxed mb-4 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="bg-purple-600/20 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-600/20 transition-colors duration-300">
                      <Icon
                        className="text-purple-400 group-hover:text-amber-400 transition-colors duration-300"
                        size={28}
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-400">{highlight.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 bg-gradient-to-r from-purple-900/30 to-amber-900/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 text-center">
              <p className="text-gray-300 text-lg">
                <span className="text-amber-400 font-bold text-2xl">
                  {totalItExperience}
                </span>{" "}
                of professional experience
                <span className="mx-4">•</span>
                <span className="text-purple-400 font-bold text-2xl">
                  3
                </span>{" "}
                production projects delivered
                <span className="mx-4">•</span>
                <span className="text-amber-400 font-bold text-2xl">
                  40%
                </span>{" "}
                code reduction achieved
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
