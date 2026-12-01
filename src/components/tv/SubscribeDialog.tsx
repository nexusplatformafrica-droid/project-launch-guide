import { Crown, Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export const PLANS = [
  { id: "monthly", name: "Monthly", price: 150000, period: "1 month" },
  { id: "3months", name: "3 Months", price: 300000, period: "3 months", badge: "Best value" },
] as const;

const fmt = (n: number) => `UGX ${n.toLocaleString("en-US")}`;

export function SubscribeDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="softGold" size="xs" className="hidden uppercase sm:inline-flex">
          <Crown /> Subscribe
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md border-border bg-frame">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 uppercase tracking-wide">
            <Crown className="h-5 w-5 text-cyan" /> Movie Max Plans
          </DialogTitle>
          <DialogDescription>Pick a plan to watch all channels and movies.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {PLANS.map((p) => (
            <div key={p.id} className="rim relative flex flex-col gap-2 rounded-lg p-4">
              {"badge" in p && (
                <span className="absolute -top-2 right-3 rounded-full bg-gradient-hot px-2 py-0.5 text-[9px] font-extrabold uppercase text-primary-foreground">
                  {p.badge}
                </span>
              )}
              <span className="text-xs font-extrabold uppercase tracking-wider text-muted-foreground">{p.name}</span>
              <span className="text-xl font-extrabold">{fmt(p.price)}</span>
              <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Check className="h-3 w-3" /> {p.period} access
              </span>
              <Button asChild variant="softGold" size="xs" className="mt-1 uppercase">
                <a href="https://luofilm.site">Choose</a>
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
