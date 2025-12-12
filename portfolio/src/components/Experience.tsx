import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { AnimatedSection } from "./AnimatedSection";
import { motion } from "framer-motion";

export const Experience = () => {
  return (
    <section className="py-24 px-4 bg-gradient-subtle relative overflow-hidden">
      {/* Timeline line decoration */}
      <div className="absolute left-1/2 top-48 bottom-24 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent hidden lg:block" />
      
      <div className="container mx-auto max-w-6xl relative">
        <SectionTitle 
          title="Professional Experience"
          subtitle="My journey in the tech industry"
          icon={Briefcase}
        />
        
        <AnimatedSection delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="max-w-3xl mx-auto bg-card/70 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-500 hover-shadow overflow-hidden">
              {/* Gradient accent */}
              <div className="h-1 bg-gradient-hero" />
              
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      whileHover={{ rotate: 12 }}
                      className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg"
                    >
                      <Briefcase className="w-6 h-6 text-primary-foreground" />
                    </motion.div>
                    <div>
                      <CardTitle className="text-2xl font-display text-foreground">
                        UI/UX Intern
                      </CardTitle>
                      <CardDescription className="text-base mt-2 font-medium">
                        Acropolis Institute of Technology & Research, Indore
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">1 month 30 days</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-3 items-start"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">
                      Developed and implemented front-end code using HTML, CSS, and JavaScript for a static college website
                    </span>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="flex gap-3 items-start"
                  >
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">
                      Collaborated with cross-functional teams to enhance user experience and interface design
                    </span>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
};
