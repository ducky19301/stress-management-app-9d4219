import { Link } from "@tanstack/react-router";
import {
  BookHeart,
  MessagesSquare,
  Moon,
  Settings2,
  Sparkles,
  Sun,
  Trees,
} from "lucide-react";
import { Logo } from "./Logo";
import { Avatar } from "./Avatar";
import { CrisisButton } from "./CrisisButton";
import { useProfile, useTheme } from "@/lib/store";

const nav = [
  { to: "/today", label: "Today", icon: Sun },
  { to: "/companion", label: "Companion", icon: Sparkles },
  { to: "/circles", label: "Circles", icon: MessagesSquare },
  { to: "/activities", label: "Activities", icon: Trees },
  { to: "/resources", label: "Resources", icon: BookHeart },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const { profile } = useProfile();
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen md:grid md:grid-cols-[15rem_1fr]">
      <aside className="sticky top-0 hidden h-screen flex-col gap-8 border-r bg-sidebar p-5 md:flex">
        <Logo />
        <nav aria-label="Main" className="flex flex-col gap-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
              activeProps={{
                className: "bg-sidebar-accent !text-gold",
              }}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-4">
          <CrisisButton className="w-full" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={dark}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            {dark ? "Day mode" : "Night mode"}
          </button>
          <Link
            to="/settings"
            className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-sidebar-accent"
          >
            <Avatar name={profile.name} hue={300} />
            <div className="min-w-0 flex-1 text-sm">
              <div className="truncate font-medium">{profile.name}</div>
              <div className="truncate text-muted-foreground">
                @{profile.handle}
              </div>
            </div>
            <Settings2 className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        </div>
      </aside>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-plum/15 bg-[color-mix(in_oklch,var(--background)_82%,var(--plum))] px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur md:hidden">
        <Logo />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to day mode" : "Switch to night mode"}
            aria-pressed={dark}
            className="flex size-11 items-center justify-center rounded-xl border border-plum/20 bg-card text-foreground"
          >
            {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <Link
            to="/settings"
            aria-label="Settings"
            className="flex size-11 items-center justify-center rounded-xl border border-plum/20 bg-card text-foreground"
          >
            <Settings2 className="size-4" />
          </Link>
          <CrisisButton compact className="size-10 p-0" />
        </div>
      </header>

      <main className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0">
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 flex justify-around border-t border-plum/20 bg-[color-mix(in_oklch,var(--card)_88%,var(--plum))] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-12px_32px_-18px_color-mix(in_oklch,var(--plum)_65%,transparent)] backdrop-blur md:hidden"
      >
        {nav.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="relative flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold text-muted-foreground"
            activeProps={{
              className:
                "bg-plum/12 !text-plum after:absolute after:top-1 after:size-1.5 after:rounded-full after:bg-accent",
            }}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rise flex flex-col gap-3 pb-8">
      <span className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-accent before:h-px before:w-8 before:bg-accent">
        {eyebrow}
      </span>
      <h1 className="text-4xl font-medium sm:text-5xl">{title}</h1>
      {children && (
        <div className="max-w-reading text-lg text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
