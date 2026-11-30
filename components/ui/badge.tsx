import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  tone = "dim",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: "dim" | "accent" }) {
  return <span className={cn("ui-badge", tone === "accent" ? "ui-badge-accent" : "", className)} {...props} />;
}
