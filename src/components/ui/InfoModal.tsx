import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, Brain, Target, Lightbulb, Clock, BarChart3, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  toolName: string;
}

const methodInfoMap: Record<string, { title: string; description: string; icon: any; guidePath: string }> = {
  "Quad-Box N-Back": {
    title: "N-Back Training",
    description: "Classic working memory training tool involving multiple streams of information and matching them when certain stimuli match. This guide outlines optimal training practices based on community experiences and research.",
    icon: Brain,
    guidePath: "/guides/n-back"
  },
  "CCT (Cognitive Control Training)": {
    title: "Cognitive Control Training (CCT)",
    description: "Trains your ability to respond to stress through minor stress inoculation. This builds resilience and emotional regulation by practicing stress response in a controlled environment.",
    icon: Lightbulb,
    guidePath: "/guides/cct"
  },
  "Syllogimous v3": {
    title: "Relational Reasoning Training (RRT)",
    description: "Based on Relational Frame Theory, this trains your speed to form and recognize relations between concepts. This directly impacts fluid intelligence and reasoning abilities.",
    icon: Target,
    guidePath: "/guides/rft"
  },
  "Cogncels RRT": {
    title: "Relational Reasoning Training (RRT)",
    description: "Based on Relational Frame Theory, this trains your speed to form and recognize relations between concepts. This directly impacts fluid intelligence and reasoning abilities.",
    icon: Target,
    guidePath: "/guides/rft"
  },
  "Aposner": {
    title: "Aposner Training",
    description: "Trains your ability to encode meanings (semantics) in long-term memory. This improves reading comprehension and strengthens attention networks.",
    icon: Clock,
    guidePath: "/guides/aposner"
  },
  "3D-MOT": {
    title: "3D Multiple Object Tracking",
    description: "Visual attention and tracking training that enhances your ability to track multiple moving objects in 3D space while ignoring distractors.",
    icon: BarChart3,
    guidePath: "/guides/mot"
  },
  "UFOV": {
    title: "Useful Field of View Training",
    description: "Peripheral attention training that expands your useful field of view and improves speed of responsiveness. Enhances driving and mobility skills.",
    icon: TrendingUp,
    guidePath: "/guides/ufov"
  }
};

export function InfoModal({ isOpen, onClose, toolName }: InfoModalProps) {
  const methodInfo = methodInfoMap[toolName] || {
    title: toolName,
    description: "Detailed information about this training method.",
    icon: Brain,
    guidePath: "/guides"
  };

  const IconComponent = methodInfo.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <IconComponent className="w-6 h-6 text-accent" />
            </div>
            {methodInfo.title}
          </DialogTitle>
          <DialogDescription>
            {methodInfo.description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 pt-4">
          <Link
            to={methodInfo.guidePath}
            onClick={onClose}
            className="w-full"
          >
            <Button className="w-full">
              View Detailed Guide
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}