import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { URL } from "node:url";

const PORT = Number(process.env.PORT ?? 4000);

const __dirname = dirname(fileURLToPath(import.meta.url));
const joinRequestsFile = join(__dirname, "data", "worker_join_requests.json");

const readJoinRequests = () => {
  try {
    if (!existsSync(joinRequestsFile)) return [];
    const raw = readFileSync(joinRequestsFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writeJoinRequests = (rows) => {
  const dir = dirname(joinRequestsFile);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(joinRequestsFile, JSON.stringify(rows, null, 2), "utf8");
};

const workers = [
  {
    id: "ramesh-kumar",
    name: "Ramesh Kumar",
    profession: "Certified Electrician",
    location: "Indiranagar, Bengaluru",
    rating: 4.9,
    totalJobs: 47,
    yearsExperience: 12,
    responseTime: "Within 30 min",
    reputationScore: 96,
    about:
      "Licensed electrician with 12+ years of experience in residential and commercial wiring, inverter installation, and smart-home setups.",
  },
  { id: "priya-sharma", name: "Priya Sharma", profession: "Math & Physics Tutor", location: "Powai, Mumbai", rating: 4.8, totalJobs: 32, yearsExperience: 8, responseTime: "Within 2 hours", reputationScore: 91, about: "Experienced tutor focused on exam prep and concept clarity." },
  { id: "arjun-mehta", name: "Arjun Mehta", profession: "Plumber", location: "Saket, Delhi", rating: 4.7, totalJobs: 58, yearsExperience: 10, responseTime: "Within 45 min", reputationScore: 90, about: "Residential and commercial plumbing specialist." },
  { id: "salim-khan", name: "Salim Khan", profession: "Carpenter", location: "Anna Nagar, Chennai", rating: 4.9, totalJobs: 71, yearsExperience: 14, responseTime: "Within 1 hour", reputationScore: 94, about: "Custom furniture and home repairs." },
];

const dashboardJobs = Array.from({ length: 8 }, (_, i) => ({
  id: `JOB-${1000 + i}`,
  client: ["Aarav P.", "Diya R.", "Vikram S.", "Neha K."][i % 4],
  service: ["Wiring repair", "Leak repair", "Door fitting", "Math session"][i % 4],
  category: ["Electrical", "Plumbing", "Carpentry", "Tutoring"][i % 4],
  city: ["Bengaluru", "Mumbai", "Delhi", "Chennai"][i % 4],
  amount: 600 + i * 100,
  status: i % 3 === 0 ? "completed" : i % 3 === 1 ? "in-progress" : "pending",
  rating: i % 3 === 0 ? 5 : undefined,
  createdAt: Date.now() - i * 1000 * 60 * 7,
}));

const reviews = [];

const json = (res, status, payload) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(JSON.stringify(payload));
};

const parseBody = async (req) =>
  new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });

createServer(async (req, res) => {
  if (!req.url) return json(res, 400, { error: "Missing URL" });
  if (req.method === "OPTIONS") return json(res, 204, {});

  const url = new URL(req.url, `http://localhost:${PORT}`);
  const { pathname, searchParams } = url;

  try {
    if (req.method === "GET" && pathname === "/") {
      return json(res, 200, {
        ok: true,
        message: "Backend API is running",
        docs: {
          health: "/api/health",
          workers: "/api/workers",
          workerById: "/api/workers/:id",
          jobs: "/api/dashboard/jobs",
          createReview: "/api/reviews",
          joinRequests: "/api/join-requests",
        },
      });
    }

    if (req.method === "GET" && pathname === "/health") {
      return json(res, 200, { ok: true });
    }

    if (req.method === "GET" && pathname === "/api/health") {
      return json(res, 200, { ok: true });
    }

    if (req.method === "GET" && pathname === "/api/workers") {
      const q = (searchParams.get("q") ?? "").toLowerCase().trim();
      const list =
        q.length === 0
          ? workers
          : workers.filter((w) =>
              [w.name, w.profession, w.location].some((v) => v.toLowerCase().includes(q)),
            );
      return json(res, 200, { data: list });
    }

    if (req.method === "GET" && pathname.startsWith("/api/workers/")) {
      const id = pathname.split("/").pop();
      const worker = workers.find((w) => w.id === id);
      if (!worker) return json(res, 404, { error: "Worker not found" });
      return json(res, 200, { data: worker });
    }

    if (req.method === "GET" && pathname === "/api/dashboard/jobs") {
      const q = (searchParams.get("q") ?? "").toLowerCase().trim();
      const data =
        q.length === 0
          ? dashboardJobs
          : dashboardJobs.filter((j) =>
              [j.client, j.service, j.category, j.city, j.id, j.status].some((v) =>
                String(v).toLowerCase().includes(q),
              ),
            );
      return json(res, 200, { data });
    }

    if (req.method === "POST" && pathname === "/api/dashboard/jobs") {
      const body = await parseBody(req);
      const next = {
        id: `JOB-${1000 + dashboardJobs.length + 1}`,
        client: "You",
        status: "pending",
        createdAt: Date.now(),
        ...body,
      };
      dashboardJobs.unshift(next);
      return json(res, 201, { data: next });
    }

    if (req.method === "POST" && pathname === "/api/reviews") {
      const body = await parseBody(req);
      if (!body.workerId || !body.text || !body.rating) {
        return json(res, 400, { error: "workerId, rating, and text are required" });
      }
      const review = {
        id: `REV-${Date.now()}`,
        workerId: body.workerId,
        rating: Number(body.rating),
        text: String(body.text),
        createdAt: Date.now(),
        hash: `0x${Math.random().toString(16).slice(2, 10)}…${Math.random().toString(16).slice(2, 6)}`,
      };
      reviews.unshift(review);
      return json(res, 201, { data: review });
    }

    if (req.method === "GET" && pathname.startsWith("/api/reviews/")) {
      const workerId = pathname.split("/").pop();
      return json(res, 200, { data: reviews.filter((r) => r.workerId === workerId) });
    }

    if (req.method === "GET" && pathname.startsWith("/api/qr/")) {
      const workerId = pathname.split("/").pop();
      return json(res, 200, {
        data: {
          workerId,
          token: `${workerId}-${Date.now()}`,
          reviewPath: `/review/${workerId}`,
          expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        },
      });
    }

    if (req.method === "GET" && pathname === "/api/join-requests") {
      return json(res, 200, { data: readJoinRequests() });
    }

    if (req.method === "POST" && pathname === "/api/join-requests") {
      const body = await parseBody(req);
      const full_name = String(body.full_name ?? "").trim();
      const phone = String(body.phone ?? "").trim();
      const city = String(body.city ?? "").trim();
      const profession = String(body.profession ?? "").trim();
      const about = String(body.about ?? "").trim();
      const experience_years = Number(body.experience_years);

      if (!full_name || !phone || !city || !profession || !about) {
        return json(res, 400, { error: "full_name, phone, city, profession, and about are required" });
      }
      if (!Number.isFinite(experience_years) || experience_years < 0) {
        return json(res, 400, { error: "experience_years must be a number >= 0" });
      }

      const row = {
        id: `JR-${Date.now()}`,
        created_at: Date.now(),
        full_name,
        phone,
        city,
        profession,
        experience_years,
        about,
      };
      const rows = readJoinRequests();
      rows.unshift(row);
      writeJoinRequests(rows);
      return json(res, 201, { data: row });
    }

    return json(res, 404, { error: "Route not found" });
  } catch (error) {
    return json(res, 500, { error: error instanceof Error ? error.message : "Server error" });
  }
}).listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
