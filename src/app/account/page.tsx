"use client";

import { usePlan } from "@/hooks/usePlan";

export default function AccountPage() {
  const { plan, loading } = usePlan();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Account</h1>
        <p className="text-muted-foreground mt-2">Manage your account settings.</p>
      </div>

      <div className={`rounded-2xl border-2 p-6 ${plan === "premium" ? "border-ecu-gold bg-ecu-gold/5" : "border-border bg-background"}`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Current Plan</p>
            {loading ? (
              <p className="text-2xl font-bold text-foreground mt-1">Loading...</p>
            ) : (
              <p className="text-2xl font-bold text-foreground mt-1">{plan === "premium" ? "Premium" : "Free"}</p>
            )}
            <p className="text-sm text-muted-foreground mt-2">
              {plan === "premium"
                ? "Personal AI tool generation is enabled with daily quotas."
                : "Personal AI tool generation is available with daily quotas."}
            </p>
          </div>

          <div className="flex gap-3">
            <div className="px-4 py-2 rounded-lg border border-ecu-gold/30 bg-ecu-gold/10 text-ecu-gold text-sm font-semibold">
              Included
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-background p-6">
        <h2 className="text-lg font-bold text-foreground">Access Status</h2>
        <p className="text-sm text-muted-foreground mt-2">
          Billing is currently disabled in the app UI. Stripe configuration remains in place for a future billing rollout.
        </p>
      </div>
    </div>
  );
}
