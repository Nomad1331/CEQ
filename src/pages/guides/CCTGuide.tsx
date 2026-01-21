import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CCTGuide() {
  return (
    <Layout>
      <PageHeader
        title="Cognitive Control Training Guide"
        description="Comprehensive guide to optimizing your CCT for maximum cognitive benefits"
        badge="Training Guide"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              Cognitive Control Training (CCT) trains your ability to respond to stress through minor stress inoculation. This guide outlines the optimal training practices based on community experiences and research.
            </p>
          </div>
        </div>
      </section>

      {/* Core Concepts */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid gap-8">
            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold text-foreground mb-2">Core Mechanism</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    CCT trains your cognitive control systems by exposing you to minor stressors in a controlled environment. This builds resilience and emotional regulation by practicing stress response in a safe context. The training helps develop better emotional control and stress management skills.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold text-foreground mb-2">Primary Benefits</h3>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Improved emotional regulation and control</li>
                    <li>• Better stress management and resilience</li>
                    <li>• Enhanced social skills and interactions</li>
                    <li>• Increased calmness during challenging situations</li>
                    <li>• Better ability to maintain focus under pressure</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Protocols */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Star className="w-6 h-6 text-accent" />
            Optimal Training Protocols
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Session Structure</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Duration: 10-20 minutes per session</li>
                <li>• Frequency: Daily or every other day</li>
                <li>• Intensity: Moderate challenge without overwhelming</li>
                <li>• Consistency: Regular practice is key</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Training Approach</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Start with easier levels to build confidence</li>
                <li>• Gradually increase difficulty as you improve</li>
                <li>• Maintain focus and concentration during sessions</li>
                <li>• Practice mindfulness during challenging moments</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Techniques */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-accent" />
            Advanced Techniques
          </h2>
          
          <div className="grid gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Integration with Meditation</h3>
              <p className="text-muted-foreground mb-3">
                Some community members have found that combining CCT with meditation practices can enhance benefits. The stress inoculation from CCT may complement the stress reduction from meditation, creating a balanced approach to emotional regulation.
              </p>
              <div className="bg-secondary/30 border border-border rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Some community members suggest that meditation may be more effective than CCT alone for emotional regulation, though both approaches can be beneficial depending on individual needs.
                </p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Real-World Application</h3>
              <p className="text-muted-foreground">
                The skills developed through CCT can be applied to real-world situations. Practice maintaining composure during stressful events, staying calm during heated discussions, and managing emotional responses in challenging circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Insights */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Heart className="w-6 h-6 text-accent" />
            Community Insights
          </h2>
          
          <div className="grid gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Success Stories</h3>
              <p className="text-muted-foreground">
                Community members have reported significant improvements in emotional control, with some noting they "don't lose their cool" during exams or heated arguments. Others have mentioned better social interactions and increased confidence in challenging situations.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Common Considerations</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Benefits may be more pronounced for emotional regulation than cognitive performance</li>
                <li>• Some prefer meditation over CCT for stress management</li>
                <li>• Individual responses vary significantly</li>
                <li>• Consistency is important for maintaining benefits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Ready to Start Training?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Apply these evidence-based techniques to maximize your CCT effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://serene-crisp-7d9db0.netlify.app/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access CCT
            </a>
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border">
              <Brain className="w-4 h-4" /> Browse All Tools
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