export const dynamic = "force-dynamic";

import { getSubscriptions } from "@/lib/actions/subscriptions";
import { SubscriptionTable } from "@/components/subscription-table";
import { CategoryFilter } from "@/components/category-filter";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Suspense } from "react";

interface SubsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function SubsPage({ searchParams }: SubsPageProps) {
  const { category } = await searchParams;
  const subs = await getSubscriptions(category);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">订阅管理</h1>
        <Button asChild size="sm">
          <Link href="/subs/new">
            <Plus className="h-4 w-4 mr-1" />
            添加订阅
          </Link>
        </Button>
      </div>

      <Suspense>
        <CategoryFilter />
      </Suspense>

      <SubscriptionTable subscriptions={subs} />
    </div>
  );
}
