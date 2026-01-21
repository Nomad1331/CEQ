import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface MethodCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  evidenceLevel?: "strong" | "moderate" | "emerging";
}

export function MethodCard({ title, description, href, icon: Icon, evidenceLevel = "moderate" }: MethodCardProps) {
  const evidenceConfig = {
    strong: { label: "Strong evidence", className: "bg-success/15 text-success border-success/25" },
    moderate: { label: "Moderate evidence", className: "bg-warning/15 text-warning border-warning/25" },
    emerging: { label: "Emerging evidence", className: "bg-muted text-muted-foreground border-border" },
  };

  const config = evidenceConfig[evidenceLevel];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Link
        to={href}
        className="group block bg-card border border-border rounded-2xl p-6 h-full relative overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-xl"
        style={{ 
          boxShadow: "0 4px 20px -4px hsl(var(--foreground) / 0.05)"
        }}
      >
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/50 rounded-xl flex items-center justify-center group-hover:from-accent/20 group-hover:to-accent/10 transition-colors duration-300">
              <Icon className="w-6 h-6 text-foreground group-hover:text-accent transition-colors duration-300" />
            </div>
            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-300" />
          </div>

          <h3 className="font-mono text-lg font-semibold text-foreground group-hover:text-accent transition-colors duration-300 mb-2">
            {title}
          </h3>

          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-medium border mb-3 ${config.className}`}>
            {config.label}
          </span>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
