import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Guides() {
  const trainingMethods = [
    {
      title: "N-Back Training",
      description: "Classic working memory training tool involving multiple streams of information and matching them when certain stimuli match.",
      icon: Brain,
      href: "/guides/n-back",
      color: "from-blue-500/20 to-purple-500/20"
    },
    {
      title: "Relational Reasoning Training (RRT)",
      description: "Trains your speed to form and recognize relations between concepts, based on Relational Frame Theory.",
      icon: Target,
      href: "/guides/rft",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Cognitive Control Training (CCT)",
      description: "Trains your ability to respond to stress through minor stress inoculation, improving emotional regulation.",
      icon: Lightbulb,
      href: "/guides/cct",
      color: "from-green-500/20 to-teal-500/20"
    },
    {
      title: "Aposner Training",
      description: "Trains your ability to encode meanings (semantics) in long-term memory, improving reading comprehension.",
      icon: Clock,
      href: "/guides/aposner",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "3D Multiple Object Tracking (3D-MOT)",
      description: "Visual attention and tracking training that enhances your ability to track multiple moving objects.",
      icon: BarChart3,
      href: "/guides/mot",
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      title: "Useful Field of View (UFOV)",
      description: "Peripheral attention training that expands your useful field of vision and improves responsiveness.",
      icon: TrendingUp,
      href: "/guides/ufov",
      color: "from-yellow-500/20 to-orange-500/20"
    }
  ];

  return (
    <Layout>
      <PageHeader
        title="Training Guides"
        description="Comprehensive guides to optimizing each cognitive training method for maximum benefits"
        badge="Resources"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              This section contains comprehensive guides for each cognitive training method used in our community. Each guide outlines optimal training practices based on community experiences and research to help you maximize your cognitive enhancement journey.
            </p>
          </div>
        </div>
      </section>

      {/* Training Methods Grid */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainingMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <Link
                  key={index}
                  to={method.href}
                  className="block bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-mono text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                        {method.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {method.description}
                      </p>
                      <div className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors">
                        View Guide
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Ready to Start Training?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Apply these evidence-based techniques to maximize your cognitive training effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tools" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access Training Tools
            </Link>
            <Link to="/training-log" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border">
              <BookOpen className="w-4 h-4" /> Track Your Progress
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}