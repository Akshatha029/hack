import { Link, useParams } from "react-router-dom";
import { Star, MapPin, Clock, Briefcase, BadgeCheck, ShieldCheck, FileCheck, QrCode, Phone, MessageCircle, Award, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/Navbar";
import { ReputationMeter } from "@/components/ReputationMeter";
import { worker } from "@/data/worker";

const Profile = () => {
  useParams();
  const w = worker;

  const badgeColor = (c: string) =>
    c === "primary" ? "bg-primary/10 text-primary border-primary/20"
    : c === "success" ? "bg-success/10 text-success border-success/20"
    : "bg-warning/10 text-warning border-warning/20";

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />

      {/* HEADER */}
      <section className="relative overflow-hidden border-b border-border/60 bg-card">
        <div className="absolute inset-0 bg-gradient-soft" />
        <div className="absolute -top-20 right-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="container relative py-10 md:py-14">
          <div className="grid md:grid-cols-[auto_1fr_auto] gap-8 items-start">
            {/* Photo */}
            <div className="relative animate-scale-in">
              <div className="absolute -inset-1 bg-gradient-trust rounded-full blur opacity-40" />
              <img
                src={w.photo}
                alt={w.name}
                width={200}
                height={200}
                className="relative h-32 w-32 md:h-40 md:w-40 rounded-full object-cover border-4 border-card shadow-elevated"
              />
              <div className="absolute bottom-1 right-1 h-8 w-8 rounded-full bg-success border-4 border-card flex items-center justify-center">
                <BadgeCheck className="h-4 w-4 text-success-foreground" />
              </div>
            </div>

            {/* Info */}
            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold">{w.name}</h1>
                <Badge className="bg-success/10 text-success border-success/20 hover:bg-success/15">
                  <BadgeCheck className="h-3 w-3 mr-1" /> Verified
                </Badge>
              </div>
              <p className="text-lg text-muted-foreground font-medium">{w.profession}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{w.location}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{w.responseTime}</span>
                <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4" />{w.yearsExperience} years experience</span>
              </div>

              {/* Rating */}
              <div className="mt-5 flex items-end gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-gradient">{w.rating}</span>
                    <span className="text-muted-foreground text-sm">/ 5.0</span>
                  </div>
                  <div className="flex gap-0.5 mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                    ))}
                  </div>
                </div>
                <div className="pb-1 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{w.totalJobs}</span> jobs completed
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <Button variant="trust" asChild>
                  <Link to="/qr"><QrCode className="h-4 w-4" /> Generate Review QR</Link>
                </Button>
                <Button variant="outline"><Phone className="h-4 w-4" /> Contact</Button>
                <Button variant="outline"><MessageCircle className="h-4 w-4" /> Message</Button>
              </div>
            </div>

            {/* Reputation meter */}
            <div className="hidden lg:block">
              <ReputationMeter score={w.reputationScore} />
            </div>
          </div>
        </div>
      </section>

      <div className="container py-10 grid lg:grid-cols-3 gap-6">
        {/* MAIN COLUMN */}
        <div className="lg:col-span-2 space-y-6">
          {/* Verified badges */}
          <Card className="p-6 shadow-soft animate-fade-up">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-lg">Verified Badges</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {w.badges.map((b) => (
                <span key={b.name} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${badgeColor(b.color)}`}>
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {b.name}
                </span>
              ))}
            </div>
          </Card>

          {/* About */}
          <Card className="p-6 shadow-soft animate-fade-up">
            <h2 className="font-bold text-lg mb-3">About Me</h2>
            <p className="text-muted-foreground leading-relaxed">{w.about}</p>
          </Card>

          {/* Portfolio */}
          <Card className="p-6 shadow-soft animate-fade-up">
            <h2 className="font-bold text-lg mb-4">Portfolio Gallery</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {w.portfolio.map((p) => (
                <div key={p.caption} className="group rounded-xl overflow-hidden border border-border/60 bg-muted/30 hover:shadow-card transition-all">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.src} alt={p.caption} loading="lazy" width={768} height={576} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <p className="font-medium text-sm">{p.caption}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1"><Calendar className="h-3 w-3" />{p.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Job History */}
          <Card className="p-6 shadow-soft animate-fade-up">
            <h2 className="font-bold text-lg mb-4">Job History</h2>
            <div className="space-y-3">
              {w.jobs.map((j, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/40 hover:bg-muted/70 transition-colors">
                  <div className="h-10 w-10 rounded-lg bg-gradient-trust flex items-center justify-center shrink-0">
                    <Briefcase className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm">{j.client}</span>
                      <span className="text-xs text-muted-foreground">{j.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{j.desc}</p>
                    <div className="flex gap-0.5 mt-1.5">
                      {Array.from({ length: j.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3 w-3 fill-warning text-warning" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">
          <div className="lg:hidden">
            <ReputationMeter score={w.reputationScore} />
          </div>

          {/* Documents */}
          <Card className="p-6 shadow-soft animate-fade-up">
            <div className="flex items-center gap-2 mb-4">
              <FileCheck className="h-5 w-5 text-secondary" />
              <h2 className="font-bold text-lg">Certifications & Documents</h2>
            </div>
            <div className="space-y-3">
              {w.documents.map((d) => (
                <div key={d.name} className="flex items-start gap-3 p-3 rounded-lg bg-accent/40">
                  <Award className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.issuer}</p>
                  </div>
                  {d.verified && <BadgeCheck className="h-5 w-5 text-success shrink-0" />}
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5" /> All documents hash-verified on-chain
            </p>
          </Card>

          {/* QR CTA */}
          <Card className="p-6 bg-gradient-trust text-primary-foreground shadow-elevated animate-fade-up">
            <QrCode className="h-8 w-8 mb-3" />
            <h3 className="font-bold text-lg mb-1">Just finished a job?</h3>
            <p className="text-sm text-primary-foreground/90 mb-4">Generate a QR code so your client can leave a verified review.</p>
            <Button variant="hero" className="w-full" asChild>
              <Link to="/qr">Generate QR Code</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
