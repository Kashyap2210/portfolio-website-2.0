import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Github,
  User,
} from "lucide-react";
import { useState } from "react";
import type { ICategory, Project } from "../../types/portfolio";
import { projects } from "../data/portfolioData";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function Projects() {
  const { ref, isVisible } = useIntersectionObserver();
  const [filter, setFilter] = useState<
    "all" | "professional" | "personal" | "github"
  >("all");

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const categories: ICategory[] = [
    { id: "all", label: "All Projects", icon: null },
    { id: "professional", label: "Professional", icon: Briefcase },
    { id: "personal", label: "Personal", icon: User },
    { id: "github", label: "GitHub", icon: Github },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 via-transparent to-purple-900/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
              Projects
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-8"></div>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
            Production-grade applications showcasing backend expertise, clean
            architecture, and scalable solutions
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setFilter(category.id as typeof filter)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    filter === category.id
                      ? "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg shadow-purple-500/50 scale-105"
                      : "bg-purple-900/30 text-gray-400 hover:bg-purple-800/40 hover:text-white border border-purple-500/20"
                  }`}
                >
                  {Icon && <Icon size={18} />}
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project: Project, index: number) => (
              <div
                key={project.id}
                className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:scale-[1.02] group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {project.category === "professional" && (
                        <Briefcase className="text-purple-400" size={20} />
                      )}
                      {project.category === "personal" && (
                        <User className="text-amber-400" size={20} />
                      )}
                      {/* {project.category === "github" && (
                        <Github className="text-purple-400" size={20} />
                      )} */}
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-purple-600/20 hover:bg-amber-600/30 rounded-lg transition-all duration-300 hover:scale-110 text-purple-400 hover:text-amber-400"
                      aria-label="View project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <p className="text-gray-300 mb-4">{project.description}</p>

                {project.achievements && project.achievements.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {project.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-start gap-2">
                        <CheckCircle2
                          className="text-amber-400 mt-1 flex-shrink-0"
                          size={16}
                        />
                        <p className="text-gray-400 text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, techIndex) => (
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

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
