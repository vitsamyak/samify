"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO at TechVenture",
    image: "SC",
    quote: "Samify has completely transformed how our engineering team works. The code generation is incredibly accurate, and it understands complex architectural decisions.",
    rating: 5
  },
  {
    name: "Michael Rodriguez",
    role: "AI Researcher at Stanford",
    image: "MR",
    quote: "I've tested every AI on the market. Samify's reasoning capabilities are genuinely a step ahead. It's the first AI that actually thinks before it answers.",
    rating: 5
  },
  {
    name: "Emily Watson",
    role: "Product Manager at Scale",
    image: "EW",
    quote: "The unlimited context window is a game-changer. I can load entire codebases and documentation, and Samify maintains perfect context throughout.",
    rating: 5
  },
  {
    name: "David Kim",
    role: "Founder at AI Labs",
    image: "DK",
    quote: "Switched from ChatGPT, Gemini, AND Claude to Samify. One tool that does everything better. My monthly AI spend dropped by 70%.",
    rating: 5
  },
  {
    name: "Lisa Thompson",
    role: "Senior Developer at Meta",
    image: "LT",
    quote: "The IDE integration is seamless. It's like having a senior developer pair programming with you 24/7. Absolutely worth every penny.",
    rating: 5
  },
  {
    name: "James Park",
    role: "CEO at StartupX",
    image: "JP",
    quote: "We rolled out Samify company-wide and saw a 40% increase in developer productivity within the first month. The ROI is incredible.",
    rating: 5
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Loved by{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Industry Leaders
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of professionals who have made the switch to Samify.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 group"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-4" />
              
              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-foreground font-semibold">
                  {testimonial.image}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-center text-muted-foreground mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50">
            {["Google", "Meta", "Apple", "Microsoft", "Amazon", "Netflix"].map((company) => (
              <div key={company} className="text-2xl font-bold text-muted-foreground">
                {company}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
