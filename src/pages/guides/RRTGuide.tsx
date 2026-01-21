import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Brain, Target, Lightbulb, Clock, BarChart3, ArrowRight, BookOpen, Zap, Heart, TrendingUp, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function RRTGuide() {
  return (
    <Layout>
      <PageHeader
        title="Relational Reasoning Training Guide"
        description="Comprehensive guide to optimizing your RRT for maximum cognitive benefits"
        badge="Training Guide"
      />

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              Relational Reasoning Training (RRT), based on Relational Frame Theory, trains your ability to form and recognize relations between concepts. This guide outlines the optimal training practices based on community experiences and research.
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
                    RRT trains your speed to form and recognize relations between concepts. It's based on Relational Frame Theory and helps develop logical thinking by training your ability to understand relationships like opposition, comparison, hierarchy, and coordination. This directly impacts fluid intelligence and reasoning abilities.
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
                    <li>• Significant improvements in fluid intelligence (IQ gains)</li>
                    <li>• Enhanced logical reasoning and problem-solving</li>
                    <li>• Better understanding of complex relationships</li>
                    <li>• Improved academic performance across subjects</li>
                    <li>• Enhanced ability to extract meaning from text</li>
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
                <li>• Duration: 30 minutes daily</li>
                <li>• Split: Two 15-minute sessions (morning and evening)</li>
                <li>• Frequency: Every day for consistency</li>
                <li>• Intensity: Challenge yourself without overloading</li>
              </ul>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Progression Path</h3>
              <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                <li>Start with 2D space (connection reading)</li>
                <li>Progress to 4D space with minimal mode</li>
                <li>Incorporate voronoi patterns for novelty</li>
                <li>Advance to 8D space with 10s scramble</li>
                <li>Master with order reading and nonsense modes</li>
              </ol>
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
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Reading Strategies</h3>
              <p className="text-muted-foreground mb-3">
                There are two main reading strategies that can significantly impact your progress:
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-mono text-sm font-semibold text-foreground mb-1">Connection Reading</h4>
                  <p className="text-sm text-muted-foreground">
                    Focus on connecting elements as they appear. This is typically easier for beginners but may limit ceiling gains.
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-sm font-semibold text-foreground mb-1">Order Reading</h4>
                  <p className="text-sm text-muted-foreground">
                    Focus on the sequence and order of elements. This is more challenging but often leads to greater improvements in reasoning ability.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Mode Variations</h3>
              <p className="text-muted-foreground mb-3">
                Different modes target different aspects of relational reasoning:
              </p>
              <ul className="text-muted-foreground space-y-2 text-sm">
                <li><strong>Space Modes:</strong> Train spatial reasoning and coordinate systems</li>
                <li><strong>Opposite Relations:</strong> Develop understanding of contrary concepts</li>
                <li><strong>Linear Arrangements:</strong> Enhance sequential reasoning</li>
                <li><strong>Graph Matching:</strong> Improve pattern recognition and mapping</li>
                <li><strong>Voronoi Patterns:</strong> Add novelty to prevent habituation</li>
              </ul>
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
                Community members have reported remarkable improvements, including 12+ point IQ gains after 6 months of consistent training. One member went from 118 to 130 on the JCTI, with subjective improvements in academic performance, reading comprehension, and problem-solving abilities.
              </p>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="font-mono text-lg font-semibold text-foreground mb-3">Common Challenges</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Plateauing at certain levels - overcome with mode changes</li>
                <li>• Mental fatigue - manage with consistent daily practice</li>
                <li>• Difficulty with complex modes - start with simpler ones</li>
                <li>• Maintaining motivation - track progress and celebrate wins</li>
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
            Apply these evidence-based techniques to maximize your RRT effectiveness.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://soamsy.github.io/Syllogimous-v3/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              <Brain className="w-4 h-4" /> Access Syllogimous RRT
            </a>
            <a href="https://cogncels.netlify.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border">
              <Brain className="w-4 h-4" /> Access Cogncels RRT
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