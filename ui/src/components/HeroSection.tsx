import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-6">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,180,200,0.05),transparent_70%)]" />

      <div className="text-center z-10">
        <h1
          className={cn(
            "text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight text-balance transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          Najpierw Rozwiąż, potem Buduj
        </h1>

        <div
          className={cn(
            "w-16 h-px bg-primary/40 mx-auto my-6 transition-all duration-700 delay-200",
            mounted ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0",
          )}
        />

        <p
          className={cn(
            "text-lg sm:text-xl text-muted-foreground font-medium tracking-wide transition-all duration-700 delay-300",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
          )}
        >
          Przemek Supeł
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className={cn(
          "absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-700 delay-500",
          mounted ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
