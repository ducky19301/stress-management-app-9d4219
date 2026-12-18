import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CrisisButton } from "@/components/site/CrisisButton";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/")({
  component: Home,
});

/**
 * Softground merged into New Day on 2026-12-17 — the two apps had grown
 * into the same place, so they became one. This page is the signpost:
 * everything Softground had lives in New Day now, and Softground's
 * plum-and-peach dusk look is New Day's Evening mode.
 */
function Home() {
  return (
    <div className="min-h-dvh w-full min-w-0 overflow-x-clip">
      <header className="mx-auto flex w-full max-w-content items-center justify-between gap-3 px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-5 sm:px-6">
        <Logo />
        <CrisisButton />
      </header>

      <main className="mx-auto w-full max-w-content px-4 pb-16 sm:px-6">
        <section className="rise relative overflow-hidden rounded-[1.25rem] bg-plum px-6 py-14 text-white sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="drift pointer-events-none absolute -top-24 -right-16 size-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--gold)_38%,transparent)_0%,transparent_70%)]"
          />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-sm text-white/85">
              <Moon className="size-4" /> Softground is now part of New Day
            </span>
            <h1 className="mt-6 text-4xl leading-[1.05] text-balance sm:text-6xl">
              Same soft landing. One home.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/85">
              Softground and New Day grew into the same place — check-ins, a
              breathing reset, journaling, kind peer circles, free activities
              and an always-free companion — so they became one app. Nothing was
              lost: everything Softground had is waiting in New Day, and this
              plum-and-peach dusk look lives on as its Evening mode.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-full bg-gold px-7 text-base text-plum hover:bg-gold/90 sm:w-auto"
              >
                <a href="https://new-day-2o8.pages.dev">
                  Continue to New Day <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
              <Sun className="size-4 shrink-0" />
              Morning mode for the sunrise, Evening mode for the dusk — switch
              any time in New Day’s Settings, or let Auto follow the clock.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-[1.25rem] border bg-card p-6 sm:p-8">
          <h2 className="text-2xl">Need help right now?</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you’re in crisis, call or text{" "}
            <a className="font-semibold text-primary underline" href="tel:988">
              988
            </a>{" "}
            (US) or your local emergency number — any hour, no account needed.
            The “Get help now” button above has more lines, including text and
            chat options. New Day offers peer and self-guided support; it isn’t
            a replacement for emergency care or a licensed clinician, and its AI
            companion is not a therapist.
          </p>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-content flex-col gap-4 px-4 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo />
          <p className="max-w-lg">
            Thank you for landing here. We’ll see you in New Day — morning or
            evening, whichever you need.
          </p>
        </div>
      </footer>
    </div>
  );
}
