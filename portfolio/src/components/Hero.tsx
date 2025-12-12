import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MapPin, Phone, ChevronDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const Hero = () => {
  const scrollToNext = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-blob" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
      
      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container relative z-10 px-4 mx-auto">
        <div className="max-w-5xl mx-auto">
          {/* Status Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span className="text-sm font-medium text-foreground">Available for opportunities</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-6"
          >
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
              <span className="block text-foreground">Hi, I'm</span>
              <span className="text-shimmer">Mandisha Mirza</span>
            </h1>
          </motion.div>

          {/* Role Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {["Computer Science Engineer", "UI/UX Designer", "AI Enthusiast"].map((role, i) => (
              <motion.span 
                key={role}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
                className="px-4 py-2 rounded-full bg-card/80 backdrop-blur-sm border border-border text-sm font-medium text-foreground hover:bg-primary/10 hover:border-primary/30 transition-all cursor-default"
              >
                {role}
              </motion.span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-center leading-relaxed mb-10"
          >
            Crafting innovative digital experiences through the intersection of 
            <span className="text-primary font-medium"> creative design</span> and 
            <span className="text-accent font-medium"> intelligent technology</span>.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-4 justify-center items-center"
          >
            <a href="https://github.com/Mandisha03" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2 group bg-card/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                GitHub
              </Button>
            </a>
            <a href="https://linkedin.com/in/mandisha-mirza-006113365" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2 group bg-card/50 backdrop-blur-sm hover:bg-[hsl(210,90%,50%)] hover:text-primary-foreground hover:border-[hsl(210,90%,50%)] transition-all duration-300">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                LinkedIn
              </Button>
            </a>
            <a href="mailto:mandishamirza@gmail.com">
              <Button size="lg" className="gap-2 group bg-gradient-hero text-primary-foreground hover:opacity-90 transition-all duration-300 glow-effect">
                <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Contact Me
                <Sparkles className="w-4 h-4 animate-pulse" />
              </Button>
            </a>
          </motion.div>
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap gap-6 justify-center text-muted-foreground text-sm pt-8"
          >
            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-default">
              <MapPin className="w-4 h-4" />
              <span>Ujjain, M.P., India</span>
            </div>
            <div className="flex items-center gap-2 hover:text-primary transition-colors cursor-default">
              <Phone className="w-4 h-4" />
              <span>+91 9926044649</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>

      {/* Decorative Corner Elements */}
      <div className="absolute top-8 left-8 w-20 h-20 border-l-2 border-t-2 border-primary/20 rounded-tl-3xl" />
      <div className="absolute top-8 right-8 w-20 h-20 border-r-2 border-t-2 border-primary/20 rounded-tr-3xl" />
      <div className="absolute bottom-8 left-8 w-20 h-20 border-l-2 border-b-2 border-primary/20 rounded-bl-3xl" />
      <div className="absolute bottom-8 right-8 w-20 h-20 border-r-2 border-b-2 border-primary/20 rounded-br-3xl" />
    </section>
  );
};
