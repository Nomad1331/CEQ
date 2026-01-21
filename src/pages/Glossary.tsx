import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { BookOpen, Brain, Target, Lightbulb, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

interface Term {
  term: string;
  definition: string;
  category: string;
}

const glossaryTerms: Term[] = [
  {
    term: "Neuroplasticity",
    definition: "The brain's ability to change and reorganize its structure and function in response to experience, learning, and environmental factors. This is the fundamental mechanism underlying cognitive enhancement and recovery from brain injuries.",
    category: "Neuroscience"
  },
  {
    term: "BDNF",
    definition: "Brain-Derived Neurotrophic Factor, a protein that supports the survival, growth, and differentiation of neurons. BDNF plays a crucial role in neuroplasticity, learning, and memory formation.",
    category: "Biochemistry"
  },
  {
    term: "Stimulus",
    definition: "Any external or internal event that evokes a specific reaction or function in an organism. In cognitive training, the stimulus is the input that challenges the brain to adapt and improve.",
    category: "Psychology"
  },
  {
    term: "Neuron",
    definition: "The basic working unit of the brain and nervous system. Neurons communicate with each other through electrical and chemical signals to process and transmit information.",
    category: "Neuroscience"
  },
  {
    term: "Working Memory",
    definition: "A cognitive system responsible for temporarily holding and manipulating information. It's essential for reasoning, decision-making, and guiding behavior.",
    category: "Cognitive Psychology"
  },
  {
    term: "Relational Reasoning",
    definition: "The cognitive process of understanding and manipulating relationships between concepts. It's fundamental to problem-solving, analogical reasoning, and abstract thinking.",
    category: "Cognitive Psychology"
  },
  {
    term: "Attention Networks",
    definition: "Neural circuits in the brain responsible for controlling attention. Includes alerting, orienting, and executive control networks that work together to regulate focus.",
    category: "Neuroscience"
  },
  {
    term: "Cognitive Control",
    definition: "The ability to regulate thoughts and actions in accordance with internal goals. It involves inhibiting impulsive responses, maintaining relevant information, and flexibly switching between tasks.",
    category: "Cognitive Psychology"
  },
  {
    term: "Transfer Effect",
    definition: "The application of skills or knowledge gained in one context to another context. In cognitive training, the goal is often to achieve positive transfer to real-world cognitive tasks.",
    category: "Learning"
  },
  {
    term: "Metacognition",
    definition: "Thinking about thinking; awareness and understanding of one's own thought processes. It includes monitoring and regulating cognitive strategies.",
    category: "Cognitive Psychology"
  },
  {
    term: "Long-Term Potentiation (LTP)",
    definition: "A persistent strengthening of synapses based on recent patterns of activity. LTP is considered one of the major cellular mechanisms underlying learning and memory.",
    category: "Neuroscience"
  },
  {
    term: "Executive Function",
    definition: "Higher-order cognitive processes that enable goal-directed behavior. Includes working memory, cognitive flexibility, and inhibitory control.",
    category: "Cognitive Psychology"
  },
  {
    term: "WAIS",
    definition: "Wechsler Adult Intelligence Scale, a widely used IQ test for adults that measures various cognitive abilities and provides a Full Scale IQ (FSIQ) score.",
    category: "Assessment"
  },
  {
    term: "FSIQ",
    definition: "Full Scale Intelligence Quotient, a composite score from IQ tests like WAIS that represents overall cognitive ability based on multiple cognitive tasks with high g loading.",
    category: "Assessment"
  },
  {
    term: "WASI",
    definition: "Wechsler Abbreviated Scale of Intelligence, a brief measure of cognitive ability that provides an estimate of general intellectual functioning.",
    category: "Assessment"
  },
  {
    term: "WISC",
    definition: "Wechsler Intelligence Scale for Children, an IQ test designed for children aged 6 to 16 that assesses cognitive abilities across multiple domains.",
    category: "Assessment"
  },
  {
    term: "DSM-5",
    definition: "Diagnostic and Statistical Manual of Mental Disorders, Fifth Edition, a manual used by mental health professionals to diagnose mental disorders.",
    category: "Clinical"
  },
  {
    term: "CAIT",
    definition: "Comprehensive Adult Intelligence Test, a free online IQ test that estimates Full Scale IQ (FSIQ) similar to WAIS scores.",
    category: "Assessment"
  },
  {
    term: "PSI",
    definition: "Perceptual Speed Index, a component of some IQ tests that measures the ability to quickly and accurately compare or discriminate visual elements.",
    category: "Assessment"
  },
  {
    term: "WMI",
    definition: "Working Memory Index, a component of IQ tests like WAIS that measures the ability to register, maintain, and manipulate information in working memory.",
    category: "Assessment"
  },
  {
    term: "FRI",
    definition: "Fluid Reasoning Index, a component of IQ tests that measures the ability to reason and solve new problems independently of previously acquired knowledge.",
    category: "Assessment"
  },
  {
    term: "VCI",
    definition: "Verbal Comprehension Index, a component of IQ tests that measures verbal reasoning, concept formation, and knowledge acquisition.",
    category: "Assessment"
  },
  {
    term: "GAI",
    definition: "General Ability Index, a composite score from some IQ tests that represents general intellectual ability while placing less emphasis on processing speed and working memory.",
    category: "Assessment"
  },
  {
    term: "Gf",
    definition: "Fluid Intelligence, the ability to solve novel problems, reason abstractly, and identify patterns independent of acquired knowledge.",
    category: "Cognitive Psychology"
  },
  {
    term: "Gc",
    definition: "Crystallized Intelligence, the ability to use learned knowledge and experience, including vocabulary, general information, and verbal reasoning.",
    category: "Cognitive Psychology"
  },
  {
    term: "Gv",
    definition: "Visual Processing, the ability to perceive, analyze, and think with visual patterns, including spatial visualization and mental rotation.",
    category: "Cognitive Psychology"
  },
  {
    term: "Gsm",
    definition: "Short-term Memory, the ability to store and retrieve information over short periods, often synonymous with working memory in contemporary literature.",
    category: "Cognitive Psychology"
  },
  {
    term: "Glr",
    definition: "Long-term Retrieval, the ability to store information in long-term memory and subsequently fluently retrieve it, including associative thinking.",
    category: "Cognitive Psychology"
  },
  {
    term: "Gs",
    definition: "Processing Speed, the ability to perform simple or routine cognitive tasks quickly and fluently, often measured by how fast one can process information.",
    category: "Cognitive Psychology"
  },
  {
    term: "CORE",
    definition: "Comprehensive Online Reasoning Exam, a free full-scale IQ test for individuals over 16 that measures general intelligence with high g-loading.",
    category: "Assessment"
  },
  {
    term: "SAT-M",
    definition: "Scholastic Assessment Test - Mathematics section, often used as a measure of quantitative reasoning and mathematical ability in cognitive research.",
    category: "Assessment"
  },
  {
    term: "HRT",
    definition: "Helmholtz-Reynolds Test, a measure of visual processing speed and attention that requires identifying targets in cluttered visual displays.",
    category: "Assessment"
  },
  {
    term: "AGCT",
    definition: "Automated General Cognitive Test, a type of cognitive assessment used to measure general intelligence and various cognitive abilities.",
    category: "Assessment"
  },
  {
    term: "RIOT",
    definition: "Rapid Information Ordering Test, a cognitive assessment measuring the ability to rapidly order information, often used in intelligence testing.",
    category: "Assessment"
  },
  {
    term: "G factor",
    definition: "General Intelligence Factor, a construct that represents the common variance among all cognitive tasks, suggesting a general underlying cognitive ability.",
    category: "Cognitive Psychology"
  },
  {
    term: "Standard Score",
    definition: "A normalized score derived from raw test scores, typically with a mean of 100 and standard deviation of 15, used in IQ testing.",
    category: "Assessment"
  },
  {
    term: "Scaled Score",
    definition: "A transformed score derived from raw test scores, typically with a mean of 10 and standard deviation of 3, used in subtests of IQ batteries.",
    category: "Assessment"
  },
  {
    term: "Percentile",
    definition: "A score indicating the percentage of people in a reference group who scored lower than a particular score, used to interpret test results.",
    category: "Assessment"
  },
  {
    term: "Stanine",
    definition: "A standardized score scale from 1 to 9 with a mean of 5 and standard deviation of 2, used to simplify interpretation of test scores.",
    category: "Assessment"
  }
];

export default function Glossary() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter terms based on search
  const filteredTerms = glossaryTerms.filter(term =>
    term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
    term.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <PageHeader
        title="Glossary"
        description="Essential cognitive science terms and concepts used in the community"
        badge="Reference"
      />

      {/* Search Section */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search terms or definitions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-3">
              {filteredTerms.length} of {glossaryTerms.length} terms shown
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted-foreground">
              Understanding the terminology used in cognitive enhancement research is crucial for effective communication and learning. This glossary contains key terms frequently discussed in our community.
            </p>
          </div>
        </div>
      </section>

      {/* Glossary Terms */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid gap-8">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((item, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-accent/50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Brain className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="font-mono text-xl font-bold text-foreground">
                          {item.term === "Gf" || item.term === "Gc" || item.term === "Gv" || item.term === "Gsm" || item.term === "Glr" || item.term === "Gs" ? (
                            <>
                              G<sub className="text-sm align-sub">{item.term.substring(1)}</sub>
                            </>
                          ) : (
                            item.term
                          )}
                        </h3>
                        <span className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.definition}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 col-span-full">
                <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="font-mono text-lg font-semibold text-foreground mb-2">No terms found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search query to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Deepen Your Understanding</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Explore our resources to learn more about cognitive enhancement research and methodologies.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/resources"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25"
            >
              <BookOpen className="w-4 h-4" /> Explore Resources
            </Link>
            <Link
              to="/community"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border"
            >
              <Target className="w-4 h-4" /> Join Community
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}