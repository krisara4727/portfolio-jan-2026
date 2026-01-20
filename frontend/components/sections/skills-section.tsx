"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Server, Wrench } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      skills: [
        "React / Next.js",
        "TypeScript",
        "JavaScript",
        "HTML / CSS",
        "Tailwind CSS",
        "Material-UI",
        "Redux / MobX / Zustand",
        "Performance Optimization",
        "Code Splitting",
        "Lazy Loading",
        "Responsive Design",
        "SEO Optimization",
      ],
    },
    {
      title: "Backend Development",
      icon: Server,
      color: "from-purple-500 to-pink-500",
      skills: [
        "Node.js / NestJS",
        "Express",
        "REST API Design",
        "BFF Architecture",
        "MySQL",
        "Redis",
        "AWS Cognito",
        "Authentication & Authorization",
        "API Integration",
        "Microservices",
        "SignalR",
        "Real-time Communication",
      ],
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      color: "from-orange-500 to-red-500",
      skills: [
        "Git / GitHub",
        "Docker",
        "Grafana",
        "DevExpress",
        "Appsmith",
        "Agile / Scrum",
        "Unit Testing",
        "Integration Testing",
        "Performance Monitoring",
        "CI/CD",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-muted/30"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-float-slow" />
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
            My Expertise
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable web
            applications, focusing on performance, reliability, and user
            experience.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass h-full hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group border-primary/10">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`p-4 rounded-2xl bg-gradient-to-br ${category.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <category.icon className="h-7 w-7 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {category.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="cursor-default"
                      >
                        <Badge
                          variant="glass"
                          className="text-xs py-1.5 px-3 border-primary/20 hover:border-primary/50 hover:bg-primary/10 transition-colors"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-2xl p-8 inline-block relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <p className="text-primary font-bold mb-4 uppercase tracking-wider text-sm relative z-10">
              Languages
            </p>
            <div className="flex flex-wrap gap-4 justify-center relative z-10">
              {[
                "English (Professional)",
                "Hindi (Native)",
                "Marathi (Native)",
                "Telugu (Conversational)",
              ].map((lang, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="px-4 py-2 text-sm border-primary/20 bg-background/50"
                >
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
