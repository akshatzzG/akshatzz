import { motion } from 'framer-motion';
import { Terminal, Heart, ArrowUp } from 'lucide-react';

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { label: 'Home', href: '#hero' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'AI Chatbots', href: '#services' },
      { label: 'Automation', href: '#services' },
      { label: 'MERN Development', href: '#services' },
      { label: 'AI SaaS Products', href: '#services' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'GitHub', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Twitter', href: '#' },
      { label: 'Email', href: '#contact' },
    ],
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-dark-deeper border-t border-dark-border">
      {/* Main Footer */}
      <div className="section-padding max-w-7xl mx-auto py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-neon" />
              <span className="font-heading font-bold text-lg text-white">
                A<span className="text-neon">I</span>.dev
              </span>
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              AI Product Engineer & MERN Stack Developer building the future
              with intelligent automation and scalable web applications.
            </p>
            <div className="flex items-center gap-2 text-white/30 text-xs font-mono">
              <span>Built with</span>
              <Heart className="w-3 h-3 text-neon fill-neon" />
              <span>React + Three.js + AI</span>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-white font-medium text-sm mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-white/50 text-sm hover:text-neon transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-dark-border">
        <div className="section-padding max-w-7xl mx-auto py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-mono">
            &copy; {new Date().getFullYear()} AI.dev. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-white/30 text-xs font-mono">
              <span className="text-neon">&gt;</span> System Status: <span className="text-green-500">Online</span>
            </span>
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="
              p-2 rounded-lg border border-dark-border
              text-white/50 hover:text-neon hover:border-neon/50
              transition-all duration-300
            "
            whileHover={{ y: -2 }}
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
