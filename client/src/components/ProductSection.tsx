import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ReactNode } from "react";

interface ProductSectionProps {
  badge?: string;
  badgeIcon?: ReactNode;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reversed?: boolean;
  children?: ReactNode;
  className?: string;
}

export default function ProductSection({
  badge,
  badgeIcon,
  title,
  description,
  image,
  imageAlt,
  reversed = false,
  children,
  className = "",
}: ProductSectionProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${className}`}
    >
      {/* Content */}
      <div
        className={`space-y-6 ${reversed ? "lg:order-2" : ""} transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {badge && (
          <div className="inline-flex items-center gap-2 text-sm font-medium text-primary">
            {badgeIcon}
            <span className="uppercase tracking-wider">{badge}</span>
          </div>
        )}
        
        <h2 className="text-3xl md:text-4xl font-bold text-balance">{title}</h2>
        
        <p className="text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        {children}
      </div>

      {/* Image */}
      <div
        className={`${reversed ? "lg:order-1" : ""} transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="rounded-2xl overflow-hidden shadow-xl img-zoom">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-auto"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}


