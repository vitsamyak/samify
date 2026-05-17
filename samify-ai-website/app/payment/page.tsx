"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CreditCard, Smartphone, QrCode, CheckCircle2, ChevronRight, ShieldCheck, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const paymentMethods = [
  { id: "gpay", name: "Google Pay", icon: Smartphone, description: "Pay securely with GPay" },
  { id: "phonepe", name: "PhonePe", icon: Smartphone, description: "Fast payments via PhonePe" },
  { id: "upi", name: "UPI ID", icon: Smartphone, description: "Enter any valid UPI ID" },
  { id: "card", name: "Credit / Debit Card", icon: CreditCard, description: "Visa, Mastercard, Amex" },
  { id: "qrcode", name: "UPI QR Code", icon: QrCode, description: "Scan to pay" },
]

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<string>("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // Simulate payment processing
    setTimeout(() => {
      localStorage.setItem("isPro", "true")
      window.dispatchEvent(new Event("proStatusChanged"))
      setIsProcessing(false)
      setIsSuccess(true)
    }, 2000)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-[0.05]" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 p-8 rounded-3xl glass text-center max-w-md w-full mx-4 border-primary/20 bg-card/60 backdrop-blur-xl shadow-2xl"
        >
          <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-3">Payment Successful!</h2>
          <p className="text-muted-foreground mb-8">
            Thank you for upgrading. Your Pro subscription is now active.
          </p>
          <Link href="/chatbot">
            <Button size="lg" className="w-full bg-gradient-to-r from-primary to-accent glow-primary">
              Start Using Samify AI
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background relative overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-[0.03]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/pricing">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-secondary">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
            <p className="text-muted-foreground">Complete your purchase to upgrade to Pro</p>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_380px] gap-8">
          {/* Payment Methods */}
          <div className="space-y-6">
            <div className="glass rounded-3xl p-6 bg-card/60 backdrop-blur-md">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" />
                Select Payment Method
              </h2>
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full flex items-center p-4 rounded-2xl border transition-all duration-200 ${
                      selectedMethod === method.id 
                        ? "border-primary bg-primary/10 ring-1 ring-primary/20" 
                        : "border-border/60 hover:border-border hover:bg-secondary/50 bg-background/50"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                      selectedMethod === method.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
                    }`}>
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div className="text-left flex-1">
                      <div className="font-semibold text-foreground">{method.name}</div>
                      <div className="text-xs text-muted-foreground">{method.description}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedMethod === method.id ? "border-primary" : "border-muted-foreground/30"
                    }`}>
                      {selectedMethod === method.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {selectedMethod === "card" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass rounded-3xl p-6 bg-card/60 backdrop-blur-md overflow-hidden"
                >
                  <h3 className="font-semibold mb-4 text-foreground">Card Details</h3>
                  <form onSubmit={handlePayment} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Card Number</label>
                      <Input placeholder="0000 0000 0000 0000" className="bg-background/50" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Expiry Date</label>
                        <Input placeholder="MM/YY" className="bg-background/50" required />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-muted-foreground mb-1.5 block">CVV</label>
                        <Input placeholder="123" type="password" maxLength={4} className="bg-background/50" required />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Name on Card</label>
                      <Input placeholder="John Doe" className="bg-background/50" required />
                    </div>
                    <Button type="submit" disabled={isProcessing} className="w-full mt-2 bg-gradient-to-r from-primary to-accent glow-primary">
                      {isProcessing ? "Processing..." : "Pay $29.00"}
                    </Button>
                  </form>
                </motion.div>
              )}

              {(selectedMethod === "gpay" || selectedMethod === "phonepe" || selectedMethod === "upi") && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass rounded-3xl p-6 bg-card/60 backdrop-blur-md overflow-hidden"
                >
                  <h3 className="font-semibold mb-4 text-foreground">Enter UPI ID</h3>
                  <form onSubmit={handlePayment} className="space-y-4">
                    <div>
                      <Input placeholder="username@upi" className="bg-background/50" required />
                      <p className="text-xs text-muted-foreground mt-2">A payment request will be sent to your UPI app.</p>
                    </div>
                    <Button type="submit" disabled={isProcessing} className="w-full bg-gradient-to-r from-primary to-accent glow-primary">
                      {isProcessing ? "Processing..." : "Pay $29.00"}
                    </Button>
                  </form>
                </motion.div>
              )}

              {selectedMethod === "qrcode" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="glass rounded-3xl p-6 bg-card/60 backdrop-blur-md text-center overflow-hidden"
                >
                  <h3 className="font-semibold mb-6 text-foreground">Scan QR Code with any UPI App</h3>
                  <div className="bg-white p-4 rounded-2xl inline-block mb-6 shadow-md">
                    <QrCode className="w-48 h-48 text-black" />
                  </div>
                  <Button onClick={handlePayment} disabled={isProcessing} className="w-full bg-gradient-to-r from-primary to-accent glow-primary">
                    {isProcessing ? "Verifying..." : "I have completed the payment"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass rounded-3xl p-6 bg-card/80 backdrop-blur-xl sticky top-24 border-primary/10">
              <h2 className="text-xl font-bold mb-6 text-foreground">Order Summary</h2>
              
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-lg shadow-inner">
                  Pro
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Samify Pro Plan</h3>
                  <p className="text-sm text-muted-foreground">Monthly subscription</p>
                </div>
              </div>

              <div className="space-y-3 text-sm mb-6 pb-6 border-b border-border/50">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground font-medium">$29.00</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Taxes</span>
                  <span className="text-foreground font-medium">$0.00</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="block text-sm text-muted-foreground">Total due today</span>
                  <span className="text-3xl font-bold text-foreground">$29.00</span>
                </div>
                <span className="text-sm text-muted-foreground">USD</span>
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 p-3 rounded-lg">
                <ShieldCheck className="h-4 w-4 text-green-500 shrink-0" />
                <span>Guaranteed safe & secure checkout powered by Stripe.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
