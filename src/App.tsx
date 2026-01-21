import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Methods from "./pages/Methods";
import WorkingMemory from "./pages/methods/WorkingMemory";
import Reasoning from "./pages/methods/Reasoning";
import Attention from "./pages/methods/Attention";
import Foundations from "./pages/Foundations";
import Sleep from "./pages/foundations/Sleep";
import Nutrition from "./pages/foundations/Nutrition";
import Exercise from "./pages/foundations/Exercise";
import Meditation from "./pages/foundations/Meditation";
import Social from "./pages/foundations/Social";
import Tools from "./pages/Tools";
import Community from "./pages/Community";
import Resources from "./pages/Resources";
import FAQ from "./pages/FAQ";
import GettingStarted from "./pages/GettingStarted";
import TrainingLog from "./pages/TrainingLog";
import Glossary from "./pages/Glossary";
import ProgressVisualization from "./pages/ProgressVisualization";
import Guides from "./pages/guides/Guides";
import NBackGuide from "./pages/guides/NBackGuide";
import RRTGuide from "./pages/guides/RRTGuide";
import CCTGuide from "./pages/guides/CCTGuide";
import AposnerGuide from "./pages/guides/AposnerGuide";
import MOTGuide from "./pages/guides/MOTGuide";
import UFOVGuide from "./pages/guides/UFOVGuide";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Initialize dark mode on app load
function ThemeInitializer() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ThemeInitializer />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/methods" element={<Methods />} />
          <Route path="/methods/working-memory" element={<WorkingMemory />} />
          <Route path="/methods/reasoning" element={<Reasoning />} />
          <Route path="/methods/attention" element={<Attention />} />
          <Route path="/foundations" element={<Foundations />} />
          <Route path="/foundations/sleep" element={<Sleep />} />
          <Route path="/foundations/nutrition" element={<Nutrition />} />
          <Route path="/foundations/exercise" element={<Exercise />} />
          <Route path="/foundations/meditation" element={<Meditation />} />
          <Route path="/foundations/social" element={<Social />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/community" element={<Community />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/getting-started" element={<GettingStarted />} />
          <Route path="/training-log" element={<TrainingLog />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/progress" element={<ProgressVisualization />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/n-back" element={<NBackGuide />} />
          <Route path="/guides/rft" element={<RRTGuide />} />
          <Route path="/guides/cct" element={<CCTGuide />} />
          <Route path="/guides/aposner" element={<AposnerGuide />} />
          <Route path="/guides/mot" element={<MOTGuide />} />
          <Route path="/guides/ufov" element={<UFOVGuide />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
