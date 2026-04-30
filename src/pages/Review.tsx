import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, ShieldCheck, Camera, CheckCircle2, ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { worker } from "@/data/worker";
import { api } from "@/lib/api";

const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating").max(5),
  text: z.string().trim().min(20, "Please write at least 20 characters").max(500, "Keep it under 500 characters"),
});

const suggestCategory = (t: string): string | null => {
  const s = t.toLowerCase();
  if (!s.trim()) return null;
  if (/wir|switch|invert|fan|light|electric|power|plug|short/.test(s)) return "Electrical";
  if (/pipe|leak|tap|drain|plumb|water|bath/.test(s)) return "Plumbing";
  if (/wood|door|shelf|cabin|furnit|carpen|polish/.test(s)) return "Carpentry";
  if (/clean|tidy|neat/.test(s)) return "Cleanliness";
  if (/time|punctual|fast|quick|on-time/.test(s)) return "Punctuality";
  if (/price|cost|cheap|fair|expens/.test(s)) return "Pricing";
  return "General";
};

const Review = () => {
  const { id } = useParams();
  const workerId = id ?? worker.id;
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hash, setHash] = useState("0x9f3c…a7e2");

  const result = useMemo(() => reviewSchema.safeParse({ rating, text }), [rating, text]);
  const errors = !result.success ? result.error.flatten().fieldErrors : {};
  const isValid = result.success;
  const suggestion = useMemo(() => suggestCategory(text), [text]);
  const charCount = text.trim().length;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    setSubmitting(true);
    const loadingId = toast.loading("Anchoring review on-chain…");
    try {
      const review = await api.submitReview({ workerId, rating, text });
      setSubmitting(false);
      setSubmitted(true);
      setHash(review.hash);
      toast.success("Review verified ✓", { id: loadingId, description: `Hash ${review.hash} anchored` });
    } catch {
      setSubmitting(false);
      toast.error("Could not submit review", { id: loadingId, description: "Make sure backend is running on port 4000." });
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 transition-colors duration-300">
      <Navbar />
      <div className="container py-10 max-w-2xl">
        <Link to={`/profile/${workerId}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to profile
        </Link>

        {!submitted ? (
          <Card className="p-6 md:p-8 shadow-elevated animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-semibold mb-4">
              <ShieldCheck className="h-3.5 w-3.5" /> Verified scan • Bengaluru • just now
            </div>

            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/60">
              <img src={worker.photo} alt={worker.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover border-2 border-card shadow-soft" />
              <div>
                <p className="text-xs text-muted-foreground">You're reviewing</p>
                <h1 className="text-xl font-bold">{worker.name}</h1>
                <p className="text-sm text-muted-foreground">{worker.profession}</p>
              </div>
            </div>

            <form onSubmit={submit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">How was the work?</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() => { setRating(i); setTouched(true); }}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(0)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star className={`h-9 w-9 transition-colors ${(hover || rating) >= i ? "fill-warning text-warning" : "text-muted"}`} />
                    </button>
                  ))}
                </div>
                {touched && errors.rating && (
                  <p className="text-xs text-destructive mt-1.5 animate-fade-in">{errors.rating[0]}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold">Tell others about your experience</label>
                  <span className={`text-xs ${charCount > 500 ? "text-destructive" : "text-muted-foreground"}`}>{charCount}/500</span>
                </div>
                <Textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onBlur={() => setTouched(true)}
                  placeholder="Was the work clean, on-time, fairly priced?"
                  rows={5}
                  className={touched && errors.text ? "border-destructive focus-visible:ring-destructive" : ""}
                />
                {touched && errors.text && (
                  <p className="text-xs text-destructive mt-1.5 animate-fade-in">{errors.text[0]}</p>
                )}
                {suggestion && text.trim().length > 5 && (
                  <div className="mt-2 flex items-center gap-2 animate-fade-in">
                    <Sparkles className="h-3.5 w-3.5 text-secondary" />
                    <span className="text-xs text-muted-foreground">Suggested category:</span>
                    <Badge className="bg-secondary/15 text-secondary border-secondary/30 hover:bg-secondary/20">{suggestion}</Badge>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Add a photo (optional)</label>
                <button type="button" className="w-full h-28 rounded-xl border-2 border-dashed border-border hover:border-primary/40 hover:bg-muted/40 transition-colors flex flex-col items-center justify-center text-muted-foreground gap-1">
                  <Camera className="h-6 w-6" />
                  <span className="text-sm">Tap to upload</span>
                </button>
              </div>

              <Button type="submit" variant="trust" size="lg" className="w-full" disabled={!isValid || submitting}>
                {submitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                ) : (
                  "Submit Verified Review"
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Your review will be cryptographically hashed and anchored on-chain
              </p>
            </form>
          </Card>
        ) : (
          <Card className="p-10 md:p-14 shadow-elevated text-center animate-scale-in">
            <div className="relative inline-flex">
              <div className="absolute inset-0 rounded-full animate-pulse-ring" />
              <div className="relative h-20 w-20 rounded-full bg-gradient-growth flex items-center justify-center shadow-glow">
                <CheckCircle2 className="h-10 w-10 text-secondary-foreground" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mt-6 mb-2">Review verified ✓</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Your review was accepted because the QR code was scanned on-site. It's now part of {worker.name}'s portable reputation — forever.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-xs font-mono">
              <ShieldCheck className="h-3.5 w-3.5" />
              hash: {hash}
            </div>
            <div className="mt-8">
              <Button variant="trust" asChild>
                <Link to={`/profile/${workerId}`}>Back to {worker.name.split(" ")[0]}'s profile</Link>
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Review;
