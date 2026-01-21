import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Brain } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "@/components/ThemeToggle";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "Methods",
    href: "/methods",
    children: [
      { name: "Overview", href: "/methods" },
      { name: "Working Memory", href: "/methods/working-memory" },
      { name: "Reasoning", href: "/methods/reasoning" },
      { name: "Attention", href: "/methods/attention" },
    ],
  },
  {
    name: "The 5 Pillars",
    href: "/foundations",
    children: [
      { name: "Overview", href: "/foundations" },
      { name: "Sleep", href: "/foundations/sleep" },
      { name: "Nutrition", href: "/foundations/nutrition" },
      { name: "Exercise", href: "/foundations/exercise" },
      { name: "Meditation", href: "/foundations/meditation" },
      { name: "Social Interaction", href: "/foundations/social" },
    ],
  },
  { name: "Tools", href: "/tools" },
  { name: "Training Log", href: "/training-log" },
  { name: "Get Started", href: "/getting-started" },
  { name: "FAQ", href: "/faq" },
  { name: "Glossary", href: "/glossary" },
  { name: "Progress", href: "/progress" },
  {
    name: "Guides",
    href: "/guides",
    children: [
      { name: "N-Back Training", href: "/guides/n-back" },
      { name: "RRT Training", href: "/guides/rft" },
      { name: "CCT Training", href: "/guides/cct" },
      { name: "Aposner Training", href: "/guides/aposner" },
      { name: "3D-MOT Training", href: "/guides/mot" },
      { name: "UFOV Training", href: "/guides/ufov" },
    ],
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <nav className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-accent/25 transition-shadow duration-300">
                <Brain className="w-5 h-5 text-accent-foreground" />
              </div>
              <div className="absolute -inset-1 bg-accent/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>
            <div className="hidden sm:block">
              <span className="font-mono font-bold text-foreground text-lg tracking-tight">
                Cognitive
              </span>
              <span className="font-mono font-bold text-accent text-lg tracking-tight ml-1">
                Enhancement
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-lg ${
                    isActive(item.href)
                      ? "text-accent bg-accent/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  {item.name}
                  {item.children && (
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === item.name ? 'rotate-180' : ''}`} />
                  )}
                </Link>

                <AnimatePresence>
                  {item.children && openDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-2 w-56 glass-strong rounded-xl shadow-xl py-2 overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          className={`block px-4 py-2.5 text-sm transition-all duration-200 ${
                            location.pathname === child.href
                              ? "text-accent bg-accent/10 border-l-2 border-accent"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50 border-l-2 border-transparent"
                          }`}
                        >
                          {child.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-muted-foreground hover:text-foreground rounded-xl hover:bg-secondary/50 transition-all duration-200"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden border-t border-border/50 overflow-hidden"
            >
              <div className="py-4 space-y-1">
                {navigation.map((item) => (
                  <div key={item.name}>
                    <Link
                      to={item.href}
                      onClick={() => !item.children && setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl ${
                        isActive(item.href)
                          ? "text-accent bg-accent/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                      }`}
                    >
                      {item.name}
                      {item.children && <ChevronDown className="w-4 h-4" />}
                    </Link>
                    {item.children && (
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-4">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block px-3 py-2 text-sm rounded-lg ${
                              location.pathname === child.href
                                ? "text-accent"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
