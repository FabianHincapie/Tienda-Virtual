import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireAuth } from "../middlewares/auth.js";

const router = Router();

router.post("/", requireAuth, async (req, res) => {
  const schema = z.object({
    items: z.array(z.object({ productId: z.string(), qty: z.number().int().min(1) })).min(1),
  });

  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);

  const ids = parsed.data.items.map((i) => i.productId);
  const products = await prisma.product.findMany({ where: { id: { in: ids } } });
  const map = new Map(products.map((p) => [p.id, p]));

  // validar
  for (const it of parsed.data.items) {
    const p = map.get(it.productId);
    if (!p) return res.status(400).json({ message: "Producto inválido" });
    if (p.stock < it.qty) return res.status(400).json({ message: `Stock insuficiente: ${p.title}` });
  }

  const total = parsed.data.items.reduce((sum, it) => sum + map.get(it.productId).price * it.qty, 0);

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        userId: req.user.id,
        total,
        items: {
          create: parsed.data.items.map((it) => ({
            productId: it.productId,
            qty: it.qty,
            price: map.get(it.productId).price,
          })),
        },
      },
      include: { items: true },
    });

    for (const it of parsed.data.items) {
      await tx.product.update({
        where: { id: it.productId },
        data: { stock: { decrement: it.qty } },
      });
    }

    return created;
  });

  res.status(201).json(order);
});

router.get("/me", requireAuth, async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(orders);
});

export default router;
