import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, Target, TrendingUp, Brain, Lightbulb, CheckCircle, ArrowRight, Plus, Moon, Dumbbell, Trash2, Save, X } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Session {
  id: string;
  time: string;
  type: string;
  duration: string;
  metric: string;
  notes: string;
}

interface DayEntry {
  date: string;
  sleepHours: string;
  exercise: string;
  mood: string;
  sessions: Session[];
  transfer: string;
}

interface SleepEntry {
  id: string;
  hours: string;
  quality: string;
  notes: string;
}

const TRAINING_LOG_STORAGE_KEY = 'ceq-training-log';

const defaultDay: DayEntry = {
  date: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
  sleepHours: "",
  exercise: "",
  mood: "",
  sessions: [],
  transfer: ""
};

export default function TrainingLog() {
  const [entries, setEntries] = useState<DayEntry[]>(() => {
    const savedEntries = localStorage.getItem(TRAINING_LOG_STORAGE_KEY);
    if (savedEntries) {
      try {
        return JSON.parse(savedEntries);
      } catch (error) {
        console.error('Failed to parse saved training log:', error);
        return [defaultDay];
      }
    }
    return [defaultDay];
  });
  const [activeDay, setActiveDay] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSleepModalOpen, setIsSleepModalOpen] = useState(false);
  const [newSession, setNewSession] = useState<Omit<Session, 'id'>>({
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    type: "N-Back",
    duration: "20",
    metric: "",
    notes: ""
  });
  const [newSleep, setNewSleep] = useState<Omit<SleepEntry, 'id'>>({
    hours: "",
    quality: "Good",
    notes: ""
  });

  // Persist entries to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(TRAINING_LOG_STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const currentEntry = entries[activeDay];

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all training log data? This cannot be undone.')) {
      localStorage.removeItem(TRAINING_LOG_STORAGE_KEY);
      setEntries([defaultDay]);
      setActiveDay(0);
    }
  };

  const handleAddSession = () => {
    const sessionToAdd: Session = {
      ...newSession,
      duration: `${newSession.duration} min`, // Add 'min' suffix automatically
      id: Date.now().toString()
    };
    const updated = [...entries];
    updated[activeDay].sessions.push(sessionToAdd);
    setEntries(updated);
    setIsModalOpen(false);
    setNewSession({
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      type: "N-Back",
      duration: "20",
      metric: "",
      notes: ""
    });
  };

  const handleAddSleep = () => {
    if (!newSleep.hours.trim()) {
      alert("Please enter sleep hours");
      return;
    }
    const updated = [...entries];
    updated[activeDay].sleepHours = `${newSleep.hours}h (${newSleep.quality})`;
    if (newSleep.notes) {
      updated[activeDay].transfer += ` Sleep note: ${newSleep.notes}`;
    }
    setEntries(updated);
    setIsSleepModalOpen(false);
    setNewSleep({
      hours: "",
      quality: "Good",
      notes: ""
    });
  };

  const updateSession = (sessionId: string, field: keyof Session, value: string) => {
    const updated = [...entries];
    const session = updated[activeDay].sessions.find(s => s.id === sessionId);
    if (session) {
      (session as any)[field] = value;
      setEntries(updated);
    }
  };

  const removeSession = (sessionId: string) => {
    const updated = [...entries];
    updated[activeDay].sessions = updated[activeDay].sessions.filter(s => s.id !== sessionId);
    setEntries(updated);
  };

  const updateFoundation = (field: keyof DayEntry, value: string) => {
    const updated = [...entries];
    (updated[activeDay] as any)[field] = value;
    setEntries(updated);
  };

  // Calculate stats
  const totalMinutes = currentEntry.sessions.reduce((acc, s) => {
    const match = s.duration.match(/(\d+)/);
    return acc + (match ? parseInt(match[1]) : 0);
  }, 0);
  const sessionCount = currentEntry.sessions.length;
  const sleepNum = parseFloat(currentEntry.sleepHours) || 0;

  return (
    <Layout>
      <PageHeader
        title="Training Log"
        description="Track your cognitive training progress. Log sessions, monitor the 5 pillars, and observe transfer effects."
        badge="Interactive"
      />

      {/* Stats Overview */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Today's Training</div>
              <div className="font-mono text-2xl font-bold text-foreground">{totalMinutes} min</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Sessions</div>
              <div className="font-mono text-2xl font-bold text-foreground">{sessionCount}</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Sleep</div>
              <div className="font-mono text-2xl font-bold text-foreground">{currentEntry.sleepHours || "—"}</div>
            </div>
            <div className="stat-card">
              <div className="text-sm text-muted-foreground mb-1">Status</div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${sessionCount > 0 ? 'bg-success' : 'bg-muted-foreground/30'}`}
                     style={sessionCount > 0 ? { boxShadow: '0 0 8px hsl(var(--success) / 0.6)' } : {}} />
                <span className="font-mono text-foreground">{sessionCount > 0 ? 'Active' : 'No sessions'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Log */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            {/* Day Header */}
            <div className="flex flex-wrap items-center justify-between p-5 border-b border-border bg-secondary/30 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-accent" />
                <h3 className="font-mono font-semibold text-foreground">{currentEntry.date}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Dialog open={isSleepModalOpen} onOpenChange={setIsSleepModalOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Moon className="w-4 h-4" /> Add Sleep
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add Sleep Data</DialogTitle>
                    </DialogHeader>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="grid gap-4 py-4"
                    >
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="sleep-hours" className="text-right text-sm font-medium">Hours</label>
                        <Input
                          id="sleep-hours"
                          type="number"
                          min="0"
                          max="24"
                          step="0.5"
                          value={newSleep.hours}
                          onChange={(e) => setNewSleep({...newSleep, hours: e.target.value})}
                          className="col-span-3"
                          placeholder="e.g., 8"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="quality" className="text-right text-sm font-medium">Quality</label>
                        <select
                          id="quality"
                          value={newSleep.quality}
                          onChange={(e) => setNewSleep({...newSleep, quality: e.target.value})}
                          className="col-span-3 rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option value="Poor">Poor</option>
                          <option value="Fair">Fair</option>
                          <option value="Good">Good</option>
                          <option value="Great">Great</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="sleep-notes" className="text-right text-sm font-medium">Notes</label>
                        <Input
                          id="sleep-notes"
                          value={newSleep.notes}
                          onChange={(e) => setNewSleep({...newSleep, notes: e.target.value})}
                          className="col-span-3"
                          placeholder="How did you feel?"
                        />
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="flex justify-end gap-3"
                    >
                      <Button type="button" variant="outline" onClick={() => setIsSleepModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="button" onClick={handleAddSleep}>
                        Add Sleep
                      </Button>
                    </motion.div>
                  </DialogContent>
                </Dialog>
                <Button onClick={clearAllData} size="sm" variant="outline" className="gap-2 text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" /> Clear Data
                </Button>
              </div>
            </div>

            {/* Sessions */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-mono font-semibold text-foreground flex items-center gap-2">
                  <Brain className="w-4 h-4 text-accent" />
                  Training Sessions
                </h4>
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Plus className="w-4 h-4" /> Add Session
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add Training Session</DialogTitle>
                    </DialogHeader>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="grid gap-4 py-4"
                    >
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="time" className="text-right text-sm font-medium">Time</label>
                        <Input
                          id="time"
                          value={newSession.time}
                          onChange={(e) => setNewSession({...newSession, time: e.target.value})}
                          className="col-span-3"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="type" className="text-right text-sm font-medium">Type</label>
                        <select
                          id="type"
                          value={newSession.type}
                          onChange={(e) => setNewSession({...newSession, type: e.target.value})}
                          className="col-span-3 rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                          <option>N-Back</option>
                          <option>CCT</option>
                          <option>RRT (Syllogimous)</option>
                          <option>RRT (Cogncels)</option>
                          <option>Aposner</option>
                          <option>3D-MOT</option>
                          <option>UFOV</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="duration" className="text-right text-sm font-medium">Duration</label>
                        <Input
                          id="duration"
                          type="number"
                          min="1"
                          value={newSession.duration}
                          onChange={(e) => {
                            // Only allow numeric values
                            const value = e.target.value;
                            if (/^\d*$/.test(value)) {
                              setNewSession({...newSession, duration: value});
                            }
                          }}
                          className="col-span-3"
                          placeholder="e.g., 20"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="metric" className="text-right text-sm font-medium">Metric</label>
                        <Input
                          id="metric"
                          type="number"
                          min="0"
                          max="100"
                          value={newSession.metric}
                          onChange={(e) => {
                            // Only allow numeric values
                            const value = e.target.value;
                            if (/^\d*$/.test(value)) {
                              setNewSession({...newSession, metric: value});
                            }
                          }}
                          className="col-span-3"
                          placeholder="e.g., 78"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <label htmlFor="notes" className="text-right text-sm font-medium">Notes</label>
                        <Input
                          id="notes"
                          value={newSession.notes}
                          onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
                          className="col-span-3"
                        />
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                      className="flex justify-end gap-3"
                    >
                      <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="button" onClick={handleAddSession}>
                        Add Session
                      </Button>
                    </motion.div>
                  </DialogContent>
                </Dialog>
              </div>

              {currentEntry.sessions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Brain className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>No sessions logged yet. Click "Add Session" to start tracking.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {currentEntry.sessions.map((session) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-secondary/30 border border-border rounded-xl p-4"
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-2">
                        <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2 text-accent" />
                            <span className="text-xs text-muted-foreground">TIME</span>
                            <span className="ml-2 font-mono text-sm">{session.time}</span>
                          </div>
                          <div className="flex items-center">
                            <Brain className="w-4 h-4 mr-2 text-accent" />
                            <span className="text-xs text-muted-foreground">TYPE</span>
                            <span className="ml-2 font-mono text-sm truncate max-w-[80px]">{session.type}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-2 text-accent" />
                            <span className="text-xs text-muted-foreground">DURATION</span>
                            <span className="ml-2 font-mono text-sm">{session.duration}</span>
                          </div>
                          <div className="flex items-center">
                            <TrendingUp className="w-4 h-4 mr-2 text-accent" />
                            <span className="text-xs text-muted-foreground">METRIC</span>
                            <span className="ml-2 font-mono text-sm">{session.metric || '—'}</span>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeSession(session.id)}
                            className="text-destructive hover:text-destructive p-0 h-auto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {session.notes && (
                        <div className="mt-2 pt-2 border-t border-border/30">
                          <div className="flex items-start">
                            <Lightbulb className="w-4 h-4 mr-2 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-xs text-muted-foreground mr-2">NOTES</span>
                            <span className="font-mono text-sm flex-1">{session.notes}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Transfer Notes */}
              <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-foreground">Transfer Observations</span>
                </div>
                <Input
                  placeholder="Did you notice any real-world cognitive improvements today?"
                  value={currentEntry.transfer}
                  onChange={(e) => updateFoundation('transfer', e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-mono text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-accent" />
              Pro Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div><strong className="text-foreground">Log immediately:</strong> <span className="text-muted-foreground">Fill in your log right after training while the session is fresh.</span></div>
              <div><strong className="text-foreground">Track foundations:</strong> <span className="text-muted-foreground">Sleep and exercise dramatically affect training performance.</span></div>
              <div><strong className="text-foreground">Note transfer:</strong> <span className="text-muted-foreground">Training isn't the goal—real-world improvement is.</span></div>
              <div><strong className="text-foreground">Be consistent:</strong> <span className="text-muted-foreground">Daily tracking creates accountability and reveals patterns.</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Ready to Start Training?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Begin with our 30-day guide and use the tools that work.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/getting-started" className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25">
              Start 30-Day Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/tools" className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border">
              <Brain className="w-4 h-4" /> Open Tools
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
