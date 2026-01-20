"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Lock,
  Zap,
  Activity,
  GitBranch,
  Cloud,
  CheckCircle2,
} from "lucide-react";

export function BackendShowcaseSection() {
  const architectureHighlights = [
    {
      icon: GitBranch,
      title: "BFF Architecture",
      description:
        "Designed and implemented Backend-for-Frontend architecture for auction platform",
      details: [
        "Separated concerns between client and server",
        "Optimized data fetching for frontend needs",
        "Reduced over-fetching and under-fetching",
        "Improved performance and maintainability",
      ],
    },
    {
      icon: Lock,
      title: "Authentication & Authorization",
      description: "Integrated AWS Cognito for secure user management",
      details: [
        "JWT-based authentication flow",
        "User migration from legacy system",
        "Role-based access control",
        "Secure session management",
      ],
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Implemented caching and optimization strategies",
      details: [
        "Redis caching for frequently accessed data",
        "Code splitting and lazy loading",
        "Memoization techniques",
        "Database query optimization",
      ],
    },
    {
      icon: Activity,
      title: "Monitoring & Observability",
      description: "Set up comprehensive monitoring with Grafana",
      details: [
        "Real-time performance metrics",
        "Error tracking and alerting",
        "User behavior analytics",
        "System health dashboards",
      ],
    },
  ];

  const apiDesignPrinciples = [
    {
      icon: Database,
      title: "RESTful API Design",
      points: [
        "Resource-based URL structure",
        "Proper HTTP methods (GET, POST, PUT, DELETE)",
        "Consistent response formats",
        "Versioning strategy",
      ],
    },
    {
      icon: Cloud,
      title: "Integration Patterns",
      points: [
        "Node.js wrapper for PHP Yii API",
        "SignalR for real-time communication",
        "Cross-frame integrations",
        "Third-party API integration",
      ],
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
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="backend-showcase"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-muted/30"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse-glow" />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] animate-pulse-glow"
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
            Engineering
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            System <span className="gradient-text">Architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Deep dive into scalable backend systems, API design patterns, and
            performance engineering.
          </p>
        </motion.div>

        {/* Architecture Highlights */}
        <motion.div
          className="grid gap-6 md:grid-cols-2 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {architectureHighlights.map((highlight, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass h-full border-primary/10 group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardHeader className="relative z-10 p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-primary shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <highlight.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {highlight.title}
                    </CardTitle>
                  </div>
                  <p className="text-muted-foreground leading-relaxed italic">
                    {highlight.description}
                  </p>
                </CardHeader>
                <CardContent className="relative z-10 px-8 pb-8 pt-0">
                  <ul className="grid gap-3">
                    {highlight.details.map((detail, i) => (
                      <li
                        key={i}
                        className="text-sm flex items-start group/item"
                      >
                        <CheckCircle2 className="h-4 w-4 text-primary mr-3 mt-0.5 shrink-0 group-hover/item:scale-125 transition-transform" />
                        <span className="text-muted-foreground group-hover/item:text-foreground transition-colors">
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* API Design Principles */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-8 text-center md:text-left flex items-center gap-3"
          >
            <div className="h-8 w-1 bg-primary rounded-full" />
            Core Integration Design
          </motion.h3>
          <div className="grid gap-8 md:grid-cols-2">
            {apiDesignPrinciples.map((principle, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="glass border-primary/5 hover:border-primary/20 transition-colors group">
                  <CardHeader className="p-8 pb-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <principle.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-xl font-bold">
                        {principle.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-8 pt-0">
                    <div className="grid grid-cols-1 gap-3">
                      {principle.points.map((point, i) => (
                        <div
                          key={i}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-3" />
                          {point}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
