import { SubscriptionForm } from "@/components/subscription-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NewSubPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/subs">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold">添加订阅</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">订阅信息</CardTitle>
        </CardHeader>
        <CardContent>
          <SubscriptionForm redirectAfterSubmit="/subs" />
        </CardContent>
      </Card>
    </div>
  );
}
