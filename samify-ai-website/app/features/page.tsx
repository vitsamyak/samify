"use client"

import { motion } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/sections/cta-section"
import { 
  Brain, 
  Code2, 
  MessageSquare, 
  Zap, 
  Shield, 
  Globe,
  Cpu,
  Layers,
  Sparkles,
  Eye,
  Mic,
  FileText,
  GitBranch,
  Cloud,
  Lock,
  Workflow
} from "lucide-react"

const mainFeatures = [
  {
    icon: Brain,
    title: "Advanced Reasoning Engine",
    description: "Our proprietary reasoning engine breaks down complex problems into manageable steps, ensuring accurate and thoughtful responses every time.",
    details: [
      "Multi-step logical reasoning",
      "Mathematical proof generation",
      "Causal inference understanding",
      "Self-correction capabilities"
    ],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Code2,
    title: "Superior Code Generation",
    description: "Write production-ready code in 50+ languages with intelligent debugging, optimization suggestions, and architectural guidance.",
    details: [
      "50+ programming languages",
      "Real-time error detection",
      "Performance optimization",
      "Security vulnerability scanning"
    ],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: Eye,
    title: "Vision Understanding",
    description: "Analyze images, diagrams, charts, and screenshots with unparalleled accuracy. Perfect for design reviews and data analysis.",
    details: [
      "Image-to-code conversion",
      "Chart data extraction",
      "UI/UX analysis",
      "Document OCR"
    ],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Mic,
    title: "Voice Interaction",
    description: "Speak naturally with Samify. Real-time voice transcription and natural speech synthesis for hands-free productivity.",
    details: [
      "Real-time transcription",
      "Natural speech synthesis",
      "Multi-language support",
      "Voice commands"
    ],
    gradient: "from-orange-500 to-red-500"
  },
]

const technicalFeatures = [
  { icon: FileText, title: "Unlimited Context", description: "Process entire codebases and documents without losing context" },
  { icon: GitBranch, title: "Version Control", description: "Built-in conversation versioning and branching" },
  { icon: Cloud, title: "Cloud Sync", description: "Access your conversations from any device" },
  { icon: Lock, title: "End-to-End Encryption", description: "Your data never leaves your control" },
  { icon: Workflow, title: "Custom Workflows", description: "Create automated AI-powered workflows" },
  { icon: Cpu, title: "API Access", description: "Full REST API for custom integrations" },
]

export default function FeaturesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden grid-background">
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px]"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-medium uppercase tracking-wider"
          >
            Features
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-foreground mt-4 mb-6"
          >
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Powerful People
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Discover why Samify is the most advanced AI assistant ever created.
          </motion.p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-32">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} p-4 mb-6`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {feature.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${feature.gradient}`} />
                        <span className="text-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="three-d-placeholder h-80 flex items-center justify-center animate-float">
                    <div className="text-center">
                      <feature.icon className="w-16 h-16 text-primary mx-auto mb-4" />
                      <p className="text-muted-foreground">3D Feature Demo</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Features Grid */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Technical Excellence
            </h2>
            <p className="text-lg text-muted-foreground">
              Built with enterprise-grade infrastructure
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-primary/50 transition-colors"
              >
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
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
