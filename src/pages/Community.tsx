import { motion } from "framer-motion";
import { Users, MessageSquare, BookOpen, PenTool, ExternalLink, Heart, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const features = [
  { 
    icon: MessageSquare, 
    title: "Active Discussions", 
    description: "Daily conversations about training methods, progress, and transfer. Get your questions answered quickly." 
  },
  { 
    icon: PenTool, 
    title: "Training Diaries", 
    description: "Personal logs where members track progress and share insights. Learn from others' journeys." 
  },
  { 
    icon: BookOpen, 
    title: "Resource Sharing", 
    description: "Research papers, book recommendations, and tool development. Stay up to date with the science." 
  },
  { 
    icon: Users, 
    title: "Supportive Environment", 
    description: "Serious practitioners helping each other improve. No judgment, just focus on growth." 
  },
];

const principles = [
  { icon: "🧪", text: "Evidence over anecdote" },
  { icon: "📈", text: "Consistency beats intensity" },
  { icon: "🎯", text: "Transfer to real life" },
  { icon: "🔬", text: "Anti-woo, pro-clarity" },
];

export default function Community() {
  return (
    <Layout>
      <PageHeader
        title="Join the Community"
        description="429+ members actively training their cognition. Share your progress, learn from others, and accelerate your growth."
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.a
            href="https://discord.gg/cognitiveenhancement"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            className="block bg-gradient-to-br from-accent via-accent to-accent/80 text-accent-foreground rounded-2xl p-8 md:p-10 text-center relative overflow-hidden shadow-2xl shadow-accent/25"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-accent-foreground/10 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8" />
              </div>
              <h2 className="font-mono text-2xl md:text-3xl font-bold mb-3">Join Our Discord</h2>
              <p className="text-accent-foreground/80 mb-6 max-w-md mx-auto">
                The hub for all community activity. Get help, share progress, and connect with fellow practitioners.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold bg-accent-foreground/10 px-4 py-2 rounded-lg">
                Open Discord <ExternalLink className="w-4 h-4" />
              </span>
            </div>
          </motion.a>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className="feature-card group"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-6xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
              <Sparkles className="w-4 h-4" />
              Our Philosophy
            </div>
            <h2 className="font-mono text-2xl md:text-3xl font-bold text-foreground">
              What We Stand For
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.text}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="stat-card text-center"
              >
                <div className="text-3xl mb-3">{principle.icon}</div>
                <p className="text-sm font-medium text-foreground">{principle.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-card border border-border rounded-2xl p-8 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-mono text-lg font-semibold text-foreground mb-3">
              Built by Practitioners, for Practitioners
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything here—the tools, the resources, the community itself—was built by people 
              who are actively training their cognition. We're not selling anything. We're just 
              sharing what works.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
