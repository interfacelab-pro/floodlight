import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import TeamForm from "@/components/coach/TeamForm";

export const metadata: Metadata = pageMeta({
  title: "My Team: Save Your Team Settings",
  description: "Save your team's age, size, practice length and player names on this device, so Floodlight's tools open ready to go.",
  path: "/my-team",
  noindex: true,
});

export default function MyTeamPage() {
  return (
    <div className="paper-grain">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[var(--cone-deep)]">My team</p>
        <h1 className="mt-2 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
          Set up your team once. Every tool opens ready to go.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">
          No account needed. Your team is saved on this phone or computer only, so set it up on the device you use at the field.
        </p>
        <div className="mt-10">
          <TeamForm />
        </div>
      </div>
    </div>
  );
}
