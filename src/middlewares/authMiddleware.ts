import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers["authorization"] as string | undefined;
  if (!auth) return res.status(401).json({ error: "Unauthorized" });
  const parts = auth.split(" ");
  if (parts.length !== 2) return res.status(401).json({ error: "Unauthorized" });
  const token = parts[1];
  try {
    const payload: any = jwt.verify(token, JWT_SECRET);
    (req as any).userId = payload.sub;
    (req as any).role = payload.role;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if ((req as any).role !== "admin") return res.status(403).json({ error: "Forbidden" });
  next();
}
