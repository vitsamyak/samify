"use client"

import { motion } from "framer-motion"
import { Check, X, Sparkles } from "lucide-react"

const competitors = [
  { name: "ChatGPT", logo: "GPT" },
  { name: "Gemini", logo: "G" },
  { name: "Claude", logo: "C" },
  { name: "Cursor", logo: "⌘" },
]

const features = [
  { 
    name: "Real-time Web Search", 
    samify: true, 
    chatgpt: true, 
    gemini: true, 
    claude: false, 
    cursor: false 
  },
  { 
    name: "Code Generation & Debugging", 
    samify: true, 
    chatgpt: true, 
    gemini: true, 
    claude: true, 
    cursor: true 
  },
  { 
    name: "Multi-modal Understanding", 
    samify: true, 
    chatgpt: true, 
    gemini: true, 
    claude: true, 
    cursor: false 
  },
  { 
    name: "Native IDE Integration", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: false, 
    cursor: true 
  },
  { 
    name: "Unlimited Context Window", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: true, 
    cursor: false 
  },
  { 
    name: "Custom AI Agents", 
    samify: true, 
    chatgpt: true, 
    gemini: false, 
    claude: false, 
    cursor: false 
  },
  { 
    name: "Real-time Collaboration", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: false, 
    cursor: true 
  },
  { 
    name: "Self-improving Memory", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: true, 
    cursor: false 
  },
  { 
    name: "Zero Hallucination Mode", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: false, 
    cursor: false 
  },
  { 
    name: "Unified Pricing Model", 
    samify: true, 
    chatgpt: false, 
    gemini: false, 
    claude: false, 
    cursor: false 
  },
]

export function ComparisonSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Comparison</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Why Samify is{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Superior
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We took the best features from every leading AI and made them better. 
            See how Samify outperforms the competition.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="w-full overflow-x-auto pb-4"
        >
          <div className="glass rounded-2xl p-6 min-w-[800px]">
            {/* Header Row */}
            <div className="grid grid-cols-6 gap-4 pb-6 border-b border-border">
              <div className="text-left text-muted-foreground font-medium">Features</div>
              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                    <Sparkles className="w-6 h-6 text-foreground" />
                  </div>
                  <span className="font-bold text-foreground">Samify</span>
                </motion.div>
              </div>
              {competitors.map((comp) => (
                <div key={comp.name} className="text-center">
                  <div className="inline-flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                      <span className="text-lg font-bold text-muted-foreground">{comp.logo}</span>
                    </div>
                    <span className="text-muted-foreground">{comp.name}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Feature Rows */}
            <div className="divide-y divide-border">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-6 gap-4 py-4 items-center hover:bg-secondary/30 transition-colors rounded-lg"
                >
                  <div className="text-foreground font-medium">{feature.name}</div>
                  <div className="flex justify-center">
                    {feature.samify ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center"
                      >
                        <Check className="w-5 h-5 text-green-400" />
                      </motion.div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
                        <X className="w-5 h-5 text-destructive" />
                      </div>
                    )}
                  </div>
                  {[feature.chatgpt, feature.gemini, feature.claude, feature.cursor].map((hasFeature, i) => (
                    <div key={i} className="flex justify-center">
                      {hasFeature ? (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                          <Check className="w-5 h-5 text-muted-foreground" />
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                          <X className="w-5 h-5 text-destructive/60" />
                        </div>
                      )}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="text-5xl font-bold text-foreground">10/10</div>
              <div className="text-left">
                <div className="text-primary font-semibold">Samify</div>
                <div className="text-muted-foreground text-sm">All features included</div>
              </div>
            </div>
            <p className="text-muted-foreground">
              While other AI tools only cover a fraction of features, Samify delivers the complete package.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
