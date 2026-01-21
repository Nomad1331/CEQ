import { ExternalLink, Info } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { InfoModal } from "@/components/ui/InfoModal";
import { useState } from "react";

interface ToolCardProps {
  name: string;
  description: string;
  url: string;
  category: string;
  tags?: string[];
}

export function ToolCard({ name, description, url, category, tags = [] }: ToolCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryColors: Record<string, string> = {
    "Working Memory": "bg-blue-500/15 text-blue-500 border-blue-500/25 dark:bg-blue-400/15 dark:text-blue-400 dark:border-blue-400/25",
    "Reasoning": "bg-purple-500/15 text-purple-500 border-purple-500/25 dark:bg-purple-400/15 dark:text-purple-400 dark:border-purple-400/25",
    "Attention": "bg-emerald-500/15 text-emerald-500 border-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-400 dark:border-emerald-400/25",
  };

  return (
    <>
      <motion.div
        className="group block bg-card border border-border rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/10 cursor-pointer"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        style={{
          boxShadow: "0 4px 20px -4px hsl(var(--foreground) / 0.05)"
        }}
        onClick={() => window.open(url, '_blank', 'noopener noreferrer')}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${categoryColors[category] || 'bg-secondary text-secondary-foreground border-border'}`}>
              {category}
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsModalOpen(true);
                }}
                className="h-8 w-8 p-0"
              >
                <Info className="w-4 h-4" />
              </Button>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
            </div>
          </div>

          <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-accent transition-colors duration-300 mb-3">
            {name}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {description}
          </p>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="text-xs text-muted-foreground font-mono opacity-60 group-hover:opacity-100 transition-opacity">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      <InfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        toolName={name}
      />
    </>
  );
}
