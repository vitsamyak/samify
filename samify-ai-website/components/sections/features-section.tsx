"use client"

import { motion } from "framer-motion"
import { 
  Brain, 
  Code2, 
  MessageSquare, 
  Zap, 
  Shield, 
  Globe,
  Cpu,
  Layers,
  Sparkles
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Advanced Reasoning",
    description: "Multi-step logical reasoning that outperforms human experts in complex problem-solving scenarios.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Code2,
    title: "Code Mastery",
    description: "Write, debug, and optimize code in 50+ programming languages with near-perfect accuracy.",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: MessageSquare,
    title: "Natural Conversations",
    description: "Context-aware dialogue that remembers your preferences and adapts to your communication style.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Response times under 100ms with streaming output for real-time interaction.",
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 Type II certified with end-to-end encryption and zero data retention policies.",
    gradient: "from-red-500 to-rose-500"
  },
  {
    icon: Globe,
    title: "100+ Languages",
    description: "Native-level fluency in over 100 languages with cultural context awareness.",
    gradient: "from-indigo-500 to-violet-500"
  },
  {
    icon: Cpu,
    title: "Custom Models",
    description: "Fine-tune Samify on your data for domain-specific expertise and improved accuracy.",
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    icon: Layers,
    title: "Multi-modal",
    description: "Process text, images, audio, and video with unified understanding across all modalities.",
    gradient: "from-amber-500 to-yellow-500"
  },
]

export function FeaturesSection() {
  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6 whitespace-pre-wrap">
            {"Everything You Need, ".split("").map((char, index) => (
              <motion.span
                key={`text-1-${index}`}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.1, delay: index * 0.04 }}
              >
                {char}
              </motion.span>
            ))}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {"Nothing You Don't".split("").map((char, index) => (
                <motion.span
                  key={`text-2-${index}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.1, delay: ("Everything You Need, ".length + index) * 0.04 }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Samify is packed with powerful features designed to supercharge your productivity 
            and unlock new possibilities.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="h-full glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/50">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-3 mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3D Element Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20"
        >
          <div className="three-d-placeholder h-64 md:h-80 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground text-lg">3D Feature Showcase</p>
              <p className="text-muted-foreground/60 text-sm mt-1">Interactive 3D element space</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
