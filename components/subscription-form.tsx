"use client";

import { useTransition } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Subscription } from "@/lib/db/schema";
import { createSubscription } from "@/lib/actions/subscriptions";
import { useRouter } from "next/navigation";

const CATEGORIES = ["AI", "Design", "Dev", "Other"];
const CURRENCIES = ["USD", "CNY", "EUR", "GBP", "JPY"];

interface SubscriptionFormProps {
  defaultValues?: Partial<Subscription>;
  onSubmit?: (formData: FormData) => Promise<void>;
  onCancel?: () => void;
  redirectAfterSubmit?: string;
}

export function SubscriptionForm({
  defaultValues,
  onSubmit,
  onCancel,
  redirectAfterSubmit,
}: SubscriptionFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        await createSubscription(formData);
        if (redirectAfterSubmit) {
          router.push(redirectAfterSubmit);
        }
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">服务名称</Label>
          <Input
            id="name"
            name="name"
            placeholder="e.g. ChatGPT Plus"
            defaultValue={defaultValues?.name ?? ""}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">分类</Label>
          <select
            title="选择服务分类"
            id="category"
            name="category"
            defaultValue={defaultValues?.category ?? "AI"}
            className="flex h-9 w-full rounded-md border border-[var(--input)] bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)]"
            required
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">价格</Label>
          <Input
            id="price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            defaultValue={defaultValues?.price ?? ""}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="currency">货币</Label>
          <select
            title="选择服务货币"
            id="currency"
            name="currency"
            defaultValue={defaultValues?.currency ?? "USD"}
            className="flex h-9 w-full rounded-md border border-[var(--input)] bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)]"
          >
            {CURRENCIES.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="billingCycle">付款周期</Label>
          <select
            title="选择服务付款周期"
            id="billingCycle"
            name="billingCycle"
            defaultValue={defaultValues?.billingCycle ?? "monthly"}
            className="flex h-9 w-full rounded-md border border-[var(--input)] bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--ring)]"
            required
          >
            <option value="monthly">月付</option>
            <option value="yearly">年付</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="nextPaymentDate">下次付款日期</Label>
          <Input
            id="nextPaymentDate"
            name="nextPaymentDate"
            type="date"
            defaultValue={defaultValues?.nextPaymentDate ?? ""}
            required
          />
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "保存中..." : defaultValues?.id ? "更新订阅" : "添加订阅"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            取消
          </Button>
        )}
      </div>
    </form>
  );
}
