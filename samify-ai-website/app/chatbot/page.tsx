"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Send, Bot, User, MessageSquare, Plus, Settings, LogOut, PanelLeftClose, PanelLeftOpen, Edit2, Check } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import { useProStatus } from "@/hooks/use-pro-status"

const dummyChat = [
  { role: "bot", content: "Hello! I am Samify AI. How can I help you today?" },
]

export default function ChatbotPage() {
  const [messages, setMessages] = useState(dummyChat)
  const [input, setInput] = useState("")
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const isPro = useProStatus()
  
  // Conversations State
  const [conversations, setConversations] = useState([
    { id: 1, name: "General Chat" },
    { id: 2, name: "Idea Brainstorming" },
    { id: 3, name: "Code Debugging" },
  ])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")

  const handleNewChat = () => {
    const randomNames = ["Project Planning", "Quick Question", "Writing Assistant", "Data Analysis"]
    const newName = randomNames[Math.floor(Math.random() * randomNames.length)] + " " + Math.floor(Math.random() * 100)
    setConversations([{ id: Date.now(), name: newName }, ...conversations])
    setMessages(dummyChat)
  }

  const startEditing = (id: number, currentName: string) => {
    setEditingId(id)
    setEditName(currentName)
  }

  const saveEdit = (id: number) => {
    setConversations(conversations.map(c => c.id === id ? { ...c, name: editName || c.name } : c))
    setEditingId(null)
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const newMessages = [...messages, { role: "user", content: input }]
    setMessages(newMessages)
    setInput("")

    // Dummy response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", content: "That's an interesting point! As a dummy AI, I'm just here to show you how amazing Samify looks. Imagine a super smart response right here!" }
      ])
    }, 1000)
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ width: 260, x: 0 }}
        animate={{ width: isSidebarOpen ? 260 : 0, x: isSidebarOpen ? 0 : -260 }}
        className="flex h-full flex-col border-r border-border bg-card/50 backdrop-blur-md"
      >
        <div className="p-4 w-[260px]">
          <Button onClick={handleNewChat} className="w-full justify-start gap-2" variant="outline">
            <Plus className="h-4 w-4" />
            New Chat
          </Button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 w-[260px]">
          <div className="flex items-center justify-between mb-3 px-2">
            <span className="text-xs font-medium text-muted-foreground">Recent</span>
            <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">{conversations.length}</span>
          </div>
          {conversations.map((conv) => (
            <div key={conv.id} className="group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
              <MessageSquare className="h-4 w-4 shrink-0" />
              {editingId === conv.id ? (
                <div className="flex items-center gap-1 w-full">
                  <Input 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="h-6 w-full text-xs px-1"
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && saveEdit(conv.id)}
                    onBlur={() => saveEdit(conv.id)}
                  />
                  <button onClick={() => saveEdit(conv.id)} className="shrink-0 text-primary hover:text-primary/80">
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <span className="truncate flex-1 text-left">{conv.name}</span>
                  <button 
                    onClick={() => startEditing(conv.id, conv.name)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 hover:text-primary"
                  >
                    <Edit2 className="h-3 w-3" />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border w-[260px] space-y-2">
          <Link href="/profile">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
              <LogOut className="h-4 w-4" />
              Exit Chat
            </Button>
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col relative h-full">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              {isSidebarOpen ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}
            </Button>
            <span className="font-semibold tracking-tight">Samify AI <span className="text-xs ml-2 rounded-full bg-primary/20 px-2 py-0.5 text-primary">Preview</span></span>
          </div>
          <div className="flex items-center gap-2">
            {!isPro && (
              <Link href="/pricing">
                <Button size="sm" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                  Upgrade to Pro
                </Button>
              </Link>
            )}
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth pb-32">
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((msg, i) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={i}
                className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-gradient-to-br from-primary to-accent text-primary-foreground"}`}>
                  {msg.role === "user" ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
                </div>
                <div className={`flex max-w-[80%] flex-col gap-1 rounded-2xl px-5 py-3.5 text-sm ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-card/80 border border-border/50 text-foreground shadow-sm backdrop-blur-md"}`}>
                  <p className="leading-relaxed">{msg.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 w-full bg-gradient-to-t from-background via-background to-transparent pt-10 pb-6 px-4 md:px-8 z-10">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSend} className="relative flex items-center rounded-2xl border border-border/60 bg-card/50 shadow-lg backdrop-blur-xl transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Samify AI..."
                className="min-h-[56px] w-full resize-none border-0 bg-transparent px-5 py-4 focus-visible:ring-0 placeholder:text-muted-foreground/60"
              />
              <Button type="submit" size="icon" disabled={!input.trim()} className="absolute right-3 h-10 w-10 shrink-0 rounded-xl bg-primary text-primary-foreground transition-all disabled:opacity-50 hover:bg-primary/90">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Samify AI can make mistakes. Consider verifying important information.
            </p>
          </div>
        </div>
        
        {/* Background Effects */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
          <div className="absolute -bottom-1/4 -left-1/4 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[100px]" />
          <div className="absolute inset-0 grid-background opacity-[0.03]" />
        </div>
      </main>
    </div>
  )
}
