import { useEffect } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";

// Softground merged into New Day (2026-12-17). Old deep links land on
// the signpost page, which points to https://new-day-2o8.pages.dev.
export const Route = createFileRoute("/activities")({
  head: () => ({ meta: [{ title: "Softground is now part of New Day" }] }),
  component: Moved,
});

function Moved() {
  const navigate = useNavigate();
  useEffect(() => {
    void navigate({ to: "/", replace: true });
  }, [navigate]);
  return (
    <main className="mx-auto w-full max-w-content px-4 py-16 sm:px-6">
      <h1 className="text-3xl">Softground is now part of New Day</h1>
      <p className="mt-4 text-muted-foreground">
        Taking you to the front door… or{" "}
        <Link to="/" className="font-medium text-primary underline">
          tap here
        </Link>
        .
      </p>
    </main>
  );
}
