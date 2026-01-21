import { motion } from "framer-motion";
import { HelpCircle, MessageSquare } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    category: "Getting Started",
    questions: [
      {
        q: "How do I start cognitive training?",
        a: "Start with one method and build consistency. Most members recommend beginning with N-Back at level 2 for about 20 minutes daily. Focus on building the habit first before adding complexity. Morning training after some light movement (like a walk) tends to work best for most people."
      },
      {
        q: "Is it okay to do multiple exercises in the same session?",
        a: "Members generally discourage doing multiple exercises (like RRT and N-Back) in the same time frame. It's better to focus on one method per session and spread different training types across the day if needed. This allows for better focus and prevents mental fatigue from affecting your performance."
      },
      {
        q: "What's the best time of day to train?",
        a: "Morning tends to work well after you've had time to fully wake up. Get a walk or some fresh air before training—don't do brain training immediately after waking up. Your brain needs time to get blood flowing. The key is finding a consistent time that works for your schedule."
      },
      {
        q: "How long before I see results?",
        a: "Most members report noticing improvements in focus and task performance within 2-4 weeks of consistent daily training. Transfer effects (applying gains to real-world tasks like studying or problem-solving) typically take longer and require deliberate practice in those domains."
      }
    ]
  },
  {
    category: "Training Methods",
    questions: [
      {
        q: "What's the difference between N-Back and RRT?",
        a: "N-Back primarily trains working memory—your ability to hold and manipulate information. RRT (Relational Reasoning Training) focuses on understanding relationships between concepts through syllogistic reasoning. Both are valuable but target different cognitive domains. Many members train both but in separate sessions."
      },
      {
        q: "What N-Back level should I start at?",
        a: "Start at 2-back. You should aim for 70-80% accuracy—too easy means no adaptation, too hard means frustration. Move to 3-back when you can reliably hit 85%+ accuracy. Quad N-Back (multiple stimuli) is for advanced trainers who've mastered basic N-Back."
      },
      {
        q: "Should I go through RRT problems multiple times?",
        a: "Yes, going through problems multiple times helps you understand them thoroughly. The goal is to develop the ability to quickly identify relationships and pinpoint units in greater/lesser comparisons. This is different from mere rehearsal—you're building the relational reasoning skill itself."
      },
      {
        q: "What about attention training (Aposner, 3D-MOT, UFOV)?",
        a: "Attention training complements working memory and reasoning training. Aposner trains the three attention networks (alerting, orienting, executive). 3D-MOT trains visual tracking and processing speed. UFOV expands peripheral attention. Most members add these after establishing a foundation with N-Back or RRT."
      }
    ]
  },
  {
    category: "Evidence & Results",
    questions: [
      {
        q: "Does cognitive training actually work?",
        a: "The evidence is nuanced. N-Back reliably improves working memory performance. Transfer to fluid intelligence is debated—some studies show effects, others don't. What our community observes: consistent training improves specific cognitive skills, and these gains often transfer to real-world performance in focus, studying, and problem-solving."
      },
      {
        q: "Can I really increase my IQ?",
        a: "The community takes a measured approach to IQ claims. We don't focus on IQ test scores. What matters is functional improvement—can you focus better, solve problems more effectively, learn faster? These practical gains are what members track and report. Be skeptical of anyone claiming massive IQ gains."
      },
      {
        q: "What kind of results do members report?",
        a: "Common reports include: improved focus and sustained attention, easier complex reading comprehension, better ability to hold information in mind during problem-solving, reduced mental fatigue during demanding tasks, and improved metacognitive awareness. Results vary significantly between individuals."
      }
    ]
  },
  {
    category: "The 5 Pillars",
    questions: [
      {
        q: "Why is sleep so important for cognitive training?",
        a: "Memory consolidation happens during sleep. Training gains don't transfer to long-term storage without adequate sleep. A single night of poor sleep can reduce cognitive performance by 20-30%. Fix your sleep before optimizing training protocols—you can't out-train poor sleep."
      },
      {
        q: "Does exercise affect cognitive performance?",
        a: "Absolutely. Exercise increases BDNF (Brain-Derived Neurotrophic Factor), which promotes neuroplasticity. Even a 20-minute brisk walk improves focus, mood, and executive function for hours. Regular cardio has the strongest evidence for cognitive benefits. A walk before training can prime your brain."
      },
      {
        q: "What about nootropics?",
        a: "The community discusses nootropics with scientific skepticism. Most 'smart drugs' have limited evidence and potential side effects. Ensure your 5 pillars are solid first: sleep, exercise, nutrition, meditation, social interaction. These have far stronger evidence than any nootropic. Join the community discussions for evidence-based perspectives."
      },
      {
        q: "Why meditation over CCT for stress?",
        a: "CCT (Cognitive Control Training) trains stress response through minor stress inoculation, but meditation's benefits are completely overshadowed by its cognitive benefits. Meditation directly trains attention, reduces cortisol, and promotes neuroplasticity. If you must choose, prioritize meditation."
      }
    ]
  },
  {
    category: "Community",
    questions: [
      {
        q: "What happens in the Discord?",
        a: "Active daily discussions about training methods and progress, personal training diaries where members track their journey, tool development and sharing, research paper discussions, book recommendations, and support for staying consistent. The vibe is serious but supportive."
      },
      {
        q: "Should I keep a training diary?",
        a: "Highly recommended. Tracking your progress helps you identify what works, spot patterns, and stay motivated. Many members maintain detailed logs of their sessions, subjective performance, and real-world transfer observations. The community has dedicated channels for sharing diaries."
      },
      {
        q: "What's the community philosophy?",
        a: "Anti-woo, pro-clarity. We prioritize evidence over anecdote (while using anecdotes to inform direction). Consistency beats intensity. Transfer to real life is the ultimate goal. We're serious but not stiff—focused on actually doing the work rather than theorizing about it."
      }
    ]
  }
];

const categoryIcons: Record<string, string> = {
  "Getting Started": "🚀",
  "Training Methods": "🧠",
  "Evidence & Results": "📊",
  "The 5 Pillars": "🏛️",
  "Community": "👥"
};

export default function FAQ() {
  return (
    <Layout>
      <PageHeader
        title="Frequently Asked Questions"
        description="Common questions about cognitive training, our methods, and how to get started. Based on real discussions from our community."
      />

      <section>
        <div className="max-w-4xl mx-auto px-6 py-16">
          {faqs.map((section, sectionIndex) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: sectionIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="font-mono text-lg font-semibold text-foreground mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center text-lg">
                  {categoryIcons[section.category] || "📌"}
                </span>
                {section.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                {section.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${section.category}-${index}`}
                    className="bg-card border border-border rounded-xl px-5 data-[state=open]:border-accent/40 data-[state=open]:shadow-lg transition-all duration-300"
                  >
                    <AccordionTrigger className="text-left font-medium text-foreground hover:text-accent py-5 hover:no-underline group">
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0" />
                        {faq.q}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed pl-7">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 bg-card border border-border rounded-2xl text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 neural-pattern opacity-30" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-accent/15 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-mono text-xl font-semibold text-foreground mb-3">
                Still have questions?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Join our Discord community to ask questions, share your progress, 
                and connect with other practitioners.
              </p>
              <a
                href="https://discord.gg/cognitiveenhancement"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all duration-300 shadow-lg shadow-accent/25"
              >
                Join Discord Community
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
