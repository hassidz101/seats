import express, { Request, Response } from "express";
import cors from "cors";
import { mockUsers } from "./mockUsers";
import { LRUCache } from "./cache";
import { enqueue } from "./queue";
import { rateLimit } from "./rateLimit";

const app = express();
app.use(cors());
app.use(express.json());
app.use(rateLimit);

const cache = new LRUCache<any>(60_000);
const timings: number[] = [];

setInterval(() => cache.cleanupExpired(), 10_000);

app.get("/", (_: Request, res: Response) => {
  res.send("API running");
});

app.get("/users/:id", async (req: Request, res: Response) => {
  const start = Date.now();
  const id = req.params.id;

  const cached = cache.get(id);
  if (cached) {
    timings.push(Date.now() - start);
    return res.json(cached);
  }

  const user = await enqueue(async () => {
    await new Promise(r => setTimeout(r, 200));
    return mockUsers[Number(id)] ?? null;
  });

  if (!user) return res.status(404).json({ error: "Not found" });

  cache.set(id, user);
  timings.push(Date.now() - start);
  res.json(user);
});

app.get("/cache-status", (_: Request, res: Response) => {
  const avg = timings.reduce((a, b) => a + b, 0) / (timings.length || 1);
  res.json({
    size: cache.size(),
    hits: cache.hits,
    misses: cache.misses,
    avgResponseTime: avg
  });
});

app.delete("/cache", (_: Request, res: Response) => {
  cache.clear();
  res.json({ message: "Cache cleared" });
});

app.listen(3000, () => console.log("Backend running on :3000"));
