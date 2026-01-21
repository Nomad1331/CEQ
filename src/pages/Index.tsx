import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Target, Lightbulb, Moon, Apple, Dumbbell, ArrowRight, Users, BookOpen, Sparkles, Zap, TrendingUp, Clock, BarChart3, Heart, MessageCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { MethodCard } from "@/components/ui/MethodCard";

const methods = [
  { title: "Working Memory", description: "Train your cognitive workspace with N-Back and CCT protocols for improved fluid intelligence.", href: "/methods/working-memory", icon: Brain, evidenceLevel: "strong" as const },
  { title: "Reasoning", description: "Develop relational reasoning through RRT and syllogistic training for better problem-solving.", href: "/methods/reasoning", icon: Lightbulb, evidenceLevel: "strong" as const },
  { title: "Attention", description: "Sharpen focus with Aposner, 3D-MOT, and UFOV training for enhanced visual and executive attention.", href: "/methods/attention", icon: Target, evidenceLevel: "moderate" as const },
];

const pillars = [
  { title: "Sleep", href: "/foundations/sleep", icon: Moon, description: "Memory consolidation happens during sleep" },
  { title: "Exercise", href: "/foundations/exercise", icon: Dumbbell, description: "BDNF and neuroplasticity through movement" },
  { title: "Nutrition", href: "/foundations/nutrition", icon: Apple, description: "Fuel your brain with essential nutrients" },
  { title: "Meditation", href: "/foundations/meditation", icon: Heart, description: "Stress reduction and focused attention training" },
  { title: "Social Interaction", href: "/foundations/social", icon: MessageCircle, description: "Cognitive stimulation through meaningful connection" },
];

const stats = [
  { label: "Active Members", value: "429+", icon: Users, color: "text-blue-500 dark:text-blue-400" },
  { label: "Training Methods", value: "7", icon: Brain, color: "text-purple-500 dark:text-purple-400" },
  { label: "Free Tools", value: "6", icon: Zap, color: "text-amber-500 dark:text-amber-400" },
  { label: "Evidence-Based", value: "100%", icon: TrendingUp, color: "text-emerald-500 dark:text-emerald-400" },
];

const communityHighlights = [
  { title: "Daily Training", description: "Members train 20-45 min daily across N-Back, RRT, and attention protocols", icon: Clock },
  { title: "Progress Tracking", description: "Personal training diaries with detailed metrics and insights", icon: BarChart3 },
  { title: "Real Transfer", description: "Focus on applying cognitive gains to studying, work, and problem-solving", icon: TrendingUp },
  { title: "Tool Building", description: "Community members build and improve free training tools", icon: Sparkles },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 neural-pattern" />
        
        {/* Glow effects */}
        <div className="absolute top-20 right-[10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-[20%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 lg:py-40">
          <div className="max-w-4xl">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-accent/10 border border-accent/25 mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
              </span>
              <span className="text-sm font-medium text-accent">429+ practitioners actively training</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] tracking-tight"
            >
              Train Your
              <br />
              <span className="text-gradient-accent">Cognition.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="accent-line my-8 origin-left"
            />

            <motion.p 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10"
            >
              A science-backed community of practitioners training their cognition through 
              evidence-based methods. No woo. No hype. Just deliberate practice and measurable gains.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link 
                to="/getting-started" 
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/tools" 
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-secondary/80 text-secondary-foreground font-semibold rounded-xl hover:bg-secondary transition-all duration-300 border border-border"
              >
                Explore Free Tools
              </Link>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label} 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="stat-card group"
              >
                <stat.icon className={`w-5 h-5 ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`} />
                <div className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Training Methods Section */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="mb-12 md:mb-16"
          >
            <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-px bg-accent" />
              Training Methods
            </span>
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Actually Do
            </h2>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Members train daily with specific protocols, track progress in personal diaries, 
              and discuss how to transfer cognitive gains to real life.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {methods.map((method, index) => (
              <motion.div 
                key={method.title} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <MethodCard {...method} />
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }} 
            viewport={{ once: true }} 
            className="mt-10 flex justify-center"
          >
            <Link 
              to="/getting-started" 
              className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              New here? Start with our 30-day guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Foundations Section */}
      <section className="border-b border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-card/80 via-background to-card/50" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
                <span className="w-8 h-px bg-accent" />
                Prerequisites
              </span>
              <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-3">
                The 5 Pillars
              </h2>
              <p className="text-muted-foreground max-w-xl text-lg">
                Before any brain training tool, make sure you are doing ALL of the 5 pillars. 
                These are non-negotiables with extensive scientific backing.
              </p>
            </div>
            <Link 
              to="/foundations" 
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-accent transition-colors shrink-0"
            >
              View details
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {pillars.map((item, index) => (
              <motion.div 
                key={item.title} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link 
                  to={item.href} 
                  className="group flex flex-col items-center text-center p-5 bg-card border border-border rounded-2xl hover:border-accent/40 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/50 rounded-xl flex items-center justify-center group-hover:from-accent/20 group-hover:to-accent/10 transition-colors duration-300 mb-3">
                    <item.icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors mb-1 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Highlights */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 text-accent font-mono text-sm font-semibold tracking-wider uppercase mb-4">
                <span className="w-8 h-px bg-accent" />
                Our Philosophy
              </span>
              <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-6">
                Lab Notebook Meets<br />Quiet Ambition
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  This isn't about IQ flexing or vague "brain hacks." It's a space for people 
                  actively doing the work—tracking, testing, iterating.
                </p>
                <p>
                  Members share personalized training logs, build tools for each other, and 
                  discuss what actually works for transferring cognitive gains to real life.
                </p>
              </div>

              <div className="mt-8 p-5 bg-accent/10 border border-accent/20 rounded-xl">
                <p className="font-mono text-foreground text-sm leading-relaxed">
                  "Serious but not stiff. Anti-woo. Pro-clarity."
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-6">
                <Link 
                  to="/community" 
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  <Users className="w-4 h-4" />
                  Join the community
                </Link>
                <Link 
                  to="/resources" 
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  Read resources
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }} 
              className="grid grid-cols-2 gap-4"
            >
              {communityHighlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="feature-card"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-mono font-semibold text-foreground text-sm mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-card via-background to-card" />
        <div className="absolute inset-0 neural-pattern opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px]" />
        
        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-foreground mb-5">
              Ready to Start Training?
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Explore our free tools, understand the methods, and join a community of 
              people who are actually doing the work.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                to="/tools" 
                className="group inline-flex items-center gap-2.5 px-7 py-4 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
              >
                Browse Free Tools
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/faq" 
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-secondary/80 text-secondary-foreground font-semibold rounded-xl hover:bg-secondary transition-all duration-300 border border-border"
              >
                Read FAQ
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
