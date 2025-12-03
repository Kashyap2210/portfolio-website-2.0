import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { socialLinks } from "../data/portfolioData";

const iconMap = {
  Github,
  Linkedin,
  Mail,
};

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-amber-900/10"></div>

      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-500/20 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white animate-slide-up">
              Kashyap Solanki
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto animate-expand"></div>
          </div>

          <p className="text-2xl md:text-3xl text-purple-300 font-light animate-slide-up delay-200">
            Backend Developer
          </p>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto animate-slide-up delay-300">
            Specializing in{" "}
            <span className="text-purple-400 font-semibold">NestJS</span>,
            <span className="text-purple-400 font-semibold"> TypeScript</span>,
            and
            <span className="text-purple-400 font-semibold"> MySQL</span>
            <br />
            Building scalable, production-grade backend architectures
          </p>

          <div className="flex justify-center gap-6 animate-slide-up delay-400">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon as keyof typeof iconMap];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-purple-900/30 hover:bg-purple-700/50 text-purple-300 hover:text-amber-400 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50 border border-purple-500/20"
                  aria-label={social.name}
                >
                  <Icon size={24} />
                </a>
              );
            })}
          </div>

          <div className="flex justify-center gap-4 animate-slide-up delay-500">
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 font-semibold"
            >
              Get In Touch
            </button>
            <a
              href="/Kashyap_Solanki_Resume.pdf"
              download
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-black rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/50 font-semibold"
            >
              Download Resume
            </a>
          </div>

          {/* <button
            onClick={() => scrollToSection("about")}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-purple-400 hover:text-amber-400 transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown size={32} />
          </button> */}
        </div>
      </div>
    </section>
  );
}
