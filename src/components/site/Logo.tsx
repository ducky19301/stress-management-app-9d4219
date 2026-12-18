import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={cn("size-9", className)}>
      <rect width="40" height="40" rx="11" fill="var(--plum)" />
      <path
        d="M27.5 7.5a8.5 8.5 0 1 0 5 13.6A10 10 0 0 1 27.5 7.5Z"
        fill="var(--gold)"
      />
      <circle cx="12" cy="11" r="1.4" fill="var(--sky)" />
      <circle cx="18" cy="7.5" r="1" fill="var(--gold)" />
      <path
        d="M4 31c5.5-4.5 11-5.5 16-3s10.5 1.5 16-1.5V40H4z"
        fill="var(--accent)"
        opacity=".9"
      />
      <path
        d="M4 34.5c6-3 11.5-3.4 17-1.6s9.5 1.2 15-.6V40H4z"
        fill="var(--primary)"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-2.5 rounded-lg", className)}
    >
      <LogoMark />
      <span className="font-display text-xl font-bold lowercase tracking-tight">
        softground<span className="text-accent">.</span>
      </span>
    </Link>
  );
}
