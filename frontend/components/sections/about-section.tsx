"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Code, Rocket } from "lucide-react";

export function AboutSection() {
  const milestones = [
    {
      icon: GraduationCap,
      year: "2016-2020",
      title: "B.Tech in Computer Science",
      description: "Indian Institute of Information Technology, Kalyani (IIIT)",
    },
    {
      icon: Code,
      year: "2021-2024",
      title: "Full-Stack Development",
      description:
        "Built scalable applications at Kreditbee, Geekyants/ABB with focus on React, Node.js, and performance optimization",
    },
    {
      icon: Rocket,
      year: "2024-Present",
      title: "Senior Engineer at Storable",
      description:
        "Architecting BFF systems, migrating legacy platforms, and optimizing SEO for marketplace applications",
    },
  ];

  const approachItems = [
    {
      emoji: "🎯",
      title: "Problem-Solving Mindset",
      description:
        "I approach challenges systematically, breaking down complex problems into manageable solutions. Whether it's migrating legacy systems or optimizing performance, I focus on delivering measurable impact.",
    },
    {
      emoji: "🏗️",
      title: "Backend Ownership",
      description:
        "Deep expertise in designing BFF architectures, implementing authentication flows with AWS Cognito, and building Node.js wrappers for legacy APIs. I take full ownership of backend systems from design to deployment.",
    },
    {
      emoji: "⚡",
      title: "Scalability & Performance",
      description:
        "Proficient in performance optimization techniques including lazy loading, code splitting, memoization, and caching with Redis. I build applications that scale efficiently and deliver exceptional user experiences.",
    },
    {
      emoji: "📊",
      title: "Data-Driven Development",
      description:
        "Experienced with real-time monitoring using Grafana, SEO optimization for improved search rankings, and making data-informed decisions to enhance application performance and user engagement.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 -left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-pulse-glow"
          style={{ animationDelay: "2s" }}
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
            My Journey
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Passionate about building scalable systems and delivering
            exceptional user experiences. I bridge the gap between complex
            backend engineering and fluid frontend experiences.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-3 mb-20">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
            >
              <Card className="glass h-full relative overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                      <milestone.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <span className="text-sm font-bold text-primary tracking-wider uppercase">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {milestone.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden"
        >
          <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />

            <h3 className="text-3xl font-bold mb-10 text-center md:text-left">
              My <span className="text-primary">Approach</span> to Engineering
            </h3>

            <motion.div
              className="grid md:grid-cols-2 gap-10"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {approachItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex gap-5 group"
                >
                  <div className="text-3xl shrink-0 group-hover:scale-125 transition-transform duration-300">
                    {item.emoji}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
