import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Palette, Wrench, Zap } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";
import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 80 },
      { name: "Java", level: 75 },
      { name: "C/C++", level: 70 }
    ],
    gradient: "from-violet-500 to-purple-600"
  },
  {
    title: "Design",
    icon: Palette,
    skills: [
      { name: "UI/UX", level: 92 },
      { name: "Figma", level: 88 },
      { name: "Canva", level: 95 },
      { name: "Wix Studio", level: 85 }
    ],
    gradient: "from-pink-500 to-rose-500"
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "AWS", level: 75 },
      { name: "Google Analytics", level: 85 },
      { name: "Git", level: 80 },
      { name: "Supabase", level: 78 }
    ],
    gradient: "from-cyan-500 to-blue-500"
  }
];

const SkillBar = ({ name, level, delay }: { name: string; level: number; delay: number }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full bg-gradient-hero rounded-full"
        />
      </div>
    </div>
  );
};

export const Skills = () => {
  return (
    <section className="py-24 px-4 bg-gradient-subtle relative overflow-hidden">
      {/* Floating decorations */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-2xl rotate-12"
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 w-16 h-16 border border-accent/20 rounded-full"
      />
      
      <div className="container mx-auto max-w-6xl relative">
        <SectionTitle 
          title="Technical Skills"
          subtitle="Technologies and tools I work with"
          icon={Zap}
        />
        
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-500 hover-shadow overflow-hidden">
                    <div className={`h-1 bg-gradient-to-r ${category.gradient}`} />
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 font-display">
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className={`p-2.5 rounded-xl bg-gradient-to-br ${category.gradient}`}
                        >
                          <Icon className="w-5 h-5 text-primary-foreground" />
                        </motion.div>
                        {category.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {category.skills.map((skill, i) => (
                        <SkillBar 
                          key={i} 
                          name={skill.name} 
                          level={skill.level} 
                          delay={0.1 * i}
                        />
                      ))}
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
