import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Palette, Rocket, Award } from "lucide-react";
import { Card } from "./ui/card";
import { Progress } from "./ui/progress";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const skills = [
    { name: "React & Next.js", level: 95, color: "from-primary to-primary/70" },
    { name: "TypeScript", level: 90, color: "from-primary to-primary/70" },
    { name: "UI/UX Design", level: 85, color: "from-accent to-accent/70" },
    { name: "Node.js", level: 80, color: "from-primary to-primary/70" },
    { name: "TailwindCSS", level: 95, color: "from-primary to-primary/70" },
    { name: "Animation (Framer)", level: 88, color: "from-accent to-accent/70" },
  ];

  const highlights = [
    { icon: Code2, title: "Clean Code", desc: "Writing maintainable, scalable solutions" },
    { icon: Palette, title: "Design Focus", desc: "Creating stunning user experiences" },
    { icon: Rocket, title: "Performance", desc: "Optimizing for speed and efficiency" },
    { icon: Award, title: "Quality", desc: "Delivering excellence in every project" },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">About Me</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A passionate developer focused on creating exceptional digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-card p-8 rounded-2xl">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent p-1">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-6xl">
                  👨‍💻
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Hi there!</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a full-stack developer with a passion for creating beautiful, functional websites and applications. 
                With several years of experience in modern web technologies, I specialize in React, TypeScript, and 
                creating seamless user experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, 
                or sharing knowledge with the developer community.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Skills & Expertise</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress 
                      value={inView ? skill.level : 0} 
                      className="h-2"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <Card className="glass-card p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
