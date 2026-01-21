import { ExternalLink, BookOpen, FileText, Microscope } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";

const resources = [
  { title: "Jaeggi et al. (2008)", description: "Seminal n-back transfer study", type: "Research", url: "#" },
  { title: "Relational Frame Theory", description: "Theoretical basis for RRT", type: "Research", url: "#" },
  { title: "Why We Sleep - Matthew Walker", description: "Comprehensive sleep science", type: "Book", url: "#" },
  { title: "Thinking, Fast and Slow", description: "Dual-process theory of cognition", type: "Book", url: "#" },
];

export default function Resources() {
  return (
    <Layout>
      <PageHeader
        title="Resources"
        description="Research, books, and materials that inform our community's approach to cognitive enhancement."
      />

      <section>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-6">
            {resources.map((resource) => (
              <a
                key={resource.title}
                href={resource.url}
                className="flex gap-4 p-6 bg-card border border-border rounded-md hover:border-border/80 transition-colors group"
              >
                {resource.type === "Research" ? (
                  <Microscope className="w-5 h-5 text-accent shrink-0" />
                ) : (
                  <BookOpen className="w-5 h-5 text-accent shrink-0" />
                )}
                <div className="flex-1">
                  <h3 className="font-mono font-semibold text-foreground group-hover:text-accent transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{resource.description}</p>
                  <span className="tag mt-2">{resource.type}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>

          <div className="mt-12 bg-card border border-border rounded-md p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Community Knowledge Base</h2>
            <p className="text-muted-foreground">
              Join our Discord to access the full resource library, including curated research, 
              member-contributed guides, and ongoing discussions about the latest findings.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
