import { Mail, MapPin, Phone } from "lucide-react";
import type { IContactInfo } from "../../types/portfolio";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

export default function Contact() {
  const { ref, isVisible } = useIntersectionObserver();

  const contactInfo: IContactInfo[] = [
    {
      icon: Mail,
      label: "Email",
      value: "kash.cdac@gmail.com",
      link: "mailto:kash.cdac@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9321898987",
      link: "tel:+919321898987",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Mumbai, Maharashtra",
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-amber-400">
              Touch
            </span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-purple-500 to-amber-500 mx-auto mb-8"></div>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-12">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const content = (
                  <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 hover:scale-105 group text-center">
                    <div className="bg-purple-600/20 w-14 h-14 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600/20 transition-colors duration-300">
                      <Icon
                        className="text-purple-400 group-hover:text-amber-400 transition-colors duration-300"
                        size={28}
                      />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {info.label}
                    </h3>
                    <p className="text-gray-400">{info.value}</p>
                  </div>
                );

                return info.link ? (
                  <a key={index} href={info.link} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>

            {/* <div className="bg-gradient-to-br from-purple-900/20 to-amber-900/10 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-purple-300 mb-2 font-medium"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-purple-300 mb-2 font-medium"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-purple-300 mb-2 font-medium"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-purple-300 mb-2 font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    className="w-full bg-purple-900/30 border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white py-4 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/50 flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send Message
                </button>
              </form>
            </div> */}

            <div className="mt-8 text-center">
              <p className="text-gray-400">
                Or download my{" "}
                <a
                  href="/Kashyap_Solanki_Resume.pdf"
                  download
                  className="text-amber-400 hover:text-amber-300 font-semibold hover:underline transition-colors"
                >
                  resume
                </a>{" "}
                to learn more about my experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
