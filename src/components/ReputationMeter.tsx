interface Props { score: number }

export const ReputationMeter = ({ score }: Props) => {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-soft min-w-[200px]">
      <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold text-center mb-3">
        Portable Reputation
      </p>
      <div className="relative h-32 w-32 mx-auto">
        <svg className="transform -rotate-90" width="128" height="128" viewBox="0 0 128 128">
          <defs>
            <linearGradient id="repGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--secondary))" />
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
          <circle
            cx="64" cy="64" r={radius}
            fill="none"
            stroke="url(#repGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1s ease-out" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-gradient">{score}</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Excellent</span>
        </div>
      </div>
      <p className="text-xs text-muted-foreground text-center mt-2">Top 5% in your region</p>
    </div>
  );
};
