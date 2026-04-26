import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";

interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  tags: string[];
  demoLink: string;
  githubLink: string;
}

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Modern online shopping experience with real-time inventory",
      fullDescription: "A full-stack e-commerce solution featuring real-time inventory management, secure payment processing, and an intuitive user interface. Built with React, Node.js, and PostgreSQL.",
      image: "🛍️",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative project management with real-time updates",
      fullDescription: "A comprehensive task management system with team collaboration features, real-time updates, and advanced filtering. Implements drag-and-drop functionality and customizable workflows.",
      image: "📋",
      tags: ["Next.js", "TypeScript", "Supabase", "Framer Motion"],
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Beautiful weather forecast with interactive maps",
      fullDescription: "An elegant weather application providing accurate forecasts, interactive weather maps, and location-based alerts. Features beautiful animations and responsive design.",
      image: "🌤️",
      tags: ["React", "API Integration", "Charts.js", "TailwindCSS"],
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "Data visualization for social media insights",
      fullDescription: "A powerful analytics dashboard for social media metrics featuring real-time data visualization, trend analysis, and automated reporting capabilities.",
      image: "📊",
      tags: ["Vue.js", "D3.js", "Firebase", "Express"],
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 5,
      title: "Fitness Tracker",
      description: "Personal fitness journey with workout plans",
      fullDescription: "A comprehensive fitness tracking application with personalized workout plans, progress tracking, and nutrition guidance. Includes social features and gamification.",
      image: "💪",
      tags: ["React Native", "MongoDB", "GraphQL", "Redux"],
      demoLink: "#",
      githubLink: "#",
    },
    {
      id: 6,
      title: "Recipe Finder",
      description: "Discover and share culinary creations",
      fullDescription: "An interactive recipe platform where users can discover, save, and share their favorite recipes. Features advanced search, dietary filters, and meal planning tools.",
      image: "🍳",
      tags: ["Next.js", "Prisma", "PostgreSQL", "AWS S3"],
      demoLink: "#",
      githubLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of my recent work showcasing various technologies and creative solutions
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card 
                className="glass-card overflow-hidden group cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl">
                  {project.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Demo
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedProject?.title}</DialogTitle>
            <DialogDescription className="text-base pt-4">
              {selectedProject?.fullDescription}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Technologies Used:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject?.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <Button className="flex-1 bg-primary hover:bg-primary/90">
                <ExternalLink className="h-4 w-4 mr-2" />
                View Live Demo
              </Button>
              <Button variant="outline" className="flex-1">
                <Github className="h-4 w-4 mr-2" />
                View Source
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
