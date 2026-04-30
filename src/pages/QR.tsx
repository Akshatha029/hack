import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { ShieldCheck, ArrowLeft, Download, Share2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navbar } from "@/components/Navbar";
import { worker } from "@/data/worker";

const QR = () => {
  const reviewUrl = `${window.location.origin}/review/${worker.id}`;

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />

      <div className="container py-12 max-w-3xl">
        <Link to={`/profile/${worker.id}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to profile
        </Link>

        <Card className="p-8 md:p-12 shadow-elevated text-center animate-scale-in overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-soft" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-xs font-semibold mb-4">
              <Sparkles className="h-3.5 w-3.5" /> Tamper-proof review link
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Leave a Verified Review for
            </h1>
            <p className="text-gradient text-2xl md:text-3xl font-bold mb-8">{worker.name}</p>

            <div className="relative inline-block">
              <div className="absolute -inset-3 bg-gradient-hero opacity-20 blur-2xl rounded-3xl" />
              <div className="relative p-6 bg-card rounded-3xl border-4 border-primary/10 shadow-elevated">
                <QRCodeSVG
                  value={reviewUrl}
                  size={240}
                  bgColor="transparent"
                  fgColor="hsl(217 91% 25%)"
                  level="H"
                  marginSize={0}
                  imageSettings={{
                    src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231e40af'><path d='M9 12l2 2 4-4M12 2a10 10 0 100 20 10 10 0 000-20z'/></svg>",
                    height: 36,
                    width: 36,
                    excavate: true,
                  }}
                />
              </div>
            </div>

            <p className="mt-6 text-sm text-muted-foreground max-w-md mx-auto">
              Ask your client to scan this QR with any phone camera. Reviews are only accepted from people who scanned this code on-site.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button variant="trust"><Download className="h-4 w-4" /> Download QR</Button>
              <Button variant="outline"><Share2 className="h-4 w-4" /> Share via WhatsApp</Button>
            </div>

            <div className="mt-8 grid sm:grid-cols-3 gap-3 text-left">
              {[
                { title: "On-site only", desc: "QR generated per job, valid 24h" },
                { title: "One review per scan", desc: "No fakes, no spam, ever" },
                { title: "Hashed on-chain", desc: "Review immutably anchored" },
              ].map((b) => (
                <div key={b.title} className="p-3 rounded-xl bg-card border border-border/60">
                  <div className="flex items-center gap-1.5 font-semibold text-sm mb-0.5">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    {b.title}
                  </div>
                  <p className="text-xs text-muted-foreground">{b.desc}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Demo: <Link to={`/review/${worker.id}`} className="text-primary underline underline-offset-2">open the review page directly</Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default QR;
