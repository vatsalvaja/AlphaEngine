"use client";
import { useState } from "react";
import { toast } from "sonner";
import { Check, Link2, ShieldAlert, Zap } from "lucide-react";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <PageHeader
        kicker="── Configuration"
        title="Settings"
        description="Strategies, risk controls, broker connections."
      />

      <Tabs defaultValue="strategy" className="w-full">
        <TabsList className="h-10">
          <TabsTrigger value="strategy" className="px-4">
            Strategy
          </TabsTrigger>
          <TabsTrigger value="risk" className="px-4">
            Risk
          </TabsTrigger>
          <TabsTrigger value="brokers" className="px-4">
            Brokers
          </TabsTrigger>
          <TabsTrigger value="account" className="px-4">
            Account
          </TabsTrigger>
        </TabsList>

        <TabsContent value="strategy" className="mt-6 space-y-6">
          <StrategySettings />
        </TabsContent>
        <TabsContent value="risk" className="mt-6 space-y-6">
          <RiskSettings />
        </TabsContent>
        <TabsContent value="brokers" className="mt-6 space-y-6">
          <BrokerSettings />
        </TabsContent>
        <TabsContent value="account" className="mt-6 space-y-6">
          <AccountSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-6 space-y-5">
      <div>
        <h3 className="font-display text-xl">{title}</h3>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function SettingRow({
  label,
  desc,
  children,
}: {
  label: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-2 border-b border-border/30 last:border-0">
      <div>
        <div className="text-sm font-medium">{label}</div>
        {desc && <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function StrategySettings() {
  const strategies = [
    { name: "Momentum Breakout", desc: "15m ORB on high-volume breakouts", active: true, today: 4 },
    { name: "VWAP Pullback", desc: "Longs to VWAP on strong tape", active: true, today: 3 },
    { name: "Supertrend Cross", desc: "Trend flip on 1h bar close", active: false, today: 0 },
    { name: "RSI Divergence", desc: "Classic bull/bear divergence scan", active: true, today: 2 },
    { name: "Mean Reversion", desc: "3-sigma reversion on liquid names", active: false, today: 0 },
  ];
  return (
    <Section
      title="Strategy library"
      description="Toggle which strategies produce signals on your book."
    >
      {strategies.map((s) => (
        <div
          key={s.name}
          className="flex items-center justify-between py-3 border-b border-border/30 last:border-0"
        >
          <div className="flex items-start gap-3">
            <div
              className={cn(
                "h-9 w-9 rounded-md border flex items-center justify-center shrink-0",
                s.active
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-background border-border/60 text-muted-foreground"
              )}
            >
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-medium">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.desc}</div>
              <div className="text-[10px] font-mono text-muted-foreground mt-1">
                {s.today} signals today
              </div>
            </div>
          </div>
          <Switch defaultChecked={s.active} />
        </div>
      ))}
    </Section>
  );
}

function RiskSettings() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Section
        title="Position sizing"
        description="Cap how much capital any single trade can risk."
      >
        <div className="space-y-1.5">
          <Label>Max per-trade risk (₹)</Label>
          <Input defaultValue="5000" className="font-mono tabular" />
        </div>
        <div className="space-y-1.5">
          <Label>Max % of capital / trade</Label>
          <Input defaultValue="1.5" className="font-mono tabular" />
        </div>
        <div className="space-y-1.5">
          <Label>Max open positions</Label>
          <Input defaultValue="8" className="font-mono tabular" />
        </div>
      </Section>

      <Section
        title="Daily kill-switches"
        description="Hard stops that pause the engine when breached."
      >
        <SettingRow
          label="Daily loss limit"
          desc="Pause all new orders below this threshold."
        >
          <Input defaultValue="-15000" className="w-32 font-mono tabular text-right" />
        </SettingRow>
        <SettingRow label="Auto square-off @ 15:20" desc="Close MIS before session end">
          <Switch defaultChecked />
        </SettingRow>
        <SettingRow label="Pause on 3 consecutive losses" desc="Cooldown for 30 min">
          <Switch defaultChecked />
        </SettingRow>
        <SettingRow label="Block trades above ₹10Cr book value">
          <Switch />
        </SettingRow>
      </Section>

      <Section title="Per-symbol limits" description="Fine-grained caps by instrument.">
        <div className="text-xs text-muted-foreground">
          Configure individual ceilings for each instrument in your watchlist.
        </div>
        <Button variant="outline" size="sm" className="w-fit">
          <ShieldAlert className="h-3.5 w-3.5 mr-2" />
          Configure 6 symbols
        </Button>
      </Section>

      <Section title="Alerts" description="How and when we interrupt you.">
        <SettingRow label="Email · new signals">
          <Switch defaultChecked />
        </SettingRow>
        <SettingRow label="Push · SL hits">
          <Switch defaultChecked />
        </SettingRow>
        <SettingRow label="SMS · kill-switch triggered">
          <Switch defaultChecked />
        </SettingRow>
        <SettingRow label="Daily digest @ 16:00 IST">
          <Switch />
        </SettingRow>
      </Section>
    </div>
  );
}

function BrokerSettings() {
  const brokers = [
    { name: "Zerodha Kite", desc: "Default execution broker", connected: true },
    { name: "Upstox Pro", desc: "Secondary / backup routing", connected: false },
    { name: "Angel One SmartAPI", desc: "", connected: false },
    { name: "Fyers", desc: "", connected: false },
  ];

  function connect(name: string) {
    toast.info(`${name} · OAuth flow not wired in demo`, {
      description: "Wire up the broker SDK to enable this connection.",
    });
  }

  return (
    <Section
      title="Broker connections"
      description="Link one or more brokers. AlphaEngine is broker-neutral by design."
    >
      {brokers.map((b) => (
        <div
          key={b.name}
          className="flex items-center justify-between py-3 border-b border-border/30 last:border-0"
        >
          <div className="flex items-center gap-3">
            <div
              className={cn(
                "h-10 w-10 rounded-lg border flex items-center justify-center shrink-0",
                b.connected
                  ? "bg-success/10 border-success/30 text-success"
                  : "bg-background border-border/60 text-muted-foreground"
              )}
            >
              {b.connected ? <Check className="h-4 w-4" strokeWidth={2.5} /> : <Link2 className="h-4 w-4" />}
            </div>
            <div>
              <div className="text-sm font-medium">{b.name}</div>
              {b.desc && <div className="text-xs text-muted-foreground">{b.desc}</div>}
            </div>
          </div>
          {b.connected ? (
            <Button variant="outline" size="sm">
              Manage
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={() => connect(b.name)}>
              Connect
            </Button>
          )}
        </div>
      ))}
    </Section>
  );
}

function AccountSettings() {
  const [saving, setSaving] = useState(false);
  function save() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Settings saved");
    }, 700);
  }
  return (
    <Section title="Profile" description="Your basic details.">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label>Full name</Label>
          <Input defaultValue="Rohan Sharma" />
        </div>
        <div className="space-y-1.5">
          <Label>Email</Label>
          <Input defaultValue="demo@gmail.com" />
        </div>
        <div className="space-y-1.5">
          <Label>Timezone</Label>
          <Input defaultValue="Asia/Kolkata" />
        </div>
        <div className="space-y-1.5">
          <Label>Plan</Label>
          <Input defaultValue="Pro (trial)" disabled />
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <Button onClick={save} disabled={saving} className="shine">
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </Section>
  );
}
