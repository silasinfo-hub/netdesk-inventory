import "dotenv/config";
import cors from "cors";
import express from "express";
import { z } from "zod";
import { PrismaClient, AssetStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();
const prisma = new PrismaClient();
const PORT = Number(process.env.PORT || 3333);
const JWT_SECRET = process.env.JWT_SECRET || "dev-secret";

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "netdesk-backend" });
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

app.post("/api/v1/auth/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Dados inválidos", details: parsed.error.flatten() });
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
  return res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  });
});

app.get("/api/v1/assets", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;

  const assets = await prisma.asset.findMany({
    where: {
      ...(status && Object.values(AssetStatus).includes(status as AssetStatus)
        ? { status: status as AssetStatus }
        : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { tag: { contains: search, mode: "insensitive" } },
              { serialNumber: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return res.json({ data: assets });
});

const createAssetSchema = z.object({
  tag: z.string().min(2),
  name: z.string().min(2),
  serialNumber: z.string().optional(),
  department: z.string().optional(),
  assignedTo: z.string().optional(),
  status: z.nativeEnum(AssetStatus).optional(),
});

app.post("/api/v1/assets", async (req, res) => {
  const parsed = createAssetSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Payload inválido", details: parsed.error.flatten() });
  }

  const asset = await prisma.asset.create({ data: parsed.data });
  return res.status(201).json({ data: asset });
});

app.listen(PORT, () => {
  console.log(`NetDesk API rodando em http://localhost:${PORT}`);
});
