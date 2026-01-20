"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Phone,
  MapPin,
  Linkedin,
} from "lucide-react";
import { sendContactForm } from "@/lib/api";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      await sendContactForm(formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send message",
      );

      // Reset error message after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-muted/30"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]" />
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
            Connect
          </motion.div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Ready to build something amazing? Whether you have a specific
            project or just want to chat, I&apos;m all ears.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 space-y-6"
          >
            <motion.div variants={itemVariants}>
              <Card className="glass overflow-hidden border-primary/10 group">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="flex items-center gap-3 text-2xl font-bold">
                    <Mail className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                    Contact Info
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <div className="group/item cursor-pointer">
                    <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2 opacity-70">
                      Email
                    </p>
                    <a
                      href="mailto:chivtekrishna.4727@gmail.com"
                      className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2"
                    >
                      chivtekrishna.4727@gmail.com
                      <Send className="h-4 w-4 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                    </a>
                  </div>
                  <div className="group/item cursor-pointer">
                    <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2 opacity-70">
                      Phone
                    </p>
                    <a
                      href="tel:+918790418161"
                      className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2"
                    >
                      +91 8790418161
                      <Phone className="h-4 w-4 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                    </a>
                  </div>
                  <div className="group/item">
                    <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2 opacity-70">
                      Location
                    </p>
                    <p className="text-lg font-medium flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary/60" /> Adilabad,
                      India
                    </p>
                  </div>
                  <div className="group/item cursor-pointer">
                    <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2 opacity-70">
                      Professional
                    </p>
                    <a
                      href="https://www.linkedin.com/in/krishna-chivte-2708b816a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg font-medium hover:text-primary transition-colors flex items-center gap-2 break-all"
                    >
                      <Linkedin className="h-5 w-5 text-primary/60" />{" "}
                      linkedin.com/in/krishna-chivte
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="glass rounded-[2rem] p-8 border-primary/5 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
                🚀 Open to Opportunities
              </h3>
              <p className="text-muted-foreground leading-relaxed relative z-10">
                I&apos;m actively looking for full-stack roles focused on
                <strong> scalable systems</strong> and{" "}
                <strong>high-performance</strong> user interfaces. Let&apos;s
                discuss how I can contribute to your team.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            <Card className="glass relative overflow-hidden border-primary/10">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
              <CardHeader className="p-8">
                <CardTitle className="text-3xl font-bold">
                  Email Me Directly
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-bold uppercase tracking-tight ml-4"
                      >
                        Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="rounded-2xl border-primary/10 bg-background/50 focus:ring-2 focus:ring-primary/20 h-12 transition-all"
                        disabled={status === "loading"}
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-bold uppercase tracking-tight ml-4"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="rounded-2xl border-primary/10 bg-background/50 focus:ring-2 focus:ring-primary/20 h-12 transition-all"
                        disabled={status === "loading"}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-bold uppercase tracking-tight ml-4"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="How can I help you today?"
                      rows={6}
                      required
                      className="rounded-2xl border-primary/10 bg-background/50 focus:ring-2 focus:ring-primary/20 transition-all resize-none p-4"
                      disabled={status === "loading"}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {status === "success" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-sm font-medium"
                      >
                        <CheckCircle className="h-5 w-5" />
                        <span>
                          Message sent successfully! I&apos;ll get back to you
                          soon.
                        </span>
                      </motion.div>
                    )}

                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium"
                      >
                        <AlertCircle className="h-5 w-5" />
                        <span>
                          {errorMessage ||
                            "Failed to send message. Please check the console."}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    type="submit"
                    className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 transition-all active:scale-[0.98] group"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <motion.div
                        initial={{ rotate: 0 }}
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1 }}
                      >
                        <Send className="h-5 w-5" />
                      </motion.div>
                    ) : (
                      <>
                        <Send className="mr-3 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        Launch Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
