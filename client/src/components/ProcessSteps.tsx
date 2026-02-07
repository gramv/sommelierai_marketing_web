import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface Step {
  image: string;
  title: string;
  description: string;
}

interface ProcessStepsProps {
  steps: Step[];
  className?: string;
}

export default function ProcessSteps({ steps, className = "" }: ProcessStepsProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Connecting line - hidden on mobile */}
      <div className="hidden md:block absolute top-20 lg:top-24 left-0 right-0 h-0.5 bg-border z-0" />
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 md:gap-8 relative z-10">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`flex flex-col items-center text-center transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            {/* Step number badge */}
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg md:text-xl font-bold mb-3 md:mb-4 shadow-lg">
              {index + 1}
            </div>
            
            {/* Image */}
            <div className="w-full max-w-xs sm:max-w-none aspect-[16/10] sm:aspect-[4/3] rounded-lg md:rounded-xl overflow-hidden mb-3 md:mb-4 shadow-md img-zoom bg-muted">
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            
            {/* Content */}
            <h3 className="text-lg md:text-xl font-semibold mb-1.5 md:mb-2">{step.title}</h3>
            <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-xs sm:max-w-none">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


