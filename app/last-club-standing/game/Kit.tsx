import { useId } from "react";
import type { Club } from "../lib/clubs";
import { kitMarkup } from "../lib/kit";

export function Kit({ club, className }: { club: Club; className?: string }) {
  // useId keeps clip paths unique when the same shirt is on the page twice.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false"
      dangerouslySetInnerHTML={{ __html: kitMarkup(`${club.id}-${uid}`, club.kit) }} />
  );
}
