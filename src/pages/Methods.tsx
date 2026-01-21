import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Lightbulb, Target, ArrowRight, Clock, BarChart3, Sparkles } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { MethodCard } from "@/components/ui/MethodCard";

const methods = [
  {
    title: "Working Memory",
    description: "Train your cognitive workspace with N-Back and CCT protocols. Working memory is the foundation of fluid intelligence and complex reasoning.",
    href: "/methods/working-memory",
    icon: Brain,
    evidenceLevel: "strong" as const,
  },
  {
    title: "Reasoning",
    description: "Develop relational reasoning through RRT and syllogistic training. The most direct path to improved logical thinking and problem-solving.",
    href: "/methods/reasoning",
    icon: Lightbulb,
    evidenceLevel: "strong" as const,
  },
  {
    title: "Attention",
    description: "Sharpen focus and visual processing with Aposner, 3D-MOT, and UFOV. Enhanced attention amplifies the effectiveness of all other training.",
    href: "/methods/attention",
    icon: Target,
    evidenceLevel: "moderate" as const,
  },
];

const principles = [
  {
    icon: Clock,
    title: "Consistency Over Intensity",
    description: "20 minutes daily beats 2 hours weekly. Your brain adapts to regular, sustained challenge.",
  },
  {
    icon: BarChart3,
    title: "Progressive Overload",
    description: "Training must get harder as you improve. Stagnation means the stimulus isn't sufficient.",
  },
  {
    icon: Target,
    title: "Transfer Focus",
    description: "The goal isn't to get better at the task—it's to improve real-world cognitive function.",
  },
];

export default function Methods() {
  return (
    <Layout>
      <PageHeader
        title="Training Methods"
        description="Evidence-based cognitive training protocols used by our community. Each method targets specific cognitive domains with measurable transfer potential."
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-6">
            {methods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <MethodCard {...method} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-40" />
        <div className="relative max-w-6xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-mono text-xl md:text-2xl font-semibold text-foreground">
              Training Principles
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="feature-card group"
              >
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/5 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <principle.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-2">
                      {principle.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                <span className="text-accent text-sm font-bold">!</span>
              </div>
              A Note on Evidence
            </h2>
            <div className="prose prose-sm text-muted-foreground max-w-none space-y-4">
              <p>
                Cognitive training research is a complex field. Some methods have robust evidence 
                (like n-back for working memory), while others show promise but need more study.
              </p>
              <p>
                We don't claim these methods will "raise your IQ" in a simplistic way. What we 
                observe—across our community's training logs and discussions—is that consistent, 
                deliberate practice improves specific cognitive skills, and these gains often 
                transfer to real-world performance in studying, problem-solving, and focus.
              </p>
              <p>
                We encourage you to track your own progress, be skeptical of overclaiming, and 
                focus on what actually helps you function better in your daily life.
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-border">
              <Link
                to="/resources"
                className="group inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              >
                Explore research resources
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
