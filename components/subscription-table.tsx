"use client";

import { useState } from "react";
import { Subscription } from "@/lib/db/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { deleteSubscription, updateSubscription } from "@/lib/actions/subscriptions";
import { SubscriptionForm } from "./subscription-form";

interface SubscriptionTableProps {
  subscriptions: Subscription[];
}

export function SubscriptionTable({ subscriptions }: SubscriptionTableProps) {
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    if (confirm("确定要删除这条订阅吗？")) {
      await deleteSubscription(id);
    }
  };

  const handleEdit = (id: number) => {
    setEditingId(id);
  };

  const handleEditComplete = () => {
    setEditingId(null);
  };

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-12 text-[var(--muted-foreground)]">
        暂无订阅数据，点击右上角添加第一条订阅
      </div>
    );
  }

  return (
    <div className="rounded-md border border-[var(--border)]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>名称</TableHead>
            <TableHead>金额</TableHead>
            <TableHead>周期</TableHead>
            <TableHead>下次付款</TableHead>
            <TableHead>分类</TableHead>
            <TableHead className="text-right">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscriptions.map((sub) => (
            editingId === sub.id ? (
              <TableRow key={sub.id}>
                <TableCell colSpan={6}>
                  <SubscriptionForm
                    defaultValues={sub}
                    onSubmit={async (formData) => {
                      await updateSubscription(sub.id, formData);
                      handleEditComplete();
                    }}
                    onCancel={handleEditComplete}
                  />
                </TableCell>
              </TableRow>
            ) : (
              <TableRow key={sub.id}>
                <TableCell className="font-medium">{sub.name}</TableCell>
                <TableCell>
                  {sub.currency} {Number(sub.price).toFixed(2)}
                </TableCell>
                <TableCell>
                  {sub.billingCycle === "monthly" ? "月付" : "年付"}
                </TableCell>
                <TableCell>{sub.nextPaymentDate}</TableCell>
                <TableCell>
                  <Badge variant={sub.category as "AI" | "Design" | "Dev" | "Other"}>
                    {sub.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(sub.id)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(sub.id)}
                      className="text-[var(--destructive)] hover:text-[var(--destructive)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
