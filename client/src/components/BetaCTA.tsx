import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface BetaCTAProps {
  title?: string;
  description?: string;
  businessType?: "liquor" | "restaurant" | "both";
  className?: string;
}

export default function BetaCTA({
  title = "Join the Beta",
  description = "Be one of the first to try our AI. Limited spots available.",
  businessType = "both",
  className = "",
}: BetaCTAProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.3 });

  const getBusinessText = () => {
    switch (businessType) {
      case "liquor":
        return "liquor stores";
      case "restaurant":
        return "restaurants";
      default:
        return "businesses";
    }
  };

  return (
    <section
      ref={ref}
      className={`py-16 lg:py-24 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white ${className}`}
    >
      <div
        className={`container text-center max-w-3xl transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Beta badge */}
        <div className="inline-flex items-center gap-2 beta-badge mb-6">
          <Sparkles className="w-4 h-4" />
          <span>Beta Access</span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white drop-shadow-md">
          {title}
        </h2>
        
        <p className="text-xl mb-8 text-white/90 leading-relaxed drop-shadow-sm">
          {description || `Be one of the first ${getBusinessText()} to try our AI. Limited spots available.`}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg group"
            asChild
          >
            <Link href="/contact">
              Book Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <p className="mt-6 text-sm text-white/70 drop-shadow-sm">
          No commitment. See how it works for your {businessType === "both" ? "business" : businessType === "liquor" ? "store" : "restaurant"}.
        </p>
      </div>
    </section>
  );
}
