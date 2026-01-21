import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Moon, Apple, Dumbbell, ArrowRight, AlertTriangle, Heart, MessageCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const pillars = [
  {
    title: "Sleep",
    description: "Sleep is when memory consolidation happens. Without adequate sleep, training gains don't stick. Aim for 7-9 hours and consistent sleep/wake times.",
    href: "/foundations/sleep",
    icon: Moon,
    color: "from-indigo-500/20 to-indigo-500/5",
    iconColor: "text-indigo-500 dark:text-indigo-400",
    keyPoints: [
      "Memory consolidation occurs during sleep",
      "Sleep deprivation impairs working memory and attention",
      "Consistency matters as much as duration",
    ],
  },
  {
    title: "Exercise",
    description: "Physical exercise is one of the most evidence-backed interventions for cognitive function. It promotes BDNF, neurogenesis, and improved blood flow to the brain.",
    href: "/foundations/exercise",
    icon: Dumbbell,
    color: "from-orange-500/20 to-orange-500/5",
    iconColor: "text-orange-500 dark:text-orange-400",
    keyPoints: [
      "BDNF promotes neuroplasticity",
      "Aerobic exercise has the strongest cognitive benefits",
      "Even walking improves focus and mood",
    ],
  },
  {
    title: "Nutrition",
    description: "The brain consumes 20% of your metabolic resources. Proper nutrition—especially omega-3s, antioxidants, and stable blood sugar—supports optimal cognitive function.",
    href: "/foundations/nutrition",
    icon: Apple,
    color: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-500 dark:text-emerald-400",
    keyPoints: [
      "Omega-3 fatty acids support neuronal health",
      "Blood sugar stability affects focus and energy",
      "Hydration impacts cognitive performance",
    ],
  },
  {
    title: "Meditation",
    description: "Meditation trains attention and reduces stress. Regular practice leads to measurable changes in brain structure and improved cognitive control.",
    href: "/foundations/meditation",
    icon: Heart,
    color: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-500 dark:text-rose-400",
    keyPoints: [
      "Reduces stress hormones that impair cognition",
      "Trains sustained attention and focus",
      "Promotes neuroplasticity in attention networks",
    ],
  },
  {
    title: "Social Interaction",
    description: "Meaningful social engagement is cognitively demanding and protective. Regular interaction exercises language, theory of mind, and executive function.",
    href: "/foundations/social",
    icon: MessageCircle,
    color: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-500 dark:text-blue-400",
    keyPoints: [
      "Engages multiple cognitive systems simultaneously",
      "Protects against cognitive decline",
      "Provides motivation and accountability",
    ],
  },
];

const hierarchy = [
  { step: 1, title: "Sleep", desc: "Non-negotiable. Fix this first." },
  { step: 2, title: "Exercise", desc: "30 minutes of cardio has immediate cognitive effects." },
  { step: 3, title: "Nutrition", desc: "Stable blood sugar, adequate protein, essential fats." },
  { step: 4, title: "Meditation", desc: "Even 10 minutes daily reduces cognitive stress." },
  { step: 5, title: "Social", desc: "Meaningful connection keeps the brain engaged." },
  { step: 6, title: "Training", desc: "Now your cognitive training will actually stick." },
];

export default function Foundations() {
  return (
    <Layout>
      <PageHeader
        title="The 5 Pillars"
        description="Cognitive Enhancement tools are currently regarded as pseudoscience. What isn't, however, are these 5 pillars with a plethora of studies showing massive cognitive benefits. Before any brain training—master these first."
      />

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="space-y-8">
            {pillars.map((pillar, index) => (
              <Link
                to={pillar.href}
                key={pillar.title}
                className="block bg-card border border-border rounded-2xl p-8 relative overflow-hidden group hover:border-accent/40 transition-all duration-300"
              >
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-2/3">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-14 h-14 bg-gradient-to-br ${pillar.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                          <pillar.icon className={`w-7 h-7 ${pillar.iconColor}`} />
                        </div>
                        <div>
                          <span className="text-xs font-mono text-accent uppercase tracking-wider">Pillar {index + 1}</span>
                          <h2 className="font-mono text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                            {pillar.title}
                          </h2>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {pillar.description}
                      </p>
                      <div className="group/link inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors">
                        Learn more about {pillar.title.toLowerCase()}
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                      </div>
                    </div>

                    <div className="md:w-1/3 bg-secondary/50 rounded-xl p-6">
                      <h3 className="font-mono text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                        Key Points
                      </h3>
                      <ul className="space-y-3">
                        {pillar.keyPoints.map((point, i) => (
                          <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </Link>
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
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-accent" />
                </div>
                <h2 className="font-mono text-xl font-semibold text-foreground">
                  The Hierarchy of Cognitive Enhancement
                </h2>
              </div>
              
              <p className="text-muted-foreground mb-8 max-w-2xl">
                Before spending hours on n-back or RRT, ensure your 5 pillars are solid. 
                Sure, you'll still see some benefits without them, but they won't be as enhanced as they could be.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {hierarchy.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="stat-card"
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center mb-3">
                      <span className="font-mono text-accent font-bold">{item.step}</span>
                    </div>
                    <h3 className="font-mono font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-accent/10 border border-accent/25 rounded-xl">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">Don't skip ahead:</strong> Many people try to optimize step 6 while neglecting steps 1-5. 
                  This limits your potential gains significantly.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
