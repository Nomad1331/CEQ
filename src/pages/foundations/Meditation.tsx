import { motion } from "framer-motion";
import { Heart, Brain, Timer, Sparkles, CheckCircle, Clock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const benefits = [
  {
    icon: Brain,
    title: "Attention Training",
    description: "Meditation is essentially attention training—you're repeatedly redirecting focus, which strengthens attentional control.",
  },
  {
    icon: Heart,
    title: "Stress Reduction",
    description: "Chronic stress impairs memory and decision-making. Meditation lowers cortisol and promotes cognitive recovery.",
  },
  {
    icon: Timer,
    title: "Improved Focus Duration",
    description: "Regular practice increases the duration you can maintain sustained attention on a single task.",
  },
  {
    icon: Sparkles,
    title: "Neuroplasticity",
    description: "Studies show meditation changes brain structure—increased gray matter in regions linked to learning and memory.",
  },
];

const protocols = [
  {
    title: "Focused Attention",
    description: "Concentrate on a single object (breath, sound, sensation). When attention wanders, notice and return. Start with 10 minutes.",
    evidence: "Strongest evidence for attention improvement",
    icon: "🎯",
  },
  {
    title: "Open Monitoring",
    description: "Observe all experiences without attachment—thoughts, sensations, sounds. Builds meta-awareness and cognitive flexibility.",
    evidence: "Good for metacognition",
    icon: "👁️",
  },
  {
    title: "Loving-Kindness",
    description: "Generate feelings of warmth and goodwill toward self and others. Reduces stress and negative rumination.",
    evidence: "Strong effects on stress reduction",
    icon: "💚",
  },
];

export default function Meditation() {
  return (
    <Layout>
      <PageHeader
        title="Meditation"
        description="Meditation isn't mystical—it's attention training. Regular practice leads to measurable changes in brain structure and improved cognitive control. The benefits overshadow CCT for stress management."
        breadcrumb={[
          { label: "The 5 Pillars", href: "/foundations" },
          { label: "Meditation" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            How Meditation Benefits Cognition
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
            Meditation Protocols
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
                  If you're not currently meditating, start here:
                </p>
                <ul className="mt-3 space-y-2">
                  <li>• 10 minutes of focused attention daily</li>
                  <li>• Focus on breath at nostrils or belly</li>
                  <li>• When mind wanders, gently return (this IS the training)</li>
                  <li>• Same time each day builds the habit</li>
                </ul>
                <p className="mt-3">
                  This alone will improve attention and reduce stress. 
                  Increase duration as it becomes natural.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-8">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                Timing for Cognitive Training
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Before cognitive training:</strong> 5-10 minutes of meditation 
                  primes attention and reduces mind-wandering during training.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">Morning practice:</strong> Sets a focused tone for the day. 
                  Better attention quality in subsequent work.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">Consistency matters most:</strong> Daily practice, even briefly, 
                  beats occasional long sessions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
