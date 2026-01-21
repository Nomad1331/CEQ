import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function AposnerGuide() {
  return (
    <Layout>
      <PageHeader
        title="Aposner Training Guide"
        description="Comprehensive guide to optimizing your Aposner training for maximum cognitive benefits"
        badge="Training Guide"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              Aposner training is a task designed to train your ability to encode meanings (semantics) in long-term memory. This guide outlines the optimal training practices based on community experiences and research.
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
                    Aposner training focuses on semantic encoding - the process of converting information into meaningful representations that can be stored in long-term memory. The task typically involves attention networks and helps strengthen the connection between stimuli and their semantic meanings, improving your ability to retain and recall information.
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
                    <li>• Improved long-term memory encoding</li>
                    <li>• Enhanced reading comprehension abilities</li>
                    <li>• Better semantic processing and understanding</li>
                    <li>• Strengthened attention networks</li>
                    <li>• Improved ability to retain new information</li>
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
                <li>• Duration: 15-30 minutes per session</li>
                <li>• Frequency: Daily or every other day</li>
                <li>• Intensity: Moderate challenge to maintain focus</li>
                <li>• Consistency: Regular practice is essential</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Training Approach</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Use standard adaptive mode for consistent training</li>
                <li>• Focus on accuracy over speed initially</li>
                <li>• Gradually increase difficulty as you improve</li>
                <li>• Maintain concentration throughout the session</li>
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Standard Adaptive Mode</h3>
              <p className="text-muted-foreground mb-3">
                The standard adaptive mode adjusts difficulty based on your performance, providing an optimal challenge level that promotes continuous improvement. This mode is recommended for consistent training in the same manner as in studies.
              </p>
              <div className="bg-secondary/30 border border-border rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Tip:</strong> Follow the standard adaptive protocol to replicate study conditions and maximize the benefits of semantic encoding training.
                </p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Integration with Learning</h3>
              <p className="text-muted-foreground">
                Aposner training can be particularly effective when combined with learning activities. Practice the task before engaging in activities that require semantic encoding, such as reading, studying, or learning new vocabulary. This primes your semantic processing networks for better encoding of new information.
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Scientific Support</h3>
              <p className="text-muted-foreground">
                Aposner training is well supported scientifically and anecdotally for semantic encoding. The task is designed to strengthen the neural pathways involved in connecting stimuli to their meanings, which translates to improved long-term memory and reading comprehension.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Training Synergy</h3>
              <p className="text-muted-foreground">
                Aposner training can be effectively combined with other cognitive training methods. It's often used as part of a broader training regimen that includes working memory tasks like n-back and reasoning tasks like RRT. The semantic encoding benefits complement other cognitive improvements.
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
            Apply these evidence-based techniques to maximize your Aposner training effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://aposner.netlify.app/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access Aposner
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