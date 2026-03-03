export const dynamic = "force-dynamic";

import { getSubscriptions } from "@/lib/actions/subscriptions";
import { SpendingChart } from "@/components/spending-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function AnalyticsPage() {
  const subs = await getSubscriptions();

  // Aggregate monthly spend by category (USD)
  const categoryTotals: Record<string, number> = {};
  for (const sub of subs) {
    const price = Number(sub.price);
    const monthly = sub.billingCycle === "yearly" ? price / 12 : price;
    categoryTotals[sub.category] = (categoryTotals[sub.category] ?? 0) + monthly;
  }

  const chartData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value: Math.round(value * 100) / 100,
  }));

  const totalMonthly = chartData.reduce((a, b) => a + b.value, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">支出分析</h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {chartData.map((item) => (
          <Card key={item.name}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-[var(--muted-foreground)]">
                {item.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">${item.value.toFixed(2)}</div>
              <p className="text-xs text-[var(--muted-foreground)]">
                占比 {totalMonthly > 0 ? ((item.value / totalMonthly) * 100).toFixed(1) : 0}%
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>月支出分类占比</CardTitle>
        </CardHeader>
        <CardContent>
          <SpendingChart data={chartData} />
        </CardContent>
      </Card>
    </div>
  );
}
