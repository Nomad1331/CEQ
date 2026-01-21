import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function MOTGuide() {
  return (
    <Layout>
      <PageHeader
        title="3D Multiple Object Tracking Guide"
        description="Comprehensive guide to optimizing your 3D-MOT training for maximum cognitive benefits"
        badge="Training Guide"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              3D Multiple Object Tracking (3D-MOT) is a visual attention and tracking training task that enhances your ability to track multiple moving objects simultaneously. This guide outlines the optimal training practices based on community experiences and research.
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
                    3D-MOT training involves tracking multiple moving objects in a 3D space while ignoring distractors. This task challenges your visual attention networks, particularly sustained attention and the ability to maintain focus on multiple targets simultaneously. It strengthens the neural pathways involved in tracking moving objects and filtering irrelevant information.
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
                    <li>• Enhanced visual attention and tracking abilities</li>
                    <li>• Improved sustained attention and focus</li>
                    <li>• Better processing of dynamic visual information</li>
                    <li>• Strengthened ability to filter distractors</li>
                    <li>• Enhanced visual processing speed</li>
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
                <li>• Duration: 15-25 minutes per session</li>
                <li>• Frequency: Daily or every other day</li>
                <li>• Intensity: Challenge yourself while maintaining accuracy</li>
                <li>• Full concentration: Requires 100% focus for effectiveness</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Progression Path</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Start with 3 balls to track</li>
                <li>• Gradually increase to 4-5 balls as you improve</li>
                <li>• Increase speed as tracking accuracy improves</li>
                <li>• Add more complex distractors when ready</li>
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Concentration Requirements</h3>
              <p className="text-muted-foreground mb-3">
                3D-MOT requires complete 100% concentration to be effective. Unlike some other training methods, partial attention during 3D-MOT sessions will significantly reduce the benefits. This makes it important to train in a distraction-free environment.
              </p>
              <div className="bg-secondary/30 border border-border rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Tip:</strong> Find a quiet space and eliminate all distractions before starting your 3D-MOT session. Turn off notifications and ensure you won't be interrupted.
                </p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Training Combinations</h3>
              <p className="text-muted-foreground">
                3D-MOT can be effectively combined with other training methods, but it's important to consider the cognitive demands. Some community members alternate between 3D-MOT and other exercises like RRT or n-back to prevent cognitive overload while still maintaining a comprehensive training regimen.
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Training Regimens</h3>
              <p className="text-muted-foreground">
                Community members often incorporate 3D-MOT as part of a rotating training schedule, alternating with other exercises like RRT, n-back, and CCT. Some report that doing 3D-MOT before other exercises can help prime their attention networks for subsequent training.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Effectiveness Considerations</h3>
              <p className="text-muted-foreground">
                While 3D-MOT is effective for visual attention, some community members note that it requires more focused attention than other exercises. The benefits are well-documented for attention networks, but the transfer to other cognitive domains may be more limited compared to exercises like RRT or n-back.
              </p>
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
            Apply these evidence-based techniques to maximize your 3D-MOT training effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://just-3d-mot.netlify.app/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access 3D-MOT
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