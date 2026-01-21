import { motion } from "framer-motion";
import { Dumbbell, Heart, Timer, Route, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const benefits = [
  {
    icon: Heart,
    title: "BDNF Release",
    description: "Exercise increases Brain-Derived Neurotrophic Factor, which promotes neuroplasticity and new neuron growth.",
  },
  {
    icon: Route,
    title: "Improved Blood Flow",
    description: "Better cardiovascular fitness means more oxygen and nutrients reaching your brain.",
  },
  {
    icon: Timer,
    title: "Acute Effects",
    description: "Even a single session improves focus, mood, and executive function for hours afterward.",
  },
  {
    icon: Dumbbell,
    title: "Long-term Adaptation",
    description: "Regular exercise leads to structural brain changes—larger hippocampus, better white matter integrity.",
  },
];

const protocols = [
  {
    title: "Aerobic Exercise",
    description: "30-45 minutes of moderate-intensity cardio, 3-5x per week. Running, cycling, swimming, brisk walking all work.",
    evidence: "Strongest evidence for cognitive benefits",
    icon: "🏃",
  },
  {
    title: "Resistance Training",
    description: "2-3 sessions per week. Compound movements (squats, deadlifts, presses) are efficient. Focus on progressive overload.",
    evidence: "Good evidence for executive function",
    icon: "🏋️",
  },
  {
    title: "HIIT",
    description: "High-intensity intervals 1-2x per week. Time-efficient with strong BDNF response. Don't overdo it.",
    evidence: "Promising for neuroplasticity",
    icon: "⚡",
  },
];

export default function Exercise() {
  return (
    <Layout>
      <PageHeader
        title="Exercise"
        description="Physical exercise is one of the most evidence-backed interventions for cognitive function. It's not optional for anyone serious about cognitive enhancement."
        breadcrumb={[
          { label: "The 5 Pillars", href: "/foundations" },
          { label: "Exercise" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            How Exercise Benefits Cognition
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            Exercise Protocols
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {protocols.map((protocol, index) => (
              <motion.div
                key={protocol.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-md p-6"
              >
                <div className="text-3xl mb-4">{protocol.icon}</div>
                <h3 className="font-mono font-semibold text-foreground mb-2">
                  {protocol.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {protocol.description}
                </p>
                <span className="evidence-tag text-xs">
                  {protocol.evidence}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-md p-8">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                Minimum Effective Dose
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  If you're not currently exercising, start here:
                </p>
                <ul className="mt-3 space-y-2">
                  <li>• 20-minute brisk walk daily</li>
                  <li>• Preferably in nature (additional benefits)</li>
                  <li>• Morning walks help circadian rhythm</li>
                  <li>• Post-learning walks may aid consolidation</li>
                </ul>
                <p className="mt-3">
                  This alone will improve focus, mood, and cognitive performance. 
                  Add more as it becomes a habit.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-8">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
                Timing Exercise for Cognition
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Before cognitive work:</strong> Light cardio (10-15 min walk) 
                  primes the brain for focus. Don't exhaust yourself.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">After learning:</strong> Some evidence suggests exercise 
                  post-learning may enhance memory consolidation.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">Consistency matters more:</strong> The best time to exercise 
                  is whenever you'll actually do it consistently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
