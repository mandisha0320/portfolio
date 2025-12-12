import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Brain, Bus, Users, ImageIcon, ExternalLink, ArrowUpRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";
import { motion } from "framer-motion";

const projects = [
  {
    title: "IDMORPH",
    role: "Full Stack Developer",
    duration: "Ongoing",
    description: "Developed an intelligent image morphing web application using Python, Flask, and OpenCV.",
    details: "Implemented facial recognition and feature detection algorithms. Optimized performance using vectorized operations and caching, reducing processing time by 50%. Built a responsive React.js front end with interactive sliders and preview dashboards.",
    icon: ImageIcon,
    tags: ["Python", "Flask", "OpenCV", "React.js", "AI/ML"],
    color: "from-violet-500 to-purple-600"
  },
  {
    title: "Bus Management Tracking System",
    role: "Backend Developer",
    duration: "3 months",
    description: "Engineered a web-based platform for real-time bus tracking and schedule management for students and drivers.",
    details: "Designed and maintained backend logic to ensure accurate data processing and user accessibility.",
    icon: Bus,
    tags: ["Backend", "Web Development", "Real-time Tracking"],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Face Recognition System",
    role: "Lead Developer",
    duration: "3 months",
    description: "Led the development of a face recognition system for automated attendance tracking.",
    details: "Integrated advanced recognition algorithms to improve accuracy and reliability.",
    icon: Users,
    tags: ["AI/ML", "Computer Vision", "Attendance System"],
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Attendify",
    role: "AI Engineer & Backend Developer",
    duration: "1 week",
    description: "Built a smart curriculum and attendance application utilizing AI for enhanced educational management.",
    details: "Developed AI-powered features for intelligent scheduling and tracking.",
    icon: Brain,
    tags: ["AI", "Backend", "Education Tech"],
    color: "from-orange-500 to-amber-500"
  },
  {
    title: "GlowUp",
    role: "UI/UX Designer",
    duration: "Ongoing",
    description: "Designing an e-commerce platform for cosmetics and skincare brands.",
    details: "Focusing on intuitive user experience and modern interface aesthetics.",
    icon: Code2,
    tags: ["UI/UX", "E-commerce", "Design"],
    color: "from-pink-500 to-rose-500"
  }
];

export const Projects = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-6xl relative">
        <SectionTitle 
          title="Featured Projects"
          subtitle="A showcase of my creative and technical endeavors"
          icon={Code2}
        />
        
        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group h-full overflow-hidden bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-500 hover-shadow">
                    {/* Gradient top border */}
                    <div className={`h-1 bg-gradient-to-r ${project.color}`} />
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-start gap-4">
                        <motion.div 
                          whileHover={{ rotate: 12, scale: 1.1 }}
                          className={`p-3 rounded-xl bg-gradient-to-br ${project.color} shadow-lg`}
                        >
                          <Icon className="w-6 h-6 text-primary-foreground" />
                        </motion.div>
                        <div className="flex-1">
                          <CardTitle className="text-xl font-display group-hover:text-primary transition-colors flex items-center gap-2">
                            {project.title}
                            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </CardTitle>
                          <CardDescription className="mt-1 font-medium">
                            {project.role} • {project.duration}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground mb-3">{project.description}</p>
                      <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.details}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <Badge 
                            key={i} 
                            variant="secondary" 
                            className="bg-secondary/80 hover:bg-primary/10 hover:text-primary transition-colors"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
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
