export const dynamic = "force-dynamic";

import { getSubscriptions } from "@/lib/actions/subscriptions";
import { getUsdToCnyRate } from "@/lib/exchange-rate";
import { StatsCard } from "@/components/stats-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus, DollarSign, TrendingUp, Banknote, CalendarClock } from "lucide-react";

function getMonthlyAmount(price: number, cycle: string, currency: string, rates: Record<string, number>): number {
  // convert to USD first
  const toUsd = currency === "USD" ? 1 : 1 / (rates[currency] ?? 1);
  const usdPrice = price * toUsd;
  return cycle === "yearly" ? usdPrice / 12 : usdPrice;
}

export default async function DashboardPage() {
  const [subs, cnyRate] = await Promise.all([
    getSubscriptions(),
    getUsdToCnyRate(),
  ]);

  // Build a simple rates map for conversion (all relative to USD)
  // We only handle USD-priced subs for simplicity; others treated as USD
  const totalMonthlyUSD = subs.reduce((acc, sub) => {
    const price = Number(sub.price);
    const monthly = sub.billingCycle === "yearly" ? price / 12 : price;
    return acc + monthly;
  }, 0);

  const totalYearlyUSD = totalMonthlyUSD * 12;
  const totalMonthlyCNY = totalMonthlyUSD * cnyRate;

  const now = new Date();
  const in7days = new Date();
  in7days.setDate(now.getDate() + 7);

  const upcoming = subs.filter((sub) => {
    const payDate = new Date(sub.nextPaymentDate);
    return payDate >= now && payDate <= in7days;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">仪表盘</h1>
        <Button asChild size="sm">
          <Link href="/subs/new">
            <Plus className="h-4 w-4 mr-1" />
            添加订阅
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-3">
        <StatsCard
          title="月总支出"
          value={`$${totalMonthlyUSD.toFixed(2)}`}
          description="所有订阅月均费用"
          icon={<DollarSign className="h-4 w-4" />}
        />
        <StatsCard
          title="年总支出"
          value={`$${totalYearlyUSD.toFixed(2)}`}
          description="按月费折算年支出"
          icon={<TrendingUp className="h-4 w-4" />}
        />
        <StatsCard
          title="CNY 等值"
          value={`¥${totalMonthlyCNY.toFixed(0)}`}
          description={`汇率 1 USD ≈ ${cnyRate.toFixed(2)} CNY`}
          icon={<Banknote className="h-4 w-4" />}
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-2 pb-3">
          <CalendarClock className="h-4 w-4 text-[var(--muted-foreground)]" />
          <CardTitle className="text-base">7 天内即将到期</CardTitle>
        </CardHeader>
        <CardContent>
          {upcoming.length === 0 ? (
            <p className="text-sm text-[var(--muted-foreground)]">近 7 天内无到期订阅</p>
          ) : (
            <ul className="space-y-2">
              {upcoming.map((sub) => (
                <li
                  key={sub.id}
                  className="flex items-center justify-between rounded-lg border border-[var(--border)] px-4 py-2"
                >
                  <div className="flex items-center gap-3">
                    <Badge variant={sub.category as "AI" | "Design" | "Dev" | "Other"}>
                      {sub.category}
                    </Badge>
                    <span className="font-medium text-sm">{sub.name}</span>
                  </div>
                  <div className="text-sm text-[var(--muted-foreground)]">
                    {sub.nextPaymentDate} · {sub.currency} {Number(sub.price).toFixed(2)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
