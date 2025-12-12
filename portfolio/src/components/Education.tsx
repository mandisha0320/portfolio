import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Trophy } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science Engineering",
    institution: "Acropolis Institute of Technology & Research (AITR), Indore",
    university: "RGPV",
    period: "2023 – 2026",
    cgpa: "7.06",
    current: true
  },
  {
    degree: "Diploma",
    field: "Information Technology",
    institution: "Government Polytechnic College, Ujjain",
    university: "RGPV",
    period: "2020 – 2023",
    cgpa: "8.05",
    current: false
  },
  {
    degree: "High School Certificate (10th)",
    field: "",
    institution: "Delhi Public School, Ujjain",
    university: "Board of Secondary Education Bhopal",
    period: "2020",
    cgpa: "82.3%",
    current: false
  }
];

export const Education = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" 
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      
      <div className="container mx-auto max-w-6xl relative">
        <SectionTitle 
          title="Education"
          subtitle="My academic journey and achievements"
          icon={GraduationCap}
        />
        
        <div className="relative">
          {/* Timeline */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block" />
          
          <StaggerContainer className="space-y-8">
            {education.map((edu, index) => (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-gradient-hero border-4 border-background hidden md:flex items-center justify-center z-10">
                    {edu.current && (
                      <span className="absolute w-8 h-8 rounded-full bg-primary/30 animate-ping" />
                    )}
                  </div>
                  
                  <Card className="md:ml-20 bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-500 hover-shadow overflow-hidden">
                    <div className={`h-1 bg-gradient-to-r ${edu.current ? 'from-primary to-accent' : 'from-accent/50 to-primary/50'}`} />
                    <CardHeader>
                      <div className="flex items-start gap-4 flex-wrap">
                        <motion.div 
                          whileHover={{ rotate: -12, scale: 1.1 }}
                          className={`p-3 rounded-xl ${edu.current ? 'bg-gradient-to-br from-primary to-accent' : 'bg-secondary'}`}
                        >
                          <GraduationCap className={`w-6 h-6 ${edu.current ? 'text-primary-foreground' : 'text-primary'}`} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <CardTitle className="text-xl font-display">
                              {edu.degree}{edu.field && ` in ${edu.field}`}
                            </CardTitle>
                            {edu.current && (
                              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
                                Current
                              </span>
                            )}
                          </div>
                          <CardDescription className="mt-2">
                            {edu.institution}
                            {edu.university && ` • ${edu.university}`}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">{edu.period}</p>
                          <motion.div 
                            className="flex items-center gap-1 mt-2 justify-end"
                            whileHover={{ scale: 1.05 }}
                          >
                            <Trophy className="w-4 h-4 text-amber-500" />
                            <span className="text-lg font-bold text-gradient">{edu.cgpa}</span>
                          </motion.div>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
