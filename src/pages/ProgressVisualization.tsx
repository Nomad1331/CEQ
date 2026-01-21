import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, BarChart3, Clock, Target, Brain, Activity, Moon, Dumbbell, ArrowLeft, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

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

const TRAINING_LOG_STORAGE_KEY = 'ceq-training-log';

// Helper function to parse duration
const parseDuration = (duration: string): number => {
  const match = duration.match(/(\d+)\s*(min|minute|minutes)?/i);
  return match ? parseInt(match[1]) : 0;
};

// Helper function to parse metric percentage
const parseMetric = (metric: string): number => {
  const match = metric.match(/(\d+)%?/);
  return match ? parseInt(match[1]) : 0;
};

export default function ProgressVisualization() {
  const [storedEntries, setStoredEntries] = useState<DayEntry[]>([]);
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
  const [currentWeekStart, setCurrentWeekStart] = useState(0); // Index of the first day in the current view

  // Load data from localStorage
  useEffect(() => {
    const savedEntries = localStorage.getItem(TRAINING_LOG_STORAGE_KEY);
    if (savedEntries) {
      try {
        const parsedEntries = JSON.parse(savedEntries);
        setStoredEntries(parsedEntries);
      } catch (error) {
        console.error('Failed to parse training log data:', error);
      }
    }
  }, []);

  // Process data for charts
  const processedData = useMemo(() => {
    if (!storedEntries || storedEntries.length === 0) {
      return [];
    }

    // Sort entries by date to ensure proper chronological order
    const sortedEntries = [...storedEntries].sort((a, b) => {
      // Convert date strings to comparable format
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateA.getTime() - dateB.getTime();
    });

    return sortedEntries.map(entry => {
      const totalMinutes = entry.sessions.reduce((acc, session) => {
        return acc + parseDuration(session.duration);
      }, 0);
      
      const sleepHours = parseFloat(entry.sleepHours) || 0;
      
      const avgMetric = entry.sessions.length > 0 
        ? entry.sessions.reduce((sum, session) => {
            return sum + parseMetric(session.metric);
          }, 0) / entry.sessions.length 
        : 0;

      // Extract just the day/month for display
      const dateParts = entry.date.split(', ');
      const displayDate = dateParts.length > 1 ? dateParts[1] : entry.date;

      return {
        date: displayDate,
        fullDate: entry.date,
        totalMinutes,
        sessionCount: entry.sessions.length,
        sleepHours,
        avgMetric,
        entry
      };
    });
  }, [storedEntries]);

  // Get data for the current view (week or month)
  const currentViewData = useMemo(() => {
    if (timeRange === 'week') {
      // Show 7 days at a time
      const startIndex = currentWeekStart * 7;
      return processedData.slice(startIndex, startIndex + 7);
    } else {
      // For month view, show all data
      return processedData;
    }
  }, [processedData, timeRange, currentWeekStart]);

  // Calculate aggregate statistics
  const aggregateStats = useMemo(() => {
    if (currentViewData.length === 0) {
      return {
        totalMinutes: 0,
        sessionCount: 0,
        avgSleep: 0,
        avgPerformance: 0
      };
    }

    const totalMinutes = currentViewData.reduce((sum, day) => sum + day.totalMinutes, 0);
    const sessionCount = currentViewData.reduce((sum, day) => sum + day.sessionCount, 0);
    const avgSleep = currentViewData.reduce((sum, day) => sum + day.sleepHours, 0) / currentViewData.length;
    const avgPerformance = currentViewData.reduce((sum, day) => sum + day.avgMetric, 0) / currentViewData.length;

    return {
      totalMinutes,
      sessionCount,
      avgSleep,
      avgPerformance
    };
  }, [currentViewData]);

  // Navigate weeks
  const goToPreviousWeek = () => {
    if (currentWeekStart > 0) {
      setCurrentWeekStart(prev => prev - 1);
    }
  };

  const goToNextWeek = () => {
    const maxWeeks = Math.ceil(processedData.length / 7);
    if (currentWeekStart < maxWeeks - 1) {
      setCurrentWeekStart(prev => prev + 1);
    }
  };

  // Prepare weekly summary data
  const weeklySummary = useMemo(() => {
    if (currentViewData.length === 0) return [];

    const totalMinutes = currentViewData.reduce((sum, day) => sum + day.totalMinutes, 0);
    const sessionCount = currentViewData.reduce((sum, day) => sum + day.sessionCount, 0);
    const avgSleep = currentViewData.reduce((sum, day) => sum + day.sleepHours, 0) / currentViewData.length;
    
    return [{
      period: timeRange === 'week' ? `Week ${currentWeekStart + 1}` : 'Monthly Summary',
      totalMinutes,
      sessionCount,
      avgSleep: parseFloat(avgSleep.toFixed(1)),
      avgMetric: parseFloat(currentViewData.reduce((sum, day) => sum + day.avgMetric, 0) / currentViewData.length.toFixed(1))
    }];
  }, [currentViewData, timeRange, currentWeekStart]);

  return (
    <Layout>
      <PageHeader
        title="Progress Visualization"
        description="Track your cognitive training trends and performance over time"
        badge="Analytics"
      />

      {/* Time Range Selector */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex gap-2">
              <Button
                variant={timeRange === 'week' ? 'default' : 'secondary'}
                size="sm"
                onClick={() => setTimeRange('week')}
                className="rounded-md"
              >
                Weekly
              </Button>
              <Button
                variant={timeRange === 'month' ? 'default' : 'secondary'}
                size="sm"
                onClick={() => setTimeRange('month')}
                className="rounded-md"
              >
                Monthly
              </Button>
            </div>
            
            {timeRange === 'week' && (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToPreviousWeek}
                  disabled={currentWeekStart === 0}
                >
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  Weeks {currentWeekStart + 1} - {Math.min(currentWeekStart + 1, Math.ceil(processedData.length / 7))}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={goToNextWeek}
                  disabled={currentWeekStart >= Math.ceil(processedData.length / 7) - 1}
                >
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Total Minutes</span>
              </div>
              <div className="font-mono text-xl font-bold text-foreground">
                {aggregateStats.totalMinutes} min
              </div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-1">
                <Brain className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Sessions</span>
              </div>
              <div className="font-mono text-xl font-bold text-foreground">
                {aggregateStats.sessionCount}
              </div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-1">
                <Moon className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Avg Sleep</span>
              </div>
              <div className="font-mono text-xl font-bold text-foreground">
                {aggregateStats.avgSleep.toFixed(1)}h
              </div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-accent" />
                <span className="text-xs text-muted-foreground">Avg Performance</span>
              </div>
              <div className="font-mono text-xl font-bold text-foreground">
                {Math.round(aggregateStats.avgPerformance)}%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Training Minutes Over Time */}
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-accent" />
                  <span className="font-mono text-foreground">Daily Training Minutes</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={currentViewData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        stroke="hsl(var(--muted-foreground))" 
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '0.5rem'
                        }} 
                      />
                      <Legend />
                      <Bar dataKey="totalMinutes" name="Training Minutes" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Performance Trends */}
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  <span className="font-mono text-foreground">Performance Trends</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={currentViewData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis 
                        dataKey="date" 
                        stroke="hsl(var(--muted-foreground))" 
                        angle={-45}
                        textAnchor="end"
                        height={60}
                      />
                      <YAxis stroke="hsl(var(--muted-foreground))" domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '0.5rem'
                        }} 
                      />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="avgMetric" 
                        name="Performance %" 
                        stroke="hsl(var(--accent))" 
                        fill="url(#colorUv)" 
                        strokeWidth={2} 
                      />
                      <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Summary */}
          <div className="mt-8">
            <Card className="bg-card border border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span className="font-mono text-foreground">Summary</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklySummary}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="period" stroke="hsl(var(--muted-foreground))" />
                      <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                      <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))', 
                          borderColor: 'hsl(var(--border))',
                          borderRadius: '0.5rem'
                        }} 
                      />
                      <Legend />
                      <Bar yAxisId="left" dataKey="totalMinutes" name="Total Minutes" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                      <Bar yAxisId="left" dataKey="sessionCount" name="Sessions" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                      <Line 
                        yAxisId="right" 
                        type="monotone" 
                        dataKey="avgSleep" 
                        name="Avg Sleep (h)" 
                        stroke="#8884d8" 
                        strokeWidth={2} 
                        dot={{ r: 4 }} 
                        activeDot={{ r: 6 }} 
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="border-b border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="font-mono text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
            <Brain className="w-6 h-6 text-accent" />
            Training Insights
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-secondary/50 border border-border rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-2">Consistency</h3>
              <p className="text-sm text-muted-foreground">
                You've maintained a training schedule with {currentViewData.filter(d => d.totalMinutes > 0).length}/{currentViewData.length} training days in this period.
              </p>
            </div>
            <div className="bg-secondary/50 border border-border rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-2">Performance</h3>
              <p className="text-sm text-muted-foreground">
                Your average performance is {Math.round(aggregateStats.avgPerformance)}%. 
                Best day was {currentViewData.length > 0 ? 
                  currentViewData.reduce((best, day) => day.avgMetric > best.avgMetric ? day : best, currentViewData[0]).date 
                  : 'N/A'}.
              </p>
            </div>
            <div className="bg-secondary/50 border border-border rounded-xl p-5">
              <h3 className="font-semibold text-foreground mb-2">Foundation Correlation</h3>
              <p className="text-sm text-muted-foreground">
                {aggregateStats.avgSleep >= 7 
                  ? 'Good sleep hygiene supports your training performance.' 
                  : 'Consider improving sleep to 7+ hours for optimal cognitive performance.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 neural-pattern opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="font-mono text-2xl font-bold text-foreground mb-4">Continue Your Journey</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Consistent tracking leads to better insights and improved cognitive performance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/training-log"
              className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-all shadow-lg shadow-accent/25"
            >
              <Calendar className="w-4 h-4" /> Update Training Log
            </Link>
            <Link
              to="/methods"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-xl hover:bg-secondary/80 transition-all border border-border"
            >
              <Brain className="w-4 h-4" /> Explore Methods
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}