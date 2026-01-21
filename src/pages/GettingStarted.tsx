import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, CheckCircle, ArrowRight, Clock, Target, Brain, Moon, Dumbbell, BookOpen, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const phases = [
  {
    week: "Week 1",
    title: "Foundation Setup",
    focus: "Build the habit, not the skill",
    tasks: [
      "Audit your sleep: aim for 7-9 hours with consistent bed/wake times",
      "Start with 15 minutes of N-Back at level 2 daily—focus on consistency, not performance",
      "Add a 10-15 minute morning walk before training",
      "Join the Discord and introduce yourself in the community channel",
      "Create a simple training log (spreadsheet or notes app)"
    ],
    tips: "Don't chase high N-Back levels yet. The goal this week is to make training automatic.",
    icon: Target
  },
  {
    week: "Week 2",
    title: "Establish Baseline",
    focus: "Find your current level",
    tasks: [
      "Extend sessions to 20 minutes if comfortable",
      "Track your average accuracy on N-Back—aim for 70-80%",
      "If consistently above 85%, move up one level",
      "Review your sleep quality and adjust environment if needed",
      "Log any subjective observations (focus, energy, mood)"
    ],
    tips: "Pay attention to what times of day you perform best. Most people find mornings work well after some light movement.",
    icon: Brain
  },
  {
    week: "Week 3",
    title: "Add Variety",
    focus: "Introduce complementary training",
    tasks: [
      "Choose ONE additional method: RRT (Syllogimous) OR attention training (Aposner)",
      "Keep new training to 10-15 minutes, separate from N-Back sessions",
      "Total daily training: ~30-35 minutes across methods",
      "If doing RRT, focus on understanding the logic, not speed",
      "Continue morning walks—consider extending to 20 minutes"
    ],
    tips: "Don't do N-Back and RRT back-to-back. Give your brain a break between different training types.",
    icon: Calendar
  },
  {
    week: "Week 4",
    title: "Transfer Focus",
    focus: "Apply gains to real life",
    tasks: [
      "Identify 2-3 real-world activities where you want to apply cognitive gains",
      "Practice deliberate focus during these activities (studying, reading, problem-solving)",
      "Review your training log: what patterns do you notice?",
      "Engage in community discussions about transfer",
      "Plan your training schedule for the next month"
    ],
    tips: "Transfer doesn't happen automatically. You need to intentionally practice applying improved focus and reasoning to real tasks.",
    icon: CheckCircle
  }
];

const dailyRoutine = [
  { time: "Morning", activity: "10-15 min walk or light movement", purpose: "Prime the brain, get blood flowing" },
  { time: "After walk", activity: "20 min primary training (N-Back)", purpose: "Peak alertness for demanding task" },
  { time: "Later/Evening", activity: "10-15 min secondary training (RRT/Attention)", purpose: "Variety, different cognitive domain" },
  { time: "Before bed", activity: "Brief log entry", purpose: "Track progress, build habit" }
];

const commonMistakes = [
  { mistake: "Training too long", fix: "Quality over quantity. 20-30 min total is enough. Mental fatigue hurts performance." },
  { mistake: "Chasing high N-Back levels", fix: "Level doesn't matter—70-80% accuracy at your current level is the sweet spot." },
  { mistake: "Skipping the 5 pillars", fix: "Poor sleep or no exercise? Fix that first. You can't out-train bad fundamentals." },
  { mistake: "No transfer practice", fix: "Training alone isn't enough. Deliberately apply improved focus to real tasks." },
  { mistake: "Inconsistent schedule", fix: "Same time every day. Consistency matters more than session length." }
];

export default function GettingStarted() {
  return (
    <Layout>
      <PageHeader
        title="Getting Started"
        description="Your first 30 days of cognitive training. A practical guide based on what actually works for our community members."
      />

      {/* Quick Start */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-accent/10 border border-accent/20 rounded-2xl p-8"
          >
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
              <Clock className="w-6 h-6 text-accent" />
              Quick Start (5 Minutes)
            </h2>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent font-mono text-sm shrink-0">1</span>
                <span>Open <a href="https://quad-box.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-link">Quad-Box N-Back</a> in your browser</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent font-mono text-sm shrink-0">2</span>
                <span>Set level to 2, do 20 trials to get a feel for it</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent font-mono text-sm shrink-0">3</span>
                <span>Commit to 15-20 minutes daily for the next 30 days</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent font-mono text-sm shrink-0">4</span>
                <span>Join our <a href="https://discord.gg/cognitiveenhancement" target="_blank" rel="noopener noreferrer" className="text-link">Discord</a> for support and accountability</span>
              </li>
            </ol>
          </motion.div>
        </div>
      </section>

      {/* 30-Day Plan */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="font-mono text-2xl font-semibold text-foreground mb-3">The 30-Day Plan</h2>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            A week-by-week guide to building sustainable cognitive training habits. 
            Don't rush—consistency is more important than intensity.
          </p>

          <div className="space-y-8">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.week}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-accent/40 transition-colors duration-300 cursor-pointer"
              >
                <div className="p-6 border-b border-border bg-secondary/30">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <phase.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <span className="text-accent font-mono text-sm font-medium">{phase.week}</span>
                      <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-accent transition-colors">{phase.title}</h3>
                      <p className="text-sm text-muted-foreground">{phase.focus}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {phase.tasks.map((task, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="p-4 bg-secondary/50 rounded-lg">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">Tip:</span> {phase.tips}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Daily Routine */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="font-mono text-2xl font-semibold text-foreground mb-3">Sample Daily Routine</h2>
          <p className="text-muted-foreground mb-8">
            A template based on what works for many community members. Adjust to fit your schedule.
          </p>

          <div className="grid gap-4">
            {dailyRoutine.map((item, index) => (
              <motion.div
                key={item.time}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg"
              >
                <div className="w-24 shrink-0">
                  <span className="font-mono text-sm font-medium text-accent">{item.time}</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{item.activity}</p>
                  <p className="text-xs text-muted-foreground">{item.purpose}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="font-mono text-2xl font-semibold text-foreground mb-3">Common Mistakes to Avoid</h2>
          <p className="text-muted-foreground mb-8">
            Learn from others' experience. These are the pitfalls most newcomers encounter.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            {commonMistakes.map((item, index) => (
              <motion.div
                key={item.mistake}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="p-5 bg-card border border-border rounded-xl hover:border-accent/40 transition-colors duration-300 cursor-pointer"
              >
                <p className="font-medium text-foreground mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 bg-destructive rounded-full" />
                  {item.mistake}
                </p>
                <p className="text-sm text-muted-foreground pl-4">{item.fix}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Essential Links */}
      <section>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <h2 className="font-mono text-2xl font-semibold text-foreground mb-8">Essential Links</h2>

          <div className="grid sm:grid-cols-2 gap-4 mb-12">
            <Link
              to="/tools"
              className="group flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Brain className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">Free Training Tools</h3>
                <p className="text-sm text-muted-foreground">All the apps used by our community</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/foundations"
              className="group flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Moon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">Foundations</h3>
                <p className="text-sm text-muted-foreground">Sleep, nutrition, exercise basics</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/faq"
              className="group flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">FAQ</h3>
                <p className="text-sm text-muted-foreground">Common questions answered</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/community"
              className="group flex items-center gap-4 p-5 bg-card border border-border rounded-xl hover:border-accent/30 transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">Join Community</h3>
                <p className="text-sm text-muted-foreground">Connect with other practitioners</p>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground ml-auto group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-accent/10 via-card to-primary/5 border border-accent/20 rounded-2xl">
            <h3 className="font-mono text-lg font-semibold text-foreground mb-2">Ready to begin?</h3>
            <p className="text-muted-foreground mb-6">Start with N-Back today. 15 minutes is all it takes.</p>
            <a
              href="https://quad-box.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              Open N-Back Trainer
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
