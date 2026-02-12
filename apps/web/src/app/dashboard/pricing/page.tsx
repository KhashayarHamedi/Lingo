import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Pricing</h1>
        <p className="text-muted-foreground mt-1">
          Start free. Upgrade when you need more.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <p className="text-3xl font-bold mt-2">$0</p>
            <p className="text-muted-foreground text-sm">Forever free tier</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="text-sm space-y-2">
              <li>5 repurposes per day</li>
              <li>LinkedIn, Twitter, Reels</li>
              <li>Email support</li>
            </ul>
            <Button variant="outline" className="w-full" disabled>
              Current plan
            </Button>
          </CardContent>
        </Card>
        <Card className="border-primary">
          <CardHeader>
            <CardTitle>Pro</CardTitle>
            <p className="text-3xl font-bold mt-2">$19<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <p className="text-muted-foreground text-sm">For power users</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="text-sm space-y-2">
              <li>Unlimited repurposes</li>
              <li>Priority generation</li>
              <li>Export & history</li>
              <li>Priority support</li>
            </ul>
            <Button className="w-full" disabled>
              Coming soon
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
