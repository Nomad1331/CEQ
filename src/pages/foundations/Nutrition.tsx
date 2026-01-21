import { motion } from "framer-motion";
import { Apple, Fish, Droplets, Coffee, CheckCircle, AlertTriangle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const keyNutrients = [
  {
    icon: Fish,
    title: "Omega-3 Fatty Acids",
    description: "DHA is crucial for neuronal membrane health. Found in fatty fish, or supplement with fish oil / algae oil.",
    sources: "Salmon, sardines, mackerel, walnuts, flaxseeds",
  },
  {
    icon: Droplets,
    title: "Hydration",
    description: "Even mild dehydration (1-2%) impairs attention and working memory. Drink before you're thirsty.",
    sources: "Water, herbal tea, fruits with high water content",
  },
  {
    icon: Apple,
    title: "Antioxidants",
    description: "Protect neurons from oxidative stress. Blueberries have specific evidence for cognitive benefits.",
    sources: "Berries, dark leafy greens, dark chocolate, green tea",
  },
  {
    icon: Coffee,
    title: "Caffeine (Strategic)",
    description: "Enhances alertness and attention. Use strategically, not habitually. Avoid after 2 PM.",
    sources: "Coffee, tea, dark chocolate",
  },
];

const bloodSugar = [
  { title: "Avoid refined carbs", description: "White bread, sugary drinks cause spikes and crashes." },
  { title: "Pair carbs with protein/fat", description: "Slows absorption, maintains stable energy." },
  { title: "Eat regularly", description: "Don't skip meals—low blood sugar impairs focus." },
  { title: "Complex carbs", description: "Whole grains, legumes provide sustained energy." },
];

export default function Nutrition() {
  return (
    <Layout>
      <PageHeader
        title="Nutrition"
        description="Your brain uses 20% of your body's metabolic resources. What you eat directly affects cognitive performance, from blood sugar stability to neurotransmitter synthesis."
        breadcrumb={[
          { label: "The 5 Pillars", href: "/foundations" },
          { label: "Nutrition" },
        ]}
      />

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-8">
            Key Nutrients for Cognition
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {keyNutrients.map((nutrient, index) => (
              <motion.div
                key={nutrient.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-md p-6"
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center shrink-0">
                    <nutrient.icon className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-mono font-semibold text-foreground mb-1">
                      {nutrient.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {nutrient.description}
                    </p>
                    <p className="text-xs text-subtle">
                      <span className="font-medium">Sources:</span> {nutrient.sources}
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
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
                Blood Sugar Stability
              </h2>
              <div className="prose prose-sm text-muted-foreground mb-6">
                <p>
                  Blood sugar fluctuations directly impact cognitive performance. Spikes cause 
                  temporary hyperactivity followed by crashes. Stable blood sugar means stable 
                  focus and energy.
                </p>
              </div>
              <div className="space-y-4">
                {bloodSugar.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex gap-3"
                  >
                    <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                    <div>
                      <span className="font-medium text-foreground text-sm">{item.title}</span>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-card border border-border rounded-md p-6">
                <h3 className="font-mono font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  Eat More
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Fatty fish (2-3x per week)</li>
                  <li>• Leafy greens (daily)</li>
                  <li>• Berries (especially blueberries)</li>
                  <li>• Nuts and seeds</li>
                  <li>• Whole grains and legumes</li>
                  <li>• Eggs (choline for memory)</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-md p-6">
                <h3 className="font-mono font-semibold text-foreground mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  Limit
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Refined sugars and processed foods</li>
                  <li>• Trans fats and excessive saturated fat</li>
                  <li>• Alcohol (disrupts sleep, neurotoxic)</li>
                  <li>• Excessive caffeine (tolerance and sleep)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="bg-card border border-border rounded-md p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4">
              A Note on Nootropics
            </h2>
            <div className="prose prose-sm text-muted-foreground max-w-none">
              <p>
                Our community discusses nootropics, but we approach them with scientific skepticism. 
                Most "smart drugs" have limited evidence and potential side effects.
              </p>
              <p className="mt-3">
                Before considering any supplement, ensure your foundations are solid: sleep, 
                exercise, nutrition, stress management. These have far stronger evidence than 
                any nootropic.
              </p>
              <p className="mt-3">
                If you're interested in nootropics, join the community discussions—we share 
                evidence, experiences, and help separate hype from substance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
