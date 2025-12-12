import { Card, CardContent } from "@/components/ui/card";
import { User, Music, Camera, Telescope, Shirt, Globe, Heart } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";
import { motion } from "framer-motion";

const hobbies = [
  { name: "Singing", icon: Music, color: "from-pink-500 to-rose-500" },
  { name: "Astronomy", icon: Telescope, color: "from-indigo-500 to-purple-500" },
  { name: "Fashion Designing", icon: Shirt, color: "from-amber-500 to-orange-500" },
  { name: "Photography", icon: Camera, color: "from-cyan-500 to-blue-500" }
];

const strengths = [
  "Persistent problem solver",
  "Quick learner",
  "Strong communication",
  "Team collaboration"
];

const languages = ["Hindi", "English", "Urdu"];

export const PersonalInfo = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-glow opacity-50" />
      
      <div className="container mx-auto max-w-6xl relative">
        <SectionTitle 
          title="Beyond Work"
          subtitle="Get to know me better - my interests, strengths, and personality"
          icon={User}
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Hobbies */}
          <StaggerContainer className="lg:col-span-2">
            <Card className="h-full bg-card/70 backdrop-blur-sm border-border/50 overflow-hidden">
              <div className="h-1 bg-gradient-hero" />
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary" />
                  Hobbies & Interests
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {hobbies.map((hobby, index) => {
                    const Icon = hobby.icon;
                    return (
                      <StaggerItem key={index}>
                        <motion.div
                          whileHover={{ y: -8, scale: 1.05 }}
                          className="text-center group cursor-default"
                        >
                          <motion.div 
                            className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${hobby.color} flex items-center justify-center shadow-lg mb-3`}
                            whileHover={{ rotate: 12 }}
                          >
                            <Icon className="w-8 h-8 text-white" />
                          </motion.div>
                          <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {hobby.name}
                          </span>
                        </motion.div>
                      </StaggerItem>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </StaggerContainer>

          {/* Languages */}
          <StaggerContainer>
            <Card className="h-full bg-card/70 backdrop-blur-sm border-border/50 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold mb-6 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-accent" />
                  Languages
                </h3>
                <div className="space-y-3">
                  {languages.map((lang, index) => (
                    <StaggerItem key={index}>
                      <motion.div
                        whileHover={{ x: 8 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-primary/10 transition-colors cursor-default"
                      >
                        <span className="w-2 h-2 rounded-full bg-accent" />
                        <span className="font-medium text-foreground">{lang}</span>
                        {lang === "Hindi" && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary ml-auto">
                            Native
                          </span>
                        )}
                      </motion.div>
                    </StaggerItem>
                  ))}
                </div>
              </CardContent>
            </Card>
          </StaggerContainer>

          {/* Strengths */}
          <StaggerContainer className="lg:col-span-3">
            <Card className="bg-card/70 backdrop-blur-sm border-border/50 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
              <CardContent className="p-6">
                <h3 className="font-display text-xl font-semibold mb-6 text-center">
                  Core Strengths
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {strengths.map((strength, index) => (
                    <StaggerItem key={index}>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center cursor-default"
                      >
                        <span className="font-medium text-foreground">{strength}</span>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </div>
              </CardContent>
            </Card>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};
