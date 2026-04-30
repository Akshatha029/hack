import { Link } from "react-router-dom";
import { Search, Star, MapPin, BadgeCheck, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { worker } from "@/data/worker";
import { useSearch } from "@/components/SearchContext";
import { api } from "@/lib/api";

const Workers = () => {
  const { query: q, setQuery: setQ } = useSearch();
  const { data: filtered = [], isLoading } = useQuery({
    queryKey: ["workers", q],
    queryFn: () => api.getWorkers(q),
  });

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <div className="container py-10">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Verified Workers</h1>
          <p className="text-muted-foreground">Every worker below is identity-verified and rated by real clients.</p>
        </div>

        <div className="flex gap-2 mb-6 max-w-2xl">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, skill or city..."
              className="pl-10 h-11"
            />
          </div>
          <Button variant="outline" size="lg"><Filter className="h-4 w-4" /> Filters</Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading && <p className="text-sm text-muted-foreground">Loading workers...</p>}
          {filtered.map((w, i) => (
            <Link key={w.id + i} to={`/profile/${w.id}`}>
              <Card className="p-5 hover:shadow-card hover:-translate-y-1 transition-all border-border/60 group h-full animate-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="flex items-start gap-3 mb-4">
                  <div className="relative">
                    <img src={worker.photo} alt={w.name} width={56} height={56} loading="lazy" className="h-14 w-14 rounded-full object-cover border-2 border-card shadow-soft" />
                    <BadgeCheck className="absolute -bottom-0.5 -right-0.5 h-5 w-5 text-success bg-card rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate group-hover:text-primary transition-colors">{w.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{w.profession}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><MapPin className="h-3 w-3" />{w.location}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-border/60">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span className="font-semibold text-sm">{w.rating}</span>
                    <span className="text-xs text-muted-foreground">({w.totalJobs})</span>
                  </div>
                  <span className="text-xs font-semibold text-primary group-hover:underline">View profile →</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workers;
