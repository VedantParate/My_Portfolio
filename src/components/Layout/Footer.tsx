import { Github, Linkedin, ArrowUp, Heart } from 'lucide-react';
import { personalInfo } from '@/data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-border">
      <div className="section-container py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-center md:text-left">
            <a
              href="#hero"
              className="text-xl font-bold font-[family-name:var(--font-heading)] gradient-text"
            >
              {'<'}{personalInfo.firstName}{' />'}
            </a>
            <p className="mt-2 text-sm text-text-secondary">
              {personalInfo.shortBio}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-xl text-text-secondary hover:text-accent-light hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-xl text-text-secondary hover:text-accent-light hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 glass rounded-xl text-text-secondary hover:text-accent-light hover:scale-110 transition-all duration-300 cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-text-muted flex items-center justify-center gap-1">
            © {new Date().getFullYear()} {personalInfo.name}. Built with
            <Heart size={14} className="text-red-500 fill-red-500" />
            using React & TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
