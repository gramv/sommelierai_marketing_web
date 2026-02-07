import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingCTAProps {
  showAfterScroll?: number;
  hideOnPages?: string[];
}

export default function FloatingCTA({
  showAfterScroll = 300,
  hideOnPages = ["/contact"],
}: FloatingCTAProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [location] = useLocation();

  // Check if should be hidden on current page
  const shouldHide = hideOnPages.some((page) => location.startsWith(page));

  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfterScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfterScroll]);

  // Close expanded menu on route change
  useEffect(() => {
    setIsExpanded(false);
  }, [location]);

  if (shouldHide) return null;

  return (
    <div
      className={`fixed bottom-20 right-4 md:bottom-24 md:right-8 z-40 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      {/* Expanded Options */}
      <div
        className={`absolute bottom-14 md:bottom-16 right-0 flex flex-col gap-2 md:gap-3 transition-all duration-300 ${
          isExpanded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Chat Option */}
        <Link href="/contact">
          <Button
            variant="secondary"
            size="default"
            className="rounded-full shadow-lg group whitespace-nowrap hover:scale-105 transition-transform text-sm md:text-base"
          >
            <MessageCircle className="w-4 h-4 md:w-5 md:h-5 mr-1.5 md:mr-2 group-hover:scale-110 transition-transform" />
            Message
          </Button>
        </Link>

        {/* Call Option */}
        <a href="tel:+13472632091">
          <Button
            variant="secondary"
            size="default"
            className="rounded-full shadow-lg group whitespace-nowrap hover:scale-105 transition-transform text-sm md:text-base"
          >
            <Phone className="w-4 h-4 md:w-5 md:h-5 mr-1.5 md:mr-2 group-hover:scale-110 transition-transform" />
            Call Now
          </Button>
        </a>
      </div>

      {/* Main Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-12 h-12 md:w-14 md:h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          isExpanded
            ? "bg-muted text-foreground rotate-45"
            : "bg-gradient-to-r from-primary to-secondary text-white animate-pulse-slow"
        }`}
        aria-label={isExpanded ? "Close contact options" : "Open contact options"}
      >
        {isExpanded ? (
          <X className="w-5 h-5 md:w-6 md:h-6" />
        ) : (
          <Phone className="w-5 h-5 md:w-6 md:h-6" />
        )}
      </button>

      {/* Attention indicator */}
      {!isExpanded && (
        <span className="absolute -top-1 -right-1 flex h-3 w-3 md:h-4 md:w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 md:h-4 md:w-4 bg-green-500"></span>
        </span>
      )}
    </div>
  );
}
