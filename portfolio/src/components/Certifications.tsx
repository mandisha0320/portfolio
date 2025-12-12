import { Card, CardContent } from "@/components/ui/card";
import { Award, Trophy, Star, Medal, ExternalLink } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { StaggerContainer, StaggerItem, AnimatedSection } from "./AnimatedSection";
import { motion } from "framer-motion";

const certifications = [
  { name: "AWS Academy Cloud Architecting Certification", category: "Cloud" },
  { name: "Google AI Powered Performance Ads Certification", category: "AI/Marketing" },
  { name: "Google Analytics Certification", category: "Analytics" },
  { name: "Coursera: Work With Components in Figma", category: "Design" },
  { name: "Coursera: Design a Client Welcome Kit using Canva", category: "Design" },
  { name: "Deloitte: Job Simulation in Data Analytics (Forage)", category: "Data" },
  { name: "Spoken Tutorial Certificates: Python, Java, C/C++, Skill Development", category: "Programming" }
];

const achievements = [
  { title: "1st Position, Tech-O-Utsav 2025", subtitle: "InnovateExpo", icon: Trophy, color: "from-amber-400 to-yellow-500" },
  { title: "Team Lead, Bajaj HackRx 6.0", subtitle: "Hackathon", icon: Medal, color: "from-blue-400 to-indigo-500" },
  { title: "Participant, Adobe India Hackathon 2025", subtitle: "National Level", icon: Star, color: "from-pink-400 to-rose-500" }
];

export const Certifications = () => {
  return (
    <section className="py-24 px-4 bg-gradient-subtle relative overflow-hidden">
      {/* Decorative elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-20 -right-20 w-96 h-96 border border-primary/10 rounded-full"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-20 -left-20 w-72 h-72 border border-accent/10 rounded-full"
      />
      
      <div className="container mx-auto max-w-6xl relative">
        {/* Achievements Section */}
        <AnimatedSection className="mb-20">
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 mb-6 shadow-lg"
            >
              <Trophy className="w-8 h-8 text-white" />
            </motion.div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gradient mb-4">
              Achievements
            </h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto rounded-full"
            />
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <Card className="h-full bg-card/70 backdrop-blur-sm border-2 border-transparent hover:border-primary/30 transition-all duration-500 hover-shadow overflow-hidden group">
                    <div className={`h-1.5 bg-gradient-to-r ${achievement.color}`} />
                    <CardContent className="p-6 text-center">
                      <motion.div 
                        className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${achievement.color} mb-4 shadow-lg`}
                        whileHover={{ rotate: 12, scale: 1.1 }}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </motion.div>
                      <h3 className="font-display font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{achievement.subtitle}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Certifications Section */}
        <div>
          <SectionTitle 
            title="Certifications"
            subtitle="Professional certifications and continuous learning"
            icon={Award}
          />
          
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <StaggerItem key={index}>
                <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
                  <Card className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 hover:bg-card transition-all duration-300 cursor-default">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <motion.div 
                          whileHover={{ rotate: 12 }}
                          className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors"
                        >
                          <Award className="w-5 h-5 text-primary" />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors line-clamp-2">
                            {cert.name}
                          </p>
                          <span className="text-xs text-muted-foreground mt-1 inline-block px-2 py-0.5 rounded-full bg-secondary">
                            {cert.category}
                          </span>
                        </div>
                      </div>
                    </CardContent>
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
