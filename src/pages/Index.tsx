import { Link } from "react-router-dom";
import { ShieldCheck, QrCode, Star, FileCheck, Sparkles, ArrowRight, Users, Briefcase, BadgeCheck, Lock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import heroImg from "@/assets/hero-workers.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-soft" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />

        <div className="container relative grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-semibold mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              India's first portable reputation platform
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] mb-6">
              Your Skills, <span className="text-gradient">Verified.</span><br />
              Your Reputation, <span className="text-gradient">Portable.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              TrustGig gives gig workers a verified professional identity that travels with them — so clients hire with confidence and workers earn what they deserve.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="trust" size="lg" asChild>
                <Link to="/join">
                  Join as Worker <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="hero" size="lg" asChild>
                <Link to="/workers">Hire with Confidence</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-secondary" /> DigiLocker</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Police Verified</div>
              <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-secondary" /> Blockchain Hashed</div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="absolute -inset-4 bg-gradient-hero opacity-20 blur-3xl rounded-full" />
            <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-border/50">
              <img src={heroImg} alt="Verified Indian gig workers" width={1280} height={896} className="w-full h-auto" />
            </div>
            {/* floating cards */}
            <Card className="absolute -left-4 md:-left-8 top-8 p-3 shadow-elevated animate-float bg-card/95 backdrop-blur">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-success/10 flex items-center justify-center">
                  <Star className="h-4 w-4 text-success fill-success" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Avg Rating</div>
                  <div className="font-bold text-sm">4.9 / 5.0</div>
                </div>
              </div>
            </Card>
            <Card className="absolute -right-2 md:-right-6 bottom-10 p-3 shadow-elevated animate-float bg-card/95 backdrop-blur" style={{ animationDelay: "1s" }}>
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                  <BadgeCheck className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Verified Workers</div>
                  <div className="font-bold text-sm">12,400+</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="container py-8">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">Trusted verifications powered by</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: FileCheck, label: "DigiLocker" },
              { icon: ShieldCheck, label: "Police Verification" },
              { icon: Lock, label: "Blockchain Hashed" },
              { icon: BadgeCheck, label: "Aadhaar e-KYC" },
            ].map((b) => (
              <div key={b.label} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-card border border-border/60 shadow-soft">
                <b.icon className="h-5 w-5 text-primary" />
                <span className="font-semibold text-sm">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO AUDIENCES */}
      <section id="clients" className="container py-20 md:py-28">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for both sides of trust</h2>
          <p className="text-muted-foreground text-lg">Whether you're hiring or getting hired, TrustGig makes the relationship transparent and fair.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-8 border-2 hover:border-primary/40 hover:shadow-card transition-all group">
            <div className="h-12 w-12 rounded-xl bg-gradient-trust flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Briefcase className="h-6 w-6 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3">For Gig Workers</h3>
            <p className="text-muted-foreground mb-5">Build a reputation that follows you across platforms. Show clients you're verified, skilled, and reliable.</p>
            <ul className="space-y-2.5 mb-6">
              {["Verified profile with DigiLocker", "QR-code reviews you actually own", "Portable across any hiring platform", "Skill badges and job history"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <BadgeCheck className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button variant="trust" asChild>
              <Link to="/profile/ramesh-kumar">See sample profile <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </Card>

          <Card className="p-8 border-2 hover:border-secondary/40 hover:shadow-card transition-all group">
            <div className="h-12 w-12 rounded-xl bg-gradient-growth flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Users className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-3">For Clients</h3>
            <p className="text-muted-foreground mb-5">Hire with zero guesswork. Every worker is identity-verified and every review is QR-confirmed.</p>
            <ul className="space-y-2.5 mb-6">
              {["Browse only verified workers", "Read reviews from real, on-site clients", "See full job history and certifications", "Leave a review by scanning a QR"].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <BadgeCheck className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button variant="growth" asChild>
              <Link to="/workers">Browse workers <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </Card>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How TrustGig works</h2>
            <p className="text-muted-foreground text-lg">Three steps to a reputation that can never be faked.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: "1. Get Verified", desc: "Workers verify identity, address, and skills via DigiLocker and police records — once." },
              { icon: QrCode, title: "2. Get Reviewed", desc: "After every job, the client scans the worker's QR code to leave a tamper-proof review." },
              { icon: Zap, title: "3. Get Hired Faster", desc: "Reputation builds over time and travels everywhere — your profile, WhatsApp, even a sticker." },
            ].map((s, i) => (
              <Card key={s.title} className="p-7 text-center bg-card border-border/60 shadow-soft hover:shadow-card transition-all animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="mx-auto h-14 w-14 rounded-2xl bg-gradient-trust flex items-center justify-center mb-5 shadow-glow">
                  <s.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 md:p-16 text-center shadow-elevated">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.2),_transparent)]" />
          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">Reputation is the new resume.</h2>
            <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">Join 12,400+ verified gig workers across India. Free to start, owned by you, forever.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <Link to="/profile/ramesh-kumar">Create your profile</Link>
              </Button>
              <Button variant="ghost" size="lg" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild>
                <Link to="/workers">Hire someone today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border/60 py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>© 2026 TrustGig. Built with trust in India.</span>
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
