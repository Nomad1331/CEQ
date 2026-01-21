import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lightbulb, ArrowRight, Clock, Target, TrendingUp } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ToolCard } from "@/components/ui/ToolCard";

const tools = [
  {
    name: "Syllogimous v3",
    description: "Advanced syllogistic reasoning trainer. Practice deductive logic with increasingly complex arguments and relational structures.",
    url: "https://soamsy.github.io/Syllogimous-v3/",
    category: "RRT",
    tags: ["reasoning", "logic", "transfer"],
  },
  {
    name: "Cogncels RRT",
    description: "Relational reasoning training focused on abstract relations. Great for building the relational reasoning foundation.",
    url: "https://cogncels.netlify.app/",
    category: "RRT",
    tags: ["reasoning", "relations"],
  },
];

const protocols = [
  {
    icon: Clock,
    title: "Session Length",
    description: "15-25 minutes per day. RRT can be mentally taxing—quality over quantity.",
  },
  {
    icon: Target,
    title: "Focus on Process",
    description: "Don't rush to answers. The value is in explicitly reasoning through each problem.",
  },
  {
    icon: TrendingUp,
    title: "Varied Difficulty",
    description: "Mix easier problems (for fluency) with challenging ones (for growth). Both matter.",
  },
];

export default function Reasoning() {
  return (
    <Layout>
      <PageHeader
        title="Reasoning Training"
        description="Relational reasoning—the ability to identify patterns and relationships between concepts—is central to intelligence. RRT trains this directly through structured syllogistic practice."
        breadcrumb={[
          { label: "Methods", href: "/methods" },
          { label: "Reasoning" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                What is Relational Reasoning Training?
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  Relational Reasoning Training (RRT) focuses on the ability to understand and 
                  manipulate relationships between concepts—a core component of fluid intelligence.
                </p>
                <p className="mt-3">
                  The training typically uses syllogisms (logical arguments with premises and 
                  conclusions) that require you to track multiple relations simultaneously. For 
                  example: "A is larger than B. B is larger than C. Therefore, A is larger than C."
                </p>
                <p className="mt-3">
                  Research on Relational Frame Theory (RFT) suggests that explicitly practicing 
                  relational responding can improve general reasoning ability. The key is making 
                  the relational reasoning process explicit and effortful.
                </p>
                <p className="mt-3">
                  Our community finds RRT particularly valuable for improving logical reasoning, 
                  reducing cognitive biases, and becoming more precise in thinking. Many members 
                  report that verbal reasoning and argument analysis improve noticeably.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-6">
              <h3 className="font-mono font-semibold text-foreground mb-4">Evidence Level</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Strong theoretical basis</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    RFT provides solid theoretical foundation for transfer.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Promising studies</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Studies show IQ gains, though more replication needed.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Strong community feedback</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Members report clear improvements in logical thinking.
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
