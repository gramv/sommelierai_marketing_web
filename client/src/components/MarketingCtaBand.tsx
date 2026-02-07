import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

interface MarketingCtaBandProps {
  title: string;
  description: string;
  badgeText?: string;
  buttonText?: string;
  buttonHref?: string;
  note?: string;
  className?: string;
}

export default function MarketingCtaBand({
  title,
  description,
  badgeText = "Beta Access",
  buttonText = "Book Demo",
  buttonHref = "/contact",
  note = "No commitment. No sales pitch. Just a real conversation.",
  className = "",
}: MarketingCtaBandProps) {
  return (
    <section className={`py-16 lg:py-24 bg-muted/35 border-y border-border/60 ${className}`}>
      <div className="container text-center max-w-3xl">
        <div className="inline-flex items-center gap-2 mb-5 text-secondary">
          <Sparkles className="w-4 h-4" />
          <span>{badgeText}</span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
          {title}
        </h2>
        <p className="text-lg md:text-xl mb-8 text-muted-foreground">{description}</p>

        <Button size="lg" className="text-lg group" asChild>
          <Link href={buttonHref}>
            {buttonText}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>

        <p className="mt-6 text-sm text-muted-foreground">{note}</p>
      </div>
    </section>
  );
}
