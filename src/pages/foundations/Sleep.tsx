import { motion } from "framer-motion";
import { Moon, Clock, Thermometer, Coffee, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const practices = [
  {
    icon: Clock,
    title: "Consistent Schedule",
    description: "Go to bed and wake up at the same time every day—even weekends. Your circadian rhythm needs consistency.",
  },
  {
    icon: Thermometer,
    title: "Temperature",
    description: "Cool room (65-68°F / 18-20°C). Body temperature drops during sleep; a cool environment facilitates this.",
  },
  {
    icon: Moon,
    title: "Light Management",
    description: "Dim lights 2 hours before bed. Block blue light. Morning sunlight exposure helps set your circadian rhythm.",
  },
  {
    icon: Coffee,
    title: "Caffeine Cutoff",
    description: "No caffeine after 2 PM (or earlier if sensitive). Caffeine's half-life is 5-6 hours—it's still in your system at bedtime.",
  },
];

const stages = [
  { name: "N1 (Light sleep)", description: "Transition from wakefulness. Easy to wake.", percentage: "5%" },
  { name: "N2 (Light-moderate)", description: "Sleep spindles appear. Memory processing begins.", percentage: "50%" },
  { name: "N3 (Deep/slow-wave)", description: "Most restorative. Critical for memory consolidation.", percentage: "20%" },
  { name: "REM", description: "Dreams. Emotional processing and procedural memory.", percentage: "25%" },
];

export default function Sleep() {
  return (
    <Layout>
      <PageHeader
        title="Sleep"
        description="Memory consolidation happens during sleep. Without adequate, quality sleep, cognitive training gains don't transfer to long-term storage. This isn't optional—it's foundational."
        breadcrumb={[
          { label: "The 5 Pillars", href: "/foundations" },
          { label: "Sleep" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
                Why Sleep Matters for Cognition
              </h2>
              <div className="prose prose-sm text-muted-foreground">
                <p>
                  Sleep is when your brain processes and consolidates what you learned during the day. 
                  During slow-wave sleep, memories are transferred from the hippocampus to the cortex 
                  for long-term storage.
                </p>
                <p className="mt-3">
                  Sleep deprivation impairs working memory, attention, and decision-making. A single 
                  night of poor sleep can reduce cognitive performance by 20-30%.
                </p>
                <p className="mt-3">
                  Chronic sleep debt doesn't just reduce current performance—it prevents training 
                  gains from sticking. You can't out-train poor sleep.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-md p-6">
              <h3 className="font-mono font-semibold text-foreground mb-4">Sleep Stages</h3>
              <div className="space-y-4">
                {stages.map((stage) => (
                  <div key={stage.name} className="flex items-start gap-3">
                    <span className="text-xs font-mono text-accent bg-accent/10 px-2 py-0.5 rounded">
                      {stage.percentage}
                    </span>
                    <div>
                      <span className="text-sm font-medium text-foreground">{stage.name}</span>
                      <p className="text-xs text-muted-foreground mt-0.5">{stage.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-card/30">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            Evidence-Based Practices
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {practices.map((practice, index) => (
              <motion.div
                key={practice.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center shrink-0">
                    <practice.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
                      {practice.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {practice.description}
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
          <div className="bg-card border border-border rounded-md p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Sleep Checklist
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  7-9 hours of sleep opportunity
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  Consistent bed/wake times (±30 min)
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  Dark, cool, quiet room
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  No screens 1 hour before bed
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  No caffeine after 2 PM
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  Morning sunlight exposure
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  No large meals close to bedtime
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-success rounded-full" />
                  Wind-down routine (reading, stretching)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
