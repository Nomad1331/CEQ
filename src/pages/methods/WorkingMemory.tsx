import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, ArrowRight, ExternalLink, Clock, Target, TrendingUp } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ToolCard } from "@/components/ui/ToolCard";

const tools = [
  {
    name: "Quad-Box N-Back",
    description: "Multi-stimulus n-back training. The gold standard for working memory training with position, color, audio, and shape modalities.",
    url: "https://quad-box.netlify.app/",
    category: "N-Back",
    tags: ["working-memory", "fluid-intelligence"],
  },
  {
    name: "CCT (Cognitive Control Training)",
    description: "Comprehensive cognitive control training targeting executive functions and working memory capacity.",
    url: "https://serene-crisp-7d9db0.netlify.app/",
    category: "CCT",
    tags: ["executive-function", "working-memory"],
  },
];

const protocols = [
  {
    icon: Clock,
    title: "Daily Sessions",
    description: "20-30 minutes per day, 5-6 days per week. Consistency matters more than session length.",
  },
  {
    icon: Target,
    title: "Adaptive Difficulty",
    description: "N-back level should keep you at 70-80% accuracy. Too easy means no adaptation; too hard means frustration.",
  },
  {
    icon: TrendingUp,
    title: "Progressive Overload",
    description: "Start with 2-back. Move to 3-back when you can reliably hit 85%+. Quad n-back adds stimuli for advanced trainers.",
  },
];

export default function WorkingMemory() {
  return (
    <Layout>
      <PageHeader
        title="Working Memory Training"
        description="Working memory is your brain's 'mental workspace'—the capacity to hold and manipulate information. Training it has the strongest evidence for transfer to fluid intelligence."
        breadcrumb={[
          { label: "Methods", href: "/methods" },
          { label: "Working Memory" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                What is Working Memory?
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  Working memory is the cognitive system responsible for temporarily holding and 
                  manipulating information. It's central to reasoning, learning, and comprehension.
                </p>
                <p className="mt-3">
                  Unlike short-term memory (passive storage), working memory actively processes 
                  information—like doing mental math or following complex instructions. It's 
                  limited in capacity, but trainable.
                </p>
                <p className="mt-3">
                  Research suggests working memory training can improve fluid intelligence—the 
                  ability to reason and solve novel problems. The Jaeggi et al. (2008) study 
                  brought n-back training into the spotlight, though results have been debated.
                </p>
                <p className="mt-3">
                  Our community's experience: consistent n-back training improves focus, 
                  makes complex reading easier, and helps with sustained attention. Whether 
                  this is "transfer" or just better attention habits—both are valuable.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-6">
              <h3 className="font-mono font-semibold text-foreground mb-4">Evidence Level</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Strong for WM gains</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    N-back reliably improves working memory performance.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-warning rounded-full" />
                    <span className="text-sm font-medium text-foreground">Mixed for Gf transfer</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Transfer to fluid intelligence is debated; some studies show effects, others don't.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Strong anecdotal</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Community members report improved focus and reading comprehension.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            Training Protocol
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {protocols.map((protocol, index) => (
              <motion.div
                key={protocol.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center shrink-0">
                    <protocol.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
                      {protocol.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {protocol.description}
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
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            Free Training Tools
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.name} {...tool} />
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              View all training tools
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
