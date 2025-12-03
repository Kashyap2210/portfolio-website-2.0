import { Heart } from 'lucide-react';
import { socialLinks } from '../data/portfolioData';
import { Github, Linkedin, Mail } from 'lucide-react';

const iconMap = {
  Github,
  Linkedin,
  Mail
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/50 backdrop-blur-sm border-t border-purple-500/20 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-gray-400">
            <span>Built with</span>
            <Heart className="text-purple-400 fill-purple-400" size={16} />
            <span>by Kashyap Solanki</span>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = iconMap[social.icon as keyof typeof iconMap];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-purple-900/30 hover:bg-purple-700/50 text-purple-300 hover:text-amber-400 rounded-lg transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </div>

          <div className="text-gray-400 text-sm">
            © {currentYear} All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
