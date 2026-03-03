"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All", "AI", "Design", "Dev", "Other"];

export function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const current = searchParams.get("category") ?? "All";

  const handleFilter = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`/subs?${params.toString()}`);
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {CATEGORIES.map((cat) => (
        <Button
          key={cat}
          variant={current === cat ? "default" : "outline"}
          size="sm"
          onClick={() => handleFilter(cat)}
        >
          {cat}
        </Button>
      ))}
    </div>
  );
}
