import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Create new repurposed content from a YouTube or Medium URL.
        </p>
      </div>
      <Link href="/new">
        <Button size="lg">Create new content</Button>
      </Link>
    </div>
  );
}
