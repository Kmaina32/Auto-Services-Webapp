import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Image 
        src="/merch-shop-logo.png"
        alt="4Real.KE Logo"
        width={150}
        height={50}
        className="object-contain"
      />
    </div>
  );
}
