import { motion } from "framer-motion";
import { MessageCircle, Users, Brain, Lightbulb, CheckCircle, Heart } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const benefits = [
  {
    icon: Brain,
    title: "Cognitive Complexity",
    description: "Social interaction requires theory of mind, language processing, memory retrieval, and executive function simultaneously.",
  },
  {
    icon: Users,
    title: "Accountability",
    description: "Sharing goals with others creates external motivation. Training diaries and community discussion reinforce consistency.",
  },
  {
    icon: Lightbulb,
    title: "Novel Perspectives",
    description: "Discussion exposes you to different viewpoints and problem-solving approaches, stimulating cognitive flexibility.",
  },
  {
    icon: Heart,
    title: "Stress Buffer",
    description: "Strong social connections reduce chronic stress, which otherwise impairs memory and cognitive performance.",
  },
];

const protocols = [
  {
    title: "Active Discussion",
    description: "Engage in meaningful conversation about complex topics. Our Discord channels for training methods are perfect for this.",
    evidence: "Engages multiple cognitive systems",
    icon: "💬",
  },
  {
    title: "Training Diaries",
    description: "Share your training progress with others. Explaining your approach forces deeper processing and reflection.",
    evidence: "Enhances metacognition",
    icon: "📓",
  },
  {
    title: "Collaborative Problem-Solving",
    description: "Work through puzzles, discussions, or tool-building with community members. Social cognition plus task cognition.",
    evidence: "Compounds cognitive demands",
    icon: "🧩",
  },
];

export default function Social() {
  return (
    <Layout>
      <PageHeader
        title="Social Interaction"
        description="Meaningful social engagement is one of the most cognitively demanding activities we do. It exercises language, memory, theory of mind, and executive function all at once. Don't neglect this pillar."
        breadcrumb={[
          { label: "The 5 Pillars", href: "/foundations" },
          { label: "Social Interaction" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            How Social Interaction Benefits Cognition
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
            Social Protocols for Cognitive Enhancement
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
                Community Integration
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  Our Discord community offers structured social engagement:
                </p>
                <ul className="mt-3 space-y-2">
                  <li>• <strong className="text-foreground">Training diaries:</strong> Share your daily progress</li>
                  <li>• <strong className="text-foreground">Method channels:</strong> Deep discussion on N-Back, RRT, etc.</li>
                  <li>• <strong className="text-foreground">Anecdotes & results:</strong> Share what's working</li>
                  <li>• <strong className="text-foreground">Tool building:</strong> Collaborate on training tools</li>
                </ul>
                <p className="mt-3">
                  Regular participation compounds both social and cognitive benefits.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-8">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-accent" />
                Quality Over Quantity
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Meaningful interaction:</strong> Casual scrolling doesn't count. 
                  Engage actively—ask questions, explain concepts, debate ideas.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">Teach to learn:</strong> Explaining training methods to others 
                  forces you to organize and deepen your own understanding.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">Regular rhythm:</strong> Consistent daily or weekly engagement 
                  builds relationships and cognitive habits simultaneously.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
