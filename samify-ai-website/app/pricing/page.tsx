"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, Zap, Building } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { User } from "@supabase/supabase-js"
import { useProStatus } from "@/hooks/use-pro-status"

const plans = [
  {
    name: "Free",
    description: "Perfect for trying out Samify",
    price: "$0",
    period: "forever",
    icon: Sparkles,
    features: [
      "50 messages per day",
      "Basic AI model",
      "Standard response speed",
      "Community support",
      "Web access only",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    description: "For professionals and power users",
    price: "$29",
    period: "per month",
    icon: Zap,
    features: [
      "Unlimited messages",
      "Advanced AI model (Samify-4)",
      "Priority response speed",
      "Code interpreter",
      "Vision & voice",
      "API access",
      "Email support",
      "Custom instructions",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For teams and organizations",
    price: "Custom",
    period: "contact us",
    icon: Building,
    features: [
      "Everything in Pro",
      "Samify-5 model access",
      "Custom model fine-tuning",
      "Dedicated infrastructure",
      "SSO & SAML",
      "Advanced admin controls",
      "SLA guarantees",
      "24/7 priority support",
      "On-premise deployment",
    ],
    cta: "Contact Sales",
    popular: false,
  },
]

const faqs = [
  {
    question: "What makes Samify better than ChatGPT or Claude?",
    answer: "Samify combines the best features of all leading AI tools into one platform. We offer unlimited context windows, zero-hallucination mode, native IDE integration, and real-time collaboration—features you can't find anywhere else."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes! There are no long-term contracts. You can upgrade, downgrade, or cancel your subscription at any time. If you cancel, you'll have access until the end of your billing period."
  },
  {
    question: "Is there a free trial for Pro?",
    answer: "Absolutely! Start with a 14-day free trial of Pro with no credit card required. Experience the full power of Samify before committing."
  },
  {
    question: "How does the Enterprise plan work?",
    answer: "Enterprise plans are customized to your organization's needs. Contact our sales team to discuss your requirements, get a demo, and receive a custom quote."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for Enterprise customers. All payments are processed securely through Stripe."
  },
]

export default function PricingPage() {
  const [user, setUser] = useState<User | null>(null)
  const isPro = useProStatus()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden grid-background">
        <div className="absolute inset-0">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px]"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-medium uppercase tracking-wider"
          >
            Pricing
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-foreground mt-4 mb-6"
          >
            Simple,{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Transparent
            </span>{" "}
            Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            No hidden fees. No surprise charges. Just powerful AI at fair prices.
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? "glass border-primary glow-primary" 
                    : "glass"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent text-foreground text-sm font-medium px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${plan.popular ? "bg-gradient-to-br from-primary to-accent" : "bg-secondary"} flex items-center justify-center`}>
                    <plan.icon className={`w-6 h-6 ${plan.popular ? "text-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">/{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.name === "Pro" && isPro ? (
                  <Button 
                    className="w-full bg-secondary text-secondary-foreground opacity-50 cursor-not-allowed"
                    variant="outline"
                    size="lg"
                    disabled
                  >
                    Current Plan
                  </Button>
                ) : (
                  <Link href={user ? "/payment" : "/signup"}>
                    <Button 
                      className={`w-full ${plan.popular ? "bg-gradient-to-r from-primary to-accent hover:opacity-90" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-card/50">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about Samify pricing
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Still have questions?
            </h2>
            <p className="text-muted-foreground mb-8">
              Our team is here to help. Get in touch and we&apos;ll get back to you within 24 hours.
            </p>
            <Button size="lg" variant="outline">
              Contact Support
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
