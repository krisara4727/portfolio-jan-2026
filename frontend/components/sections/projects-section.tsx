"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink,
  Github,
  Code,
  Layout,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Image from "next/image";

export function ProjectsSection() {
  const projects = [
    {
      id: "vortex",
      title: "Project VorteX",
      description:
        "High-Concurrency Virtual Waiting Room & Traffic Control System",
      problem:
        "Designed to handle massive traffic spikes by offloading excess users to a high-performance, Redis-backed priority queuing system. This project demonstrates high-scale system design and atomic concurrency management.",
      technologies: [
        "NestJS",
        "Redis (Lua)",
        "Socket.io",
        "Next.js 14",
        "Edge Middleware",
        "Docker",
      ],
      features: [
        "Atomic Concurrency using Redis Lua scripts",
        "Real-time state synchronization via WebSockets",
        "Priority Queuing with VIP skip-the-line support",
        "Edge Traffic Guarding using Next.js Middleware",
        "Geo-Fencing and Anomalous Behavior Detection",
        "Mission Control Admin Dashboard for real-time throttling",
      ],
      github:
        "https://github.com/krisara4727/Vortex-High-Concurrency-Virtual-Waiting-Room",
      link: "http://localhost:3001",
      icon: Zap,
      image: "/projects/vortex-dashboard.png",
      color: "from-cyan-400 via-blue-500 to-purple-600",
      emoji: "⚡",
    },
    {
      id: "pathfinding",
      title: "Path Finding Algorithms Visualizer",
      description:
        "Interactive visualization tool for shortest path algorithms",
      problem:
        "Understanding complex pathfinding algorithms can be challenging without visual representation. This project makes Dijkstra's and DFS algorithms intuitive and educational.",
      technologies: [
        "JavaScript",
        "HTML5",
        "CSS3",
        "Algorithms",
        "Data Structures",
      ],
      features: [
        "Real-time visualization of Dijkstra's algorithm",
        "Depth-First Search (DFS) implementation",
        "Interactive grid for creating obstacles",
        "Step-by-step algorithm execution",
        "Performance metrics and comparison",
      ],
      link: "https://krisara4727.github.io/pathfinding-dijkstra-and-dfs-/",
      github: "https://github.com/krisara4727/pathfinding-dijkstra-and-dfs-",
      icon: Layout,
      color: "from-blue-600 to-indigo-600",
      emoji: "🗺️",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Platform",
      description:
        "Full-stack MERN application with authentication and cart functionality",
      problem:
        "Built a complete e-commerce solution demonstrating full-stack development skills with modern web technologies and best practices.",
      technologies: ["MongoDB", "Express", "React", "Node.js", "JWT", "Redux"],
      features: [
        "User authentication with JWT",
        "Product catalog with search and filters",
        "Shopping cart functionality",
        "Order management system",
        "Responsive design for all devices",
        "RESTful API architecture",
      ],
      github: "https://github.com/krisara4727",
      icon: ShieldCheck,
      color: "from-purple-600 to-pink-600",
      emoji: "🛒",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 -right-20 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-glow" />
        <div
          className="absolute bottom-1/3 -left-20 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] animate-pulse-glow"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium"
          >
            My Work
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Practical implementations of complex architectural patterns and
            user-centric design principles.
          </p>
        </motion.div>

        <motion.div
          className="space-y-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="glass overflow-hidden border-primary/10 group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500">
                <div className="grid md:grid-cols-2 gap-0">
                  <motion.div
                    className={`relative h-80 md:h-auto bg-gradient-to-br ${project.color} flex items-center justify-center p-6 overflow-hidden`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="absolute inset-0 z-0">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-contain p-4 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        />
                      ) : (
                        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)] animate-pulse-glow" />
                      )}
                    </div>

                    <div className="text-center relative z-10">
                      {!project.image && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.5 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            delay: 0.3,
                            type: "spring",
                            stiffness: 100,
                          }}
                          className="text-9xl mb-6 filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500"
                        >
                          {project.emoji}
                        </motion.div>
                      )}
                      <div className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                        <p className="text-sm font-bold text-white uppercase tracking-widest">
                          {project.id === "pathfinding"
                            ? "Algorithm Visualizer"
                            : project.id === "vortex"
                              ? "System Architecture"
                              : "Full-Stack System"}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <CardHeader className="p-0 mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <project.icon className="h-5 w-5 text-primary" />
                        <span className="text-sm font-bold text-primary tracking-tighter uppercase italic">
                          Case Study
                        </span>
                      </div>
                      <CardTitle className="text-3xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-lg leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="p-0 space-y-8">
                      <div>
                        <h4 className="font-bold mb-3 text-sm text-foreground uppercase tracking-wider flex items-center gap-2">
                          <Code className="h-4 w-4" /> The Challenge
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-bold mb-3 text-sm text-foreground uppercase tracking-wider">
                          Tech Stack
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, i) => (
                            <Badge
                              key={i}
                              variant="glass"
                              className="px-3 py-1 hover:bg-primary/20 transition-colors"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-4">
                        {project.link && (
                          <Button
                            size="lg"
                            className="rounded-full px-8 shadow-lg shadow-primary/20"
                            asChild
                          >
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="mr-2 h-5 w-5" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                        {project.github && (
                          <Button
                            size="lg"
                            variant="outline"
                            className="rounded-full px-8 glass-hover"
                            asChild
                          >
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="mr-2 h-5 w-5" />
                              View Code
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
