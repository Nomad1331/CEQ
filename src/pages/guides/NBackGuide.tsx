import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NBackGuide() {
  return (
    <Layout>
      <PageHeader
        title="N-Back Training Guide"
        description="Comprehensive guide to optimizing your N-Back training for maximum cognitive benefits"
        badge="Training Guide"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              N-Back is a classic working memory training tool that involves handling multiple streams of information and matching them when certain stimuli match. This guide outlines the optimal training practices based on community experiences and research.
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
                    N-Back training involves tracking multiple streams of information (position, audio, color, shape) simultaneously and identifying when a stimulus matches the one that appeared "n" positions ago. This directly challenges working memory and executive function updating.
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
                    <li>• Improves working memory capacity</li>
                    <li>• Enhances executive function updating</li>
                    <li>• Strengthens attention and focus</li>
                    <li>• Develops multi-modal processing skills</li>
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Progression Path</h3>
              <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Start with single n-back (position only)</li>
                <li>Progress to dual n-back (position + audio)</li>
                <li>Advance to triple n-back (position + audio + color)</li>
                <li>Attempt quad n-back (position + audio + color + shape)</li>
              </ol>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Session Structure</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Duration: 20-30 minutes daily</li>
                <li>• Frequency: Every day for consistency</li>
                <li>• Intensity: Challenge yourself without overloading</li>
                <li>• Rest: Take breaks if feeling mentally fatigued</li>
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Variable N-Back</h3>
              <p className="text-muted-foreground mb-3">
                Instead of fixed n-level, use variable n-back where k is a random integer from 1 to n. This technique has shown breakthrough results for many users experiencing plateaus.
              </p>
              <div className="bg-secondary/30 border border-border rounded-xl p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>How it works:</strong> You're prompted to recall k-back, where k is a random integer from 1 to n (inclusive). This prevents habituation and forces more flexible processing.
                </p>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Novel Stimuli Training</h3>
              <p className="text-muted-foreground">
                Incorporate novel stimuli like voronoi patterns for superior transfer to episodic and fluid intelligence. This approach has shown better results than traditional static stimuli.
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
                Community members have reported significant improvements in working memory tasks, including 34-point gains in digit span and 21-point gains in Corsi block tests. The key factors were consistency and progressive overload.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Common Challenges</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Plateauing at certain levels - overcome with variable n-back</li>
                <li>• Mental fatigue - manage with shorter sessions and breaks</li>
                <li>• Lack of motivation - track progress and celebrate small wins</li>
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
            Apply these evidence-based techniques to maximize your N-Back training effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://quad-box.netlify.app/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access Quad-Box N-Back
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