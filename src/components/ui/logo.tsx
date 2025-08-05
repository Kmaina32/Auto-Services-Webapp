import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={cn("text-foreground", className)}
      viewBox="0 0 200 50"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="4Real.KE Logo"
    >
      <style>{`.heavy { font: bold 40px sans-serif; } .light { font: 20px sans-serif; }`}</style>
      <text x="0" y="35" className="heavy fill-primary font-headline tracking-tighter">4Real</text>
      <text x="125" y="35" className="heavy fill-current font-headline tracking-tighter">.KE</text>
    </svg>
  );
}
