import { Link } from "react-router-dom";
import { Brain, ExternalLink, Github, MessageCircle } from "lucide-react";

const footerLinks = {
  training: [
    { name: "Training Methods", href: "/methods" },
    { name: "Free Tools", href: "/tools" },
    { name: "Training Log", href: "/training-log" },
    { name: "Getting Started", href: "/getting-started" },
  ],
  pillars: [
    { name: "Sleep", href: "/foundations/sleep" },
    { name: "Nutrition", href: "/foundations/nutrition" },
    { name: "Exercise", href: "/foundations/exercise" },
    { name: "Meditation", href: "/foundations/meditation" },
    { name: "Social Interaction", href: "/foundations/social" },
  ],
  community: [
    { name: "Join Discord", href: "https://discord.gg/cognitiveenhancement", external: true },
    { name: "FAQ", href: "/faq" },
    { name: "Glossary", href: "/glossary" },
    { name: "Progress", href: "/progress" },
    { name: "Resources", href: "/resources" },
  ],
  guides: [
    { name: "N-Back Training", href: "/guides/n-back" },
    { name: "RRT Training", href: "/guides/rft" },
    { name: "CCT Training", href: "/guides/cct" },
    { name: "Aposner Training", href: "/guides/aposner" },
    { name: "3D-MOT Training", href: "/guides/mot" },
    { name: "UFOV Training", href: "/guides/ufov" },
  ],
};

const principles = [
  "Evidence over anecdote",
  "Consistency beats intensity",
  "Transfer to real life",
  "Anti-woo, pro-clarity",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center">
                <Brain className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="font-mono font-bold text-foreground text-lg">
                Cognitive Enhancement
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-6">
              A science-backed community of practitioners training their cognition through 
              evidence-based methods. No hype. No woo. Just deliberate practice and measurable progress.
            </p>
            
            {/* Principles */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-accent uppercase tracking-wider">Principles</span>
              <ul className="space-y-1.5">
                {principles.map((principle) => (
                  <li key={principle} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                    {principle}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Training Links */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
              Training
            </h4>
            <ul className="space-y-3">
              {footerLinks.training.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* The 5 Pillars Links */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
              The 5 Pillars
            </h4>
            <ul className="space-y-3">
              {footerLinks.pillars.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-3">
              {footerLinks.community.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Guides Links */}
          <div>
            <h4 className="font-mono font-semibold text-sm text-foreground mb-4 uppercase tracking-wider">
              Training Guides
            </h4>
            <ul className="space-y-3">
              {footerLinks.guides.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Cognitive Enhancement Community
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://discord.gg/cognitiveenhancement"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Discord"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <span className="text-xs text-muted-foreground font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              429+ active members
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
