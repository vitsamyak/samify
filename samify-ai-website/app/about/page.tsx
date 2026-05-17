"use client"

import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/sections/cta-section"
import { Sparkles, Target, Heart, Lightbulb, Users, Globe, Rocket, Shield } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence First",
    description: "We don't settle for good enough. Every feature, every interaction is crafted to be the best in class."
  },
  {
    icon: Heart,
    title: "User-Centric",
    description: "Our users are at the heart of everything we do. We listen, learn, and iterate based on real feedback."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We push the boundaries of what's possible with AI, pioneering new techniques and approaches."
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description: "We're committed to building AI responsibly, with transparency, security, and ethics as core principles."
  },
]

const milestones = [
  { year: "2023", title: "Founded", description: "Samify was born from a vision to unify the best of AI" },
  { year: "2024", title: "1M Users", description: "Reached our first million users in just 8 months" },
  { year: "2024", title: "Series B", description: "Raised $200M to accelerate development" },
  { year: "2025", title: "Samify-4", description: "Launched our most advanced model yet" },
  { year: "2026", title: "10M Users", description: "Growing to serve millions worldwide" },
]

const team = [
  { name: "Alex Chen", role: "CEO & Co-founder", image: "AC" },
  { name: "Maya Patel", role: "CTO & Co-founder", image: "MP" },
  { name: "David Kim", role: "Chief AI Officer", image: "DK" },
  { name: "Sarah Johnson", role: "VP of Engineering", image: "SJ" },
  { name: "Marcus Williams", role: "VP of Product", image: "MW" },
  { name: "Elena Rodriguez", role: "VP of Design", image: "ER" },
]

const stats = [
  { icon: Users, value: "10M+", label: "Active Users" },
  { icon: Globe, value: "150+", label: "Countries" },
  { icon: Rocket, value: "500M+", label: "Queries/Day" },
  { icon: Shield, value: "99.99%", label: "Uptime" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden grid-background">
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 right-1/3 w-96 h-96 bg-primary/20 rounded-full blur-[128px]"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary text-sm font-medium uppercase tracking-wider"
            >
              About Us
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-foreground mt-4 mb-6"
            >
              Building the{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Future of AI
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground"
            >
              We started Samify with a simple belief: AI should amplify human potential, 
              not replace it. Our mission is to create the most helpful, harmless, and honest 
              AI assistant in the world.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Mission</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
                Democratizing Access to AI
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe that powerful AI shouldn&apos;t be locked behind paywalls or limited to tech giants. 
                Samify is built to give everyone—from students to startups to enterprises—access to 
                world-class AI capabilities.
              </p>
              <p className="text-lg text-muted-foreground">
                By combining the best features of leading AI tools into one unified platform, we&apos;re 
                making it easier than ever to harness the power of artificial intelligence for 
                creativity, productivity, and problem-solving.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="three-d-placeholder h-80 flex items-center justify-center animate-float">
                <div className="text-center">
                  <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">3D Mission Visual</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
              What Drives Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:border-primary/50 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent p-3 mx-auto mb-4">
                  <value.icon className="w-full h-full text-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4">
              Milestones
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year + milestone.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="glass rounded-2xl p-6 inline-block">
                      <div className="text-primary font-bold text-lg">{milestone.year}</div>
                      <div className="text-xl font-semibold text-foreground">{milestone.title}</div>
                      <div className="text-muted-foreground">{milestone.description}</div>
                    </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow-primary" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">
              Meet the People Behind Samify
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A world-class team of AI researchers, engineers, and designers united by a common vision.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 text-center hover:border-primary/50 transition-colors group"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-foreground group-hover:scale-110 transition-transform">
                  {member.image}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  )
}
