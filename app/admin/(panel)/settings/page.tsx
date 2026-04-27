"use client";
import { useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function AdminSettingsPage() {
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSaving(false);
    toast.success("Settings saved", { description: "Frontend-only mock preferences updated." });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Settings"
        description="Basic configuration forms prepared for backend integration."
        action={
          <Button
            onClick={handleSave}
            disabled={saving}
            className="rounded-xl"
          >
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Saving..." : "Save changes"}
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">General</CardTitle>
            <CardDescription>Workspace-level configuration defaults.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company name</Label>
              <Input id="company-name" defaultValue="AlphaEngine" className="rounded-2xl border-white/10 bg-white/[0.04]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="support-email">Support email</Label>
              <Input id="support-email" defaultValue="support@alphaengine.com" className="rounded-2xl border-white/10 bg-white/[0.04]" />
            </div>
            <div className="space-y-2">
              <Label>Default plan</Label>
              <Select defaultValue="pro">
                <SelectTrigger className="rounded-2xl border-white/10 bg-white/[0.04]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="starter">Starter</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="admin-panel rounded-[1.75rem] border-0">
          <CardHeader>
            <CardTitle className="text-white">Notifications</CardTitle>
            <CardDescription>Operational alerting preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <SettingRow label="Failed payments alerts" defaultChecked />
            <SettingRow label="High-value refund alerts" defaultChecked />
            <SettingRow label="New enterprise signup alerts" defaultChecked />
            <SettingRow label="Weekly admin summary emails" />
          </CardContent>
        </Card>

        <Card className="admin-panel rounded-[1.75rem] border-0 xl:col-span-2">
          <CardHeader>
            <CardTitle className="text-white">Security</CardTitle>
            <CardDescription>Frontend placeholders for auth and compliance settings.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="session-timeout">Session timeout</Label>
              <Input id="session-timeout" defaultValue="30 minutes" className="rounded-2xl border-white/10 bg-white/[0.04]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="allowed-domain">Allowed admin domain</Label>
              <Input id="allowed-domain" defaultValue="alphaengine.com" className="rounded-2xl border-white/10 bg-white/[0.04]" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="audit-retention">Audit log retention</Label>
              <Input id="audit-retention" defaultValue="180 days" className="rounded-2xl border-white/10 bg-white/[0.04]" />
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function SettingRow({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.025] px-4 py-3">
      <span className="text-sm text-slate-300">{label}</span>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}
