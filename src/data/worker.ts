import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import profile from "@/assets/ramesh-profile.jpg";

export const worker = {
  id: "ramesh-kumar",
  name: "Ramesh Kumar",
  profession: "Certified Electrician",
  location: "Indiranagar, Bengaluru",
  photo: profile,
  rating: 4.9,
  totalJobs: 47,
  yearsExperience: 12,
  responseTime: "Within 30 min",
  reputationScore: 96,
  about:
    "Licensed electrician with 12+ years of experience in residential and commercial wiring, inverter installation, and smart-home setups. ITI certified and police verified. I take pride in clean, safe work and on-time delivery.",
  badges: [
    { name: "DigiLocker Verified", color: "primary" as const },
    { name: "Police Verified", color: "success" as const },
    { name: "ITI Certified", color: "primary" as const },
    { name: "Aadhaar Verified", color: "success" as const },
    { name: "Top Rated 2025", color: "warning" as const },
  ],
  portfolio: [
    { src: work1, caption: "Distribution panel rewiring", date: "Mar 2026" },
    { src: work2, caption: "Living room lighting setup", date: "Feb 2026" },
    { src: work3, caption: "5kVA inverter installation", date: "Jan 2026" },
    { src: work4, caption: "Decorative facade lighting", date: "Dec 2025" },
  ],
  jobs: [
    { client: "Verified Client • Whitefield", date: "12 Apr 2026", desc: "Full-house rewiring for 3BHK apartment", rating: 5 },
    { client: "Verified Client • HSR Layout", date: "28 Mar 2026", desc: "Inverter + battery installation", rating: 5 },
    { client: "Verified Client • Koramangala", date: "15 Mar 2026", desc: "Modular switchboard upgrade", rating: 5 },
    { client: "Verified Client • Indiranagar", date: "02 Mar 2026", desc: "Ceiling fans & LED panel installation", rating: 4 },
    { client: "Verified Client • Marathahalli", date: "20 Feb 2026", desc: "Emergency short-circuit repair", rating: 5 },
  ],
  documents: [
    { name: "ITI Electrician Diploma", issuer: "NCVT, Govt. of India", verified: true },
    { name: "Police Verification Certificate", issuer: "Karnataka Police", verified: true },
    { name: "Aadhaar Card", issuer: "UIDAI via DigiLocker", verified: true },
    { name: "Electrical Contractor License", issuer: "KEB Karnataka", verified: true },
  ],
};
