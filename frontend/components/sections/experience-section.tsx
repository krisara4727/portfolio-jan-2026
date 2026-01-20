"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, MapPin, Award } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      company: "Storable",
      position: "Software Engineer II",
      location: "Hyderabad, India",
      startDate: "October 2024",
      endDate: null,
      current: true,
      achievements: [
        "Designed ER diagrams and implemented BFF architecture for a new auction platform, migrating from the old system",
        "Developed Node.js wrapper for PHP Yii API in an auction app, integrating Cognito for authentication",
        "Migrated users from the legacy platform to the new system and implemented Grafana for monitoring",
        "Transitioned to Marketplace team, optimizing SEO to boost search rankings",
      ],
    },
    {
      company: "Geekyants / ABB",
      position: "Software Engineer III",
      location: "Bangalore, India",
      startDate: "December 2021",
      endDate: "September 2024",
      current: false,
      achievements: [
        "Built custom Appsmith widgets and implemented secure authentication with SignalR",
        "Developed scalable applications with reusable UI components and performance optimizations",
        "Enhanced real-time communication using DevExpress and cross-frame integrations",
      ],
    },
    {
      company: "Kreditbee",
      position: "Software Engineer",
      location: "Bangalore, India",
      startDate: "March 2021",
      endDate: "October 2021",
      current: false,
      achievements: [
        "Created reusable React components and improved performance with code splitting",
        "Conducted unit/integration tests to ensure maintainability",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section
      id="experience"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto max-w-5xl">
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
            Career
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A track record of building impactful software and scaling complex
            systems.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-purple-500 to-transparent hidden md:block origin-top"
          />

          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="relative"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-[26px] top-8 w-4 h-4 rounded-full border-4 border-background hidden md:block z-10 ${exp.current ? "bg-primary animate-pulse-glow shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "bg-muted-foreground"}`}
                />

                <Card
                  className={`glass md:ml-24 border-primary/10 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group relative overflow-hidden ${exp.current ? "ring-1 ring-primary/30 bg-primary/5" : ""}`}
                >
                  {exp.current && (
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                  )}

                  <CardContent className="p-8">
                    <div className="flex flex-wrap items-start justify-between gap-6 mb-8">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                            {exp.position}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10">
                              <Briefcase className="h-4 w-4 text-primary" />
                              <span className="font-bold text-foreground">
                                {exp.company}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 w-fit px-4 py-1.5 rounded-full">
                          <Calendar className="h-4 w-4" />
                          <span>
                            {exp.startDate} —{" "}
                            {exp.current ? "PRESENT" : exp.endDate}
                          </span>
                        </div>
                      </div>

                      {exp.current && (
                        <div className="animate-bounce">
                          <Badge className="bg-primary text-white px-4 py-1.5 rounded-full shadow-lg shadow-primary/40 font-bold tracking-wider">
                            ACTIVE ROLE
                          </Badge>
                        </div>
                      )}
                    </div>

                    <div className="grid gap-4">
                      {exp.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-4 p-4 rounded-xl bg-background/40 border border-white/5 hover:border-primary/20 transition-colors group/item"
                          whileHover={{ x: 10 }}
                        >
                          <div className="mt-1">
                            <Award className="h-5 w-5 text-primary opacity-50 group-hover/item:opacity-100 transition-opacity" />
                          </div>
                          <p className="text-muted-foreground group-hover/item:text-foreground transition-colors leading-relaxed">
                            {achievement}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
