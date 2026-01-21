import { motion } from "framer-motion";
import { Wrench, Layers, Zap } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ToolCard } from "@/components/ui/ToolCard";

const tools = [
  {
    name: "Quad-Box N-Back",
    description: "Multi-stimulus n-back training with position, color, audio, and shape modalities. The gold standard for working memory training.",
    url: "https://quad-box.netlify.app/",
    category: "Working Memory",
    tags: ["n-back", "fluid-intelligence", "wm"],
  },
  {
    name: "CCT (Cognitive Control Training)",
    description: "Comprehensive cognitive control training targeting executive functions and working memory capacity.",
    url: "https://serene-crisp-7d9db0.netlify.app/",
    category: "Working Memory",
    tags: ["executive-function", "cognitive-control"],
  },
  {
    name: "Syllogimous v3",
    description: "Advanced syllogistic reasoning trainer. Practice deductive logic with increasingly complex arguments and relational structures.",
    url: "https://soamsy.github.io/Syllogimous-v3/",
    category: "Reasoning",
    tags: ["rrt", "logic", "syllogisms"],
  },
  {
    name: "Cogncels RRT",
    description: "Relational reasoning training focused on abstract relations. Great for building the relational reasoning foundation.",
    url: "https://cogncels.netlify.app/",
    category: "Reasoning",
    tags: ["rrt", "relational-frame"],
  },
  {
    name: "Aposner",
    description: "Attention Network Test training based on the Posner cueing paradigm. Trains alerting, orienting, and executive attention.",
    url: "https://aposner.netlify.app/",
    category: "Attention",
    tags: ["ant", "focus", "executive-attention"],
  },
  {
    name: "3D-MOT",
    description: "Multiple Object Tracking in 3D space. Trains visual attention, processing speed, and the ability to track multiple moving targets.",
    url: "https://just-3d-mot.netlify.app/",
    category: "Attention",
    tags: ["mot", "visual-tracking", "processing-speed"],
  },
  {
    name: "UFOV",
    description: "Useful Field of View training. Expands peripheral attention and improves visual processing speed. Well-researched for aging.",
    url: "https://sourceforge.net/projects/ufov/",
    category: "Attention",
    tags: ["peripheral-attention", "processing-speed"],
  },
];

const stackLevels = [
  {
    level: "Beginner",
    icon: Layers,
    items: [
      "N-Back (start with 2-back)",
      "One RRT tool (Cogncels or Syllogimous)",
      "20 min/day total",
    ],
  },
  {
    level: "Intermediate",
    icon: Wrench,
    items: [
      "N-Back (progress to 3-4 back)",
      "Both RRT tools in rotation",
      "Add Aposner or 3D-MOT",
      "30-40 min/day total",
    ],
  },
  {
    level: "Advanced",
    icon: Zap,
    items: [
      "Quad N-Back (all modalities)",
      "Complex RRT problems",
      "Full attention training rotation",
      "45-60 min/day total",
    ],
  },
];

export default function Tools() {
  return (
    <Layout>
      <PageHeader
        title="Free Training Tools"
        description="All the tools used by our community are free and open source. Built by members, maintained by the community, focused on what actually works."
      />

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-8 mb-12 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
            <h2 className="font-mono font-semibold text-lg text-foreground mb-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center">
                <Wrench className="w-4 h-4 text-accent" />
              </div>
              About These Tools
            </h2>
            <div className="prose prose-sm text-muted-foreground max-w-none space-y-3">
              <p>
                These tools are developed and maintained by community members. They're free to use, 
                with no accounts required. We previously used other commercial alternatives but have 
                since moved to these which better serve our training needs.
              </p>
              <p>
                Each tool is designed for a specific cognitive domain. Most members use 2-3 tools 
                in rotation, training 20-30 minutes daily.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ToolCard {...tool} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-card border border-border rounded-2xl p-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 neural-pattern opacity-30" />
            <div className="relative">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-accent" />
                </div>
                Suggested Training Stack
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {stackLevels.map((stack, index) => (
                  <motion.div
                    key={stack.level}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="feature-card"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                        <stack.icon className="w-5 h-5 text-accent" />
                      </div>
                      <h3 className="font-mono font-semibold text-foreground">{stack.level}</h3>
                    </div>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {stack.items.map((item, i) => (
                        <li key={i} className="flex gap-2 items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
