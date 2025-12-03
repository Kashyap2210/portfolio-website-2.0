import { skills } from "../data/portfolioData";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function Skills() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/5 via-transparent to-purple-900/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
              Skills
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-12"></div>

          <div className="max-w-6xl mx-auto space-y-8">
            {skills.map((skillGroup, groupIndex) => (
              <div
                key={groupIndex}
                className="bg-gradient-to-br from-purple-900/20 to-amber-900/10 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-purple-300 mb-6">
                  {skillGroup.category}
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="group relative overflow-hidden bg-purple-900/30 hover:bg-purple-800/40 border border-purple-500/20 rounded-lg p-4 transition-all duration-300 hover:scale-105 hover:shadow-md hover:shadow-purple-500/30"
                      style={{
                        animationDelay: `${
                          (groupIndex * skillGroup.items.length + skillIndex) *
                          50
                        }ms`,
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-amber-600/0 group-hover:from-purple-600/10 group-hover:to-amber-600/10 transition-all duration-300"></div>

                      <div className="relative flex items-center justify-between">
                        <span className="text-white font-medium">{skill}</span>
                        <div className="w-2 h-2 bg-amber-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-amber-500 w-0 group-hover:w-full transition-all duration-500"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-gradient-to-r from-purple-900/40 to-amber-900/30 backdrop-blur-sm border border-purple-500/20 rounded-xl p-8">
              <p className="text-gray-300 text-lg mb-4">
                <span className="text-purple-400 font-bold">
                  Backend Specialization
                </span>{" "}
                with full-stack capabilities
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "REST APIs",
                  "TypeORM",
                  "Database Design",
                  "Clean Architecture",
                  "Generic Programming",
                ].map((specialty, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm hover:bg-amber-600/20 hover:border-amber-500/30 hover:text-amber-300 transition-all duration-300"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
