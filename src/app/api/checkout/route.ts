import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const checkoutSchema = z.object({
  idempotencyKey: z.string().min(8).max(100),
  items: z.array(z.object({
    productId: z.string(),
    quantity: z.number().int().positive(),
  })).min(1),
  customer: z.object({
    name: z.string().min(3),
    email: z.string().email(),
    phone: z.string().min(8),
  }),
  address: z.object({
    region: z.string().min(2),
    province: z.string().optional(),
    commune: z.string().min(2),
    street: z.string().min(3),
    apartment: z.string().optional(),
    instructions: z.string().optional(),
  }),
  couponCode: z.string().optional(),
  paymentMethod: z.enum(["TRANSFER", "COD", "TEST"]),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Revisa los datos ingresados.", details: parsed.error.flatten() }, { status: 400 });
  }

  const existing = await prisma.order.findUnique({ where: { idempotencyKey: parsed.data.idempotencyKey } });
  if (existing) return NextResponse.json({ orderNumber: existing.number, status: existing.status, duplicate: true });

  const productIds = parsed.data.items.map((item) => item.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, status: "ACTIVE" },
  });
  if (products.length !== productIds.length) {
    return NextResponse.json({ error: "Uno o mas productos ya no estan disponibles." }, { status: 409 });
  }

  let subtotal = 0;
  const orderItems = parsed.data.items.map((item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) throw new Error("Producto no encontrado");
    if (item.quantity > product.stock) throw new Error(`Stock insuficiente para ${product.title}`);
    subtotal += product.price * item.quantity;
    return {
      productId: product.id,
      title: product.title,
      quantity: item.quantity,
      unitPrice: product.price,
      cost: product.cost,
    };
  });

  let discount = 0;
  if (parsed.data.couponCode) {
    const coupon = await prisma.coupon.findUnique({ where: { code: parsed.data.couponCode.toUpperCase(), active: true } });
    if (!coupon) return NextResponse.json({ error: "El cupon no es valido." }, { status: 400 });
    if (coupon.minimum > subtotal) return NextResponse.json({ error: `El minimo para este cupon es $${coupon.minimum}.` }, { status: 400 });
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) return NextResponse.json({ error: "El cupon ya alcanzo su limite." }, { status: 400 });
    const now = new Date();
    if ((coupon.startsAt && coupon.startsAt > now) || (coupon.endsAt && coupon.endsAt < now)) {
      return NextResponse.json({ error: "El cupon no esta disponible en este periodo." }, { status: 400 });
    }
    discount = coupon.type === "PERCENT" ? Math.round(subtotal * coupon.value / 100) : coupon.value;
  }

  const shippingCost = parsed.data.address.region.toLowerCase().includes("metropolitana") ? 4990 : 6990;
  const total = subtotal - discount + shippingCost;
  const number = `RO-${Date.now().toString().slice(-8)}`;

  try {
    const order = await prisma.$transaction(async (tx) => {
      const customer = await tx.customer.upsert({
        where: { email: parsed.data.customer.email.toLowerCase() },
        update: { name: parsed.data.customer.name, phone: parsed.data.customer.phone },
        create: { email: parsed.data.customer.email.toLowerCase(), name: parsed.data.customer.name, phone: parsed.data.customer.phone, isDemo: false },
      });
      const created = await tx.order.create({
        data: {
          number,
          idempotencyKey: parsed.data.idempotencyKey,
          customerId: customer.id,
          email: customer.email,
          name: parsed.data.customer.name,
          phone: parsed.data.customer.phone,
          shippingAddressJson: JSON.stringify(parsed.data.address),
          subtotal,
          shippingCost,
          discount,
          total,
          status: "PENDING",
          paymentStatus: "PENDING",
          fulfillmentStatus: "UNFULFILLED",
          isDemo: parsed.data.paymentMethod === "TEST",
          items: { create: orderItems },
        },
      });
      await tx.payment.create({
        data: {
          orderId: created.id,
          provider: parsed.data.paymentMethod === "TEST" ? "PRUEBA" : parsed.data.paymentMethod,
          status: "PENDING",
          amount: total,
          currency: "CLP",
        },
      });
      for (const item of orderItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }
      if (parsed.data.couponCode) {
        await tx.coupon.update({ where: { code: parsed.data.couponCode.toUpperCase() }, data: { usedCount: { increment: 1 } } });
      }
      return created;
    });
    return NextResponse.json({ orderNumber: order.number, status: order.status, duplicate: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : "No fue posible crear el pedido.";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
