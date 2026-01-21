import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, ArrowRight, Clock, TrendingUp, Eye } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ToolCard } from "@/components/ui/ToolCard";

const tools = [
  {
    name: "Aposner",
    description: "Attention Network Test training based on the Posner cueing paradigm. Trains alerting, orienting, and executive attention networks.",
    url: "https://aposner.netlify.app/",
    category: "Attention",
    tags: ["focus", "executive-attention"],
  },
  {
    name: "3D-MOT",
    description: "Multiple Object Tracking in 3D space. Trains visual attention, processing speed, and the ability to track multiple moving targets.",
    url: "https://just-3d-mot.netlify.app/",
    category: "MOT",
    tags: ["visual-attention", "processing-speed"],
  },
  {
    name: "UFOV",
    description: "Useful Field of View training. Expands peripheral attention and improves visual processing speed.",
    url: "https://sourceforge.net/projects/ufov/",
    category: "UFOV",
    tags: ["peripheral-attention", "processing-speed"],
  },
];

const protocols = [
  {
    icon: Clock,
    title: "Session Structure",
    description: "10-15 minutes per tool. Can rotate between tools or focus on one per session.",
  },
  {
    icon: Eye,
    title: "Visual Basics",
    description: "Ensure good lighting, proper screen distance, and minimize distractions. Visual training needs optimal conditions.",
  },
  {
    icon: TrendingUp,
    title: "Speed vs Accuracy",
    description: "Most attention training requires both. Don't sacrifice accuracy for speed, but don't be overly cautious either.",
  },
];

export default function Attention() {
  return (
    <Layout>
      <PageHeader
        title="Attention Training"
        description="Attention is the gateway to all cognitive processing. Training attention networks improves focus, visual processing, and the ability to manage cognitive resources effectively."
        breadcrumb={[
          { label: "Methods", href: "/methods" },
          { label: "Attention" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Target className="w-5 h-5" />
                Types of Attention Training
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  <strong className="text-foreground">Aposner (Attention Network Training)</strong> targets three distinct attention 
                  networks: alerting (achieving and maintaining a state of readiness), orienting 
                  (directing attention to relevant stimuli), and executive attention (resolving 
                  conflict between competing information).
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">3D-MOT (Multiple Object Tracking)</strong> trains the ability to track multiple 
                  moving objects simultaneously. Used by athletes, pilots, and video game players. 
                  Research shows transfer to real-world visual tracking and processing speed.
                </p>
                <p className="mt-3">
                  <strong className="text-foreground">UFOV (Useful Field of View)</strong> expands peripheral attention—the ability 
                  to process visual information across your field of view. Research shows 
                  benefits for driving safety and processing speed in older adults.
                </p>
                <p className="mt-3">
                  Attention training complements working memory and reasoning training. Better 
                  attention means more effective encoding and processing during other training.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-6">
              <h3 className="font-mono font-semibold text-foreground mb-4">Evidence Level</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-success rounded-full" />
                    <span className="text-sm font-medium text-foreground">Strong for UFOV</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Well-studied, especially for processing speed in aging.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-warning rounded-full" />
                    <span className="text-sm font-medium text-foreground">Moderate for MOT</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Good evidence for visual tracking; transfer to other domains less clear.
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 bg-warning rounded-full" />
                    <span className="text-sm font-medium text-foreground">Moderate for ANT</span>
                  </div>
                  <p className="text-xs text-muted-foreground ml-4">
                    Theoretical basis is solid; training effects need more research.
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
