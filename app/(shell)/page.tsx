import Link from "next/link";
import { ArrowRight, BookOpen, Boxes, Palette, Rocket } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import GroupLabel from "@/components/ui/GroupLabel";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">
          Dynamic Media App Starter
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          The Sales Research Engine&apos;s look and feel — logo, layout,
          navigation, design tokens, and UI primitives — extracted into a
          clean starting point.
        </p>
      </div>

      <GroupLabel>Getting started</GroupLabel>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card accentClass="bg-accent">
          <SectionHeader
            icon={Rocket}
            iconClassName="text-accent"
            label="New project"
          />
          <p className="text-sm leading-relaxed text-text-secondary">
            Build directly on this repo. Rename the app in{" "}
            <code className="rounded bg-surface-elevated px-1 py-0.5 text-xs">
              package.json
            </code>{" "}
            and{" "}
            <code className="rounded bg-surface-elevated px-1 py-0.5 text-xs">
              app/layout.tsx
            </code>
            , edit the nav sections in{" "}
            <code className="rounded bg-surface-elevated px-1 py-0.5 text-xs">
              components/Sidebar.tsx
            </code>
            , and add your pages under{" "}
            <code className="rounded bg-surface-elevated px-1 py-0.5 text-xs">
              app/(shell)/
            </code>
            .
          </p>
        </Card>

        <Card accentClass="bg-emerald-500">
          <SectionHeader
            icon={Boxes}
            iconClassName="text-emerald-500"
            label="Existing project"
          />
          <p className="text-sm leading-relaxed text-text-secondary">
            Point your coding agent at this repo and ask it to apply the
            design system. The README and the rule in{" "}
            <code className="rounded bg-surface-elevated px-1 py-0.5 text-xs">
              .cursor/rules/
            </code>{" "}
            spell out exactly which files to copy and which conventions to
            follow.
          </p>
        </Card>
      </div>

      <GroupLabel>Reference</GroupLabel>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <SectionHeader
            icon={Palette}
            iconClassName="text-sky-500"
            label="Style guide"
            action={
              <Link
                href="/styleguide"
                className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
              >
                Open <ArrowRight size={12} />
              </Link>
            }
          />
          <p className="text-sm leading-relaxed text-text-secondary">
            A live gallery of every primitive — cards, badges, tables,
            buttons, form inputs, empty states, toasts, and the confirm
            dialog — in both light and dark mode (toggle is in the top bar).
          </p>
        </Card>

        <Card>
          <SectionHeader
            icon={BookOpen}
            iconClassName="text-indigo-500"
            label="Conventions"
          />
          <ul className="list-inside list-disc space-y-1 text-sm leading-relaxed text-text-secondary">
            <li>Semantic color tokens only — never raw hex in components</li>
            <li>Native browser dialogs are banned (ESLint-enforced)</li>
            <li>lucide-react icons, strokeWidth 1.8</li>
            <li>Dark mode via a class toggle, dark by default</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
