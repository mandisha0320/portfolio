import { Github, Linkedin, Mail, Heart, ArrowUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: Github, href: "https://github.com/Mandisha03", label: "GitHub", hoverColor: "hover:bg-foreground hover:text-background" },
  { icon: Linkedin, href: "https://linkedin.com/in/mandisha-mirza-006113365", label: "LinkedIn", hoverColor: "hover:bg-[hsl(210,90%,50%)] hover:text-white" },
  { icon: Mail, href: "mailto:mandishamirza@gmail.com", label: "Email", hoverColor: "hover:bg-primary hover:text-primary-foreground" }
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-16 px-4 bg-card border-t border-border overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-hero opacity-5" />
      
      <div className="container mx-auto max-w-6xl relative">
        <div className="flex flex-col items-center text-center">
          {/* Logo/Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <h3 className="font-display text-3xl font-bold text-gradient mb-2">
              Mandisha Mirza
            </h3>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              Creating digital experiences with passion
              <Sparkles className="w-4 h-4 text-accent" />
            </p>
          </motion.div>
          
          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex gap-4 mb-8"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.href}
                  target={social.href.startsWith('http') ? "_blank" : undefined}
                  rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-xl bg-secondary/80 backdrop-blur-sm border border-border/50 transition-all duration-300 ${social.hoverColor}`}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </motion.div>
          
          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-6 justify-center text-sm text-muted-foreground mb-8"
          >
            {["Education", "Experience", "Projects", "Skills", "Certifications"].map((link) => (
              <button
                key={link}
                onClick={() => {
                  document.querySelector(`section:has(h2:contains('${link}'))`)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-primary transition-colors"
              >
                {link}
              </button>
            ))}
          </motion.div>
          
          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />
          
          {/* Copyright */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-sm text-muted-foreground"
          >
            <p className="flex items-center justify-center gap-1 flex-wrap">
              Made with 
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-4 h-4 text-destructive fill-destructive" />
              </motion.span> 
              by Mandisha Mirza © {new Date().getFullYear()}
            </p>
          </motion.div>
        </div>
        
        {/* Back to top button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -4, scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="absolute right-4 bottom-16 md:right-8 p-3 rounded-xl bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  );
};
