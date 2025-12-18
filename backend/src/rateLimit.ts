import { Request, Response, NextFunction } from "express";

const short = new Map<string, number[]>();
const long = new Map<string, number[]>();

export function rateLimit(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip ?? req.socket.remoteAddress ?? "unknown";
  const now = Date.now();

  const s = (short.get(ip) ?? []).filter(t => now - t < 10_000);
  const l = (long.get(ip) ?? []).filter(t => now - t < 60_000);

  if (s.length >= 5 || l.length >= 10) {
    return res.status(429).json({ error: "Rate limit exceeded" });
  }

  s.push(now);
  l.push(now);

  short.set(ip, s);
  long.set(ip, l);
  next();
}
