import { useEffect, useMemo, useState } from "react";
import { Activity, Briefcase, CheckCircle2, Clock, IndianRupee, LayoutGrid, Star, TableIcon, TrendingUp, Sparkles } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Navbar } from "@/components/Navbar";
import { useSearch } from "@/components/SearchContext";
import { api, type Job } from "@/lib/api";

type Status = Job["status"];

const StatusBadge = ({ s }: { s: Status }) => {
  const map = {
    pending: "bg-warning/10 text-warning border-warning/30",
    "in-progress": "bg-primary/10 text-primary border-primary/30",
    completed: "bg-success/10 text-success border-success/30",
  } as const;
  const label = s === "in-progress" ? "In Progress" : s[0].toUpperCase() + s.slice(1);
  return <Badge variant="outline" className={`${map[s]} font-medium capitalize`}>{label}</Badge>;
};

const timeAgo = (ts: number) => {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return `${s}s ago`;
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

const suggestCategory = (text: string): string | null => {
  const t = text.toLowerCase();
  if (!t.trim()) return null;
  const rules: Array<[RegExp, string]> = [
    [/wir|switch|invert|fan|light|electric|power|short/, "Electrical"],
    [/pipe|leak|tap|drain|plumb|water|bath/, "Plumbing"],
    [/wood|door|shelf|cabin|furnit|carpen|polish/, "Carpentry"],
    [/math|physics|tutor|teach|exam|class|chemistry/, "Tutoring"],
    [/paint|wall|color|texture/, "Painting"],
  ];
  for (const [re, cat] of rules) if (re.test(t)) return cat;
  return null;
};

const Dashboard = () => {
  const queryClient = useQueryClient();
  const { query, setQuery } = useSearch();
  const [view, setView] = useState<"cards" | "table">("cards");
  const [pulse, setPulse] = useState(false);
  const { data: jobs = [], isLoading } = useQuery({
    queryKey: ["dashboard-jobs", query],
    queryFn: () => api.getJobs(query),
    refetchInterval: 5000,
  });

  useEffect(() => {
    if (!isLoading) {
      setPulse(true);
      const timeout = setTimeout(() => setPulse(false), 800);
      return () => clearTimeout(timeout);
    }
  }, [isLoading, jobs.length]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter((j) =>
      [j.client, j.service, j.category, j.city, j.id, j.status].some((v) => v.toLowerCase().includes(q))
    );
  }, [jobs, query]);

  const stats = useMemo(() => {
    const list = jobs ?? [];
    return {
      total: list.length,
      completed: list.filter((j) => j.status === "completed").length,
      pending: list.filter((j) => j.status === "pending").length,
      revenue: list.filter((j) => j.status === "completed").reduce((a, b) => a + b.amount, 0),
    };
  }, [jobs]);

  return (
    <div className="min-h-screen bg-muted/30 transition-colors duration-300">
      <Navbar />

      <div className="container py-6 md:py-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 animate-fade-up">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-semibold mb-2">
              <span className={`h-2 w-2 rounded-full bg-success ${pulse ? "animate-ping" : ""}`} />
              Live • Auto-refreshing every 5s
            </div>
            <h1 className="text-2xl md:text-4xl font-bold">Worker Dashboard</h1>
            <p className="text-muted-foreground text-sm md:text-base">Real-time view of jobs, reviews, and earnings.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant={view === "cards" ? "trust" : "outline"} size="sm" onClick={() => setView("cards")}>
              <LayoutGrid className="h-4 w-4" /> Cards
            </Button>
            <Button variant={view === "table" ? "trust" : "outline"} size="sm" onClick={() => setView("table")}>
              <TableIcon className="h-4 w-4" /> Table
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {[
            { label: "Total Jobs", value: stats.total, icon: Briefcase, color: "text-primary", bg: "bg-primary/10" },
            { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "text-warning", bg: "bg-warning/10" },
            { label: "Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: IndianRupee, color: "text-secondary", bg: "bg-secondary/10" },
          ].map((s, i) => (
            <Card key={s.label} className="p-4 md:p-5 shadow-soft hover:shadow-card transition-all hover:-translate-y-0.5 animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs md:text-sm text-muted-foreground font-medium">{s.label}</span>
                <div className={`h-8 w-8 rounded-lg ${s.bg} ${s.color} flex items-center justify-center`}>
                  <s.icon className="h-4 w-4" />
                </div>
              </div>
            {isLoading ? <Skeleton className="h-7 w-20" /> : <div className="text-xl md:text-2xl font-bold">{s.value}</div>}
            </Card>
          ))}
        </div>

        {/* Search */}
        <div className="relative animate-fade-up">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter jobs by client, service, city, status..."
            className="h-11 pl-4"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
            >
              clear
            </button>
          )}
        </div>

        {/* Smart Suggestion */}
        <SmartSuggestionCard onAdd={(job) => {
          queryClient.setQueryData<Job[]>(["dashboard-jobs", query], (existing) => [job, ...(existing ?? [])]);
          toast.success("Job added", { description: `${job.service} • ${job.category}` });
        }} />

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Jobs */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Jobs
                <span className="text-sm font-normal text-muted-foreground">({filtered.length})</span>
              </h2>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <Card className="p-10 text-center text-muted-foreground animate-fade-in">
                No jobs match "<span className="font-semibold text-foreground">{query}</span>"
              </Card>
            ) : view === "cards" ? (
              <div className="grid sm:grid-cols-2 gap-3">
                {filtered.map((j, i) => (
                  <Card key={j.id} className="p-4 shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all animate-fade-up" style={{ animationDelay: `${Math.min(i, 6) * 0.04}s` }}>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{j.service}</p>
                        <p className="text-xs text-muted-foreground">{j.id} • {j.category}</p>
                      </div>
                      <StatusBadge s={j.status} />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="text-muted-foreground">
                        <p className="text-foreground font-medium">{j.client}</p>
                        <p className="text-xs">{j.city} • {timeAgo(j.createdAt)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">₹{j.amount.toLocaleString("en-IN")}</p>
                        {j.rating && (
                          <p className="text-xs flex items-center gap-0.5 justify-end text-warning">
                            <Star className="h-3 w-3 fill-warning" /> {j.rating}.0
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="overflow-hidden shadow-soft animate-fade-in">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Job</TableHead>
                      <TableHead className="hidden md:table-cell">Client</TableHead>
                      <TableHead className="hidden sm:table-cell">City</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((j) => (
                      <TableRow key={j.id} className="hover:bg-muted/50 transition-colors">
                        <TableCell>
                          <div className="font-medium">{j.service}</div>
                          <div className="text-xs text-muted-foreground">{j.category} • {timeAgo(j.createdAt)}</div>
                        </TableCell>
                        <TableCell className="hidden md:table-cell">{j.client}</TableCell>
                        <TableCell className="hidden sm:table-cell">{j.city}</TableCell>
                        <TableCell><StatusBadge s={j.status} /></TableCell>
                        <TableCell className="text-right font-semibold">₹{j.amount.toLocaleString("en-IN")}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            )}
          </div>

          {/* Activity Feed */}
          <div>
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Activity className={`h-5 w-5 text-secondary ${pulse ? "animate-pulse" : ""}`} />
              Recent Activity
            </h2>
            {isLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 w-full" />)}
              </div>
            ) : (
              <Card className="p-2 shadow-soft max-h-[600px] overflow-y-auto">
                <ul className="divide-y divide-border/60">
                  {jobs.slice(0, 10).map((j, idx) => (
                    <li key={j.id} className={`p-3 flex items-start gap-3 ${idx === 0 && pulse ? "animate-fade-up bg-primary/5" : ""} transition-colors rounded-md`}>
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${
                        j.status === "completed" ? "bg-success/15 text-success" :
                        j.status === "pending" ? "bg-warning/15 text-warning" : "bg-primary/15 text-primary"
                      }`}>
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{j.service}</p>
                        <p className="text-xs text-muted-foreground">{j.client} • {j.city}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{timeAgo(j.createdAt)}</p>
                      </div>
                      <StatusBadge s={j.status} />
                    </li>
                  ))}
                </ul>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SmartSuggestionCard = ({ onAdd }: { onAdd: (j: Job) => void }) => {
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const suggestion = useMemo(() => suggestCategory(text), [text]);
  const valid = text.trim().length >= 6 && !!suggestion;

  const submit = async () => {
    if (!valid || !suggestion) return;
    setSubmitting(true);
    try {
      const job = await api.addJob({
        service: text.trim(),
        category: suggestion,
        city: "Bengaluru",
        amount: 500 + Math.floor(Math.random() * 50) * 50,
      });
      onAdd(job);
      setText("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="p-4 md:p-5 shadow-soft border-primary/20 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <div className="h-9 w-9 rounded-lg bg-gradient-trust flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <p className="font-semibold text-sm">Smart Suggestion</p>
            <p className="text-xs text-muted-foreground hidden md:block">Describe a job — we'll suggest the category</p>
          </div>
        </div>
        <div className="flex-1 flex flex-col sm:flex-row gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. Fix kitchen tap leak"
            className="flex-1"
          />
          <div className="flex items-center gap-2">
            {suggestion ? (
              <Badge className="bg-secondary/15 text-secondary border-secondary/30 hover:bg-secondary/20 animate-scale-in">
                → {suggestion}
              </Badge>
            ) : text ? (
              <Badge variant="outline" className="text-muted-foreground">No match</Badge>
            ) : null}
            <Button variant="trust" size="sm" disabled={!valid || submitting} onClick={submit}>
              Add Job
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Dashboard;
