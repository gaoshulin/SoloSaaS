"use server";

import { db } from "@/lib/db";
import { subscriptions } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

async function getUserId(): Promise<string> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    throw new Error("未登录");
  }
  return userId;
}

export async function getSubscriptions(category?: string) {
  const userId = await getUserId();
  if (category && category !== "All") {
    return db
      .select()
      .from(subscriptions)
      .where(
        and(
          eq(subscriptions.userId, userId),
          eq(subscriptions.category, category)
        )
      )
      .orderBy(subscriptions.nextPaymentDate);
  }
  return db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, userId))
    .orderBy(subscriptions.nextPaymentDate);
}

export async function createSubscription(formData: FormData) {
  const userId = await getUserId();

  await db.insert(subscriptions).values({
    userId,
    name: formData.get("name") as string,
    price: formData.get("price") as string,
    currency: (formData.get("currency") as string) || "USD",
    billingCycle: formData.get("billingCycle") as string,
    nextPaymentDate: formData.get("nextPaymentDate") as string,
    category: formData.get("category") as string,
  });

  revalidatePath("/subs");
  revalidatePath("/");
  revalidatePath("/analytics");
}

export async function updateSubscription(id: number, formData: FormData) {
  const userId = await getUserId();

  await db
    .update(subscriptions)
    .set({
      name: formData.get("name") as string,
      price: formData.get("price") as string,
      currency: (formData.get("currency") as string) || "USD",
      billingCycle: formData.get("billingCycle") as string,
      nextPaymentDate: formData.get("nextPaymentDate") as string,
      category: formData.get("category") as string,
    })
    .where(and(eq(subscriptions.id, id), eq(subscriptions.userId, userId)));

  revalidatePath("/subs");
  revalidatePath("/");
  revalidatePath("/analytics");
}

export async function deleteSubscription(id: number) {
  const userId = await getUserId();

  await db
    .delete(subscriptions)
    .where(and(eq(subscriptions.id, id), eq(subscriptions.userId, userId)));

  revalidatePath("/subs");
  revalidatePath("/");
  revalidatePath("/analytics");
}
