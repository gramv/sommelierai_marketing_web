import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  MessageCircle,
  Mic,
  Phone,
  Wine,
  Beer,
  Martini,
  ArrowRight,
  Loader2,
  QrCode,
  ChevronDown,
  ChevronUp,
  Package,
} from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Demo Store Configuration - Using Lakecrest Wine Store for best demo experience
// For dev: Uses localhost:5000, for prod: Use MAIN_APP_URL env var
const MAIN_APP_URL = import.meta.env.VITE_MAIN_APP_URL || "http://localhost:5000";

const DEMO_STORE = {
  id: "ca81a2d5-78ec-4c14-9a19-c203dfb90c90",
  name: "Lakecrest Wine & Spirits",
  chatUrl: `${MAIN_APP_URL}/order?store=ca81a2d5-78ec-4c14-9a19-c203dfb90c90&lang=en&embed=true`,
  voiceUrl: `${MAIN_APP_URL}/voice?store=ca81a2d5-78ec-4c14-9a19-c203dfb90c90&lang=en&embed=true`,
};

// Product type from API
interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  in_stock: boolean;
  stock_quantity?: number;
  region?: string;
  vintage?: number;
  size?: string;
  producer?: string;
  image_url?: string;
}

// Category icons mapping
const categoryIcons: Record<string, React.ReactNode> = {
  wine: <Wine className="w-5 h-5" />,
  beer: <Beer className="w-5 h-5" />,
  spirits: <Martini className="w-5 h-5" />,
  whiskey: <Martini className="w-5 h-5" />,
};

// Mobile tab types
type MobileTab = "inventory" | "interact";

// Mobile Tab Navigation Component
function MobileTabNav({
  activeTab,
  onTabChange,
  productCount,
}: {
  activeTab: MobileTab;
  onTabChange: (tab: MobileTab) => void;
  productCount: number;
}) {
  const tabs = [
    { id: "inventory" as MobileTab, label: "Inventory", icon: Package, badge: productCount },
    { id: "interact" as MobileTab, label: "Try AI", icon: MessageCircle },
  ];

  return (
    <div className="lg:hidden sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b">
      <div className="flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-2 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <Badge variant="secondary" className="ml-1 text-xs px-1.5 py-0">
                {tab.badge}
              </Badge>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// Inventory Panel Component
function InventoryPanel({ products, isLoading, isMobile }: { products: Product[]; isLoading: boolean; isMobile?: boolean }) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Group products by category
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    products.forEach((product) => {
      const category = product.category?.toLowerCase() || "other";
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(product);
    });
    return groups;
  }, [products]);

  const categories = Object.keys(groupedProducts).sort();

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  if (isLoading) {
    return (
      <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
        <CardContent className={isMobile ? "p-4" : "p-6"}>
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Loading inventory...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
      <CardContent className={isMobile ? "p-4" : "p-6"}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Wine className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-base lg:text-lg">Store Inventory</h3>
            <p className="text-xs lg:text-sm text-muted-foreground">{products.length} products available</p>
          </div>
        </div>

        <div className={`space-y-4 lg:space-y-6 ${isMobile ? "max-h-[60vh]" : "max-h-[500px]"} overflow-y-auto pr-2 hide-scrollbar`}>
          {categories.map((category) => {
            const isExpanded = expandedCategories.has(category);
            const categoryProducts = groupedProducts[category];
            const hasMore = categoryProducts.length > 5;
            const displayProducts = isExpanded ? categoryProducts : categoryProducts.slice(0, 5);

            return (
            <div key={category}>
                <button
                  onClick={() => hasMore && toggleCategory(category)}
                  className={`flex items-center gap-2 mb-3 sticky top-0 bg-background py-1 w-full text-left ${
                    hasMore ? "cursor-pointer hover:opacity-80 transition-opacity" : ""
                  }`}
                >
                {categoryIcons[category] || <Wine className="w-5 h-5" />}
                <span className="font-medium capitalize">{category}</span>
                <Badge variant="secondary" className="ml-auto">
                    {categoryProducts.length}
                </Badge>
                  {hasMore && (
                    <div className="ml-2">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
              </div>
                  )}
                </button>
              <div className="space-y-2">
                  {displayProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{product.name}</p>
                      {product.region && (
                        <p className="text-xs text-muted-foreground">{product.region}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary">
                        ${Number(product.price).toFixed(2)}
                      </span>
                      {!product.in_stock && (
                        <Badge variant="destructive" className="text-xs">
                          Out
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
                  {hasMore && !isExpanded && (
                    <button
                      onClick={() => toggleCategory(category)}
                      className="text-sm text-primary hover:text-primary/80 text-center py-2 w-full font-medium transition-colors"
                    >
                      +{categoryProducts.length - 5} more {category} (click to expand)
                    </button>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

// Interaction Panel Component
function InteractionPanel({
  onChatClick,
  onVoiceClick,
  isMobile,
}: {
  onChatClick: () => void;
  onVoiceClick: () => void;
  isMobile?: boolean;
}) {
  // Generate QR code URL for the demo store (without embed for mobile users scanning)
  const qrCodeData = `${MAIN_APP_URL}/order?store=${DEMO_STORE.id}&lang=en`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(qrCodeData)}`;

  return (
    <Card className={isMobile ? "border-0 shadow-none" : "h-full"}>
      <CardContent className={`${isMobile ? "p-4" : "p-6"} flex flex-col h-full`}>
        <div className="flex items-center gap-2 mb-4 lg:mb-6">
          <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
            <QrCode className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-base lg:text-lg">Customer Experience</h3>
            <p className="text-xs lg:text-sm text-muted-foreground">Try the AI sommelier</p>
          </div>
        </div>

        {/* QR Code - Hide on mobile since they're already on phone */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className={`${isMobile ? "w-32 h-32" : "w-44 h-44"} bg-white rounded-xl flex items-center justify-center mb-4 border border-border p-2 shadow-sm`}>
            <img
              src={qrCodeUrl}
              alt="Scan to try SommelierAI"
              className={isMobile ? "w-28 h-28" : "w-40 h-40"}
              loading="lazy"
              decoding="async"
            />
          </div>
          <p className="text-xs lg:text-sm text-muted-foreground mb-2 text-center font-medium">
            {isMobile ? "Scan on another device or try directly" : "Scan with your phone"}
          </p>
          <p className="text-xs lg:text-sm text-muted-foreground mb-4 lg:mb-6 text-center">
            Or click below to try directly
          </p>

          {/* Try Buttons */}
          <div className="flex gap-2 lg:gap-3 w-full max-w-xs">
            <Button
              onClick={onChatClick}
              className="flex-1 gap-2"
              size={isMobile ? "default" : "lg"}
            >
              <MessageCircle className="w-4 h-4 lg:w-5 lg:h-5" />
              Try Chat
            </Button>
            <Button
              onClick={onVoiceClick}
              variant="secondary"
              className="flex-1 gap-2"
              size={isMobile ? "default" : "lg"}
            >
              <Mic className="w-4 h-4 lg:w-5 lg:h-5" />
              Try Voice
            </Button>
          </div>

          {/* Example Prompts */}
          <div className="mt-4 lg:mt-6 w-full">
            <p className="text-xs text-muted-foreground text-center mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-1.5 lg:gap-2 justify-center">
              <Badge variant="secondary" className="text-[10px] lg:text-xs cursor-default hover:bg-secondary/80 transition-colors">
                "I need a red wine under $30"
              </Badge>
              <Badge variant="secondary" className="text-[10px] lg:text-xs cursor-default hover:bg-secondary/80 transition-colors">
                "Best bourbon for Old Fashioned?"
              </Badge>
              {!isMobile && (
              <Badge variant="secondary" className="text-xs cursor-default hover:bg-secondary/80 transition-colors">
                "Recommend a champagne for celebration"
              </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Phone Orders Coming Soon */}
        <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t">
          <div className="flex items-center justify-center gap-2 lg:gap-3 text-muted-foreground">
            <Phone className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="font-medium text-sm lg:text-base">Phone Orders</span>
            <Badge variant="outline" className="text-[10px] lg:text-xs">
              Coming Soon
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Chat Modal Component
function ChatModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b shrink-0">
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Chat with AI Sommelier
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 min-h-0">
          <iframe
            src={DEMO_STORE.chatUrl}
            className="w-full h-full border-0"
            style={{ height: 'calc(90vh - 65px)' }}
            title="SommelierAI Chat"
            allow="microphone"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Voice Modal Component
function VoiceModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isValidatingUrl, setIsValidatingUrl] = useState(false);
  const [urlAccessible, setUrlAccessible] = useState<boolean | null>(null);

  // Check if URL is valid format
  const isValidUrl = DEMO_STORE.voiceUrl && DEMO_STORE.voiceUrl.startsWith("http");

  // Validate URL accessibility
  const validateUrl = async (url: string): Promise<boolean> => {
    try {
      // Try to fetch the URL with a short timeout
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout for validation
      
      const response = await fetch(url, {
        method: 'HEAD',
        mode: 'no-cors', // Use no-cors to avoid CORS issues, we just want to know if it's reachable
        signal: controller.signal,
      });
      
      clearTimeout(timeoutId);
      // With no-cors, we can't read the response, but if it doesn't throw, the URL is likely reachable
      return true;
    } catch (error: any) {
      console.error("URL validation error:", error);
      // If it's an abort error, it means timeout - URL might not be reachable
      if (error.name === 'AbortError') {
        return false;
      }
      // For CORS errors, the URL might still be valid but we can't verify
      // Return true to allow the iframe to try loading
      return true;
    }
  };

  useEffect(() => {
    if (open) {
      setIsLoading(true);
      setHasError(false);
      setErrorMessage("");
      setIsValidatingUrl(true);
      setUrlAccessible(null);
      
      // Log the URL for debugging
      console.log("Voice URL:", DEMO_STORE.voiceUrl);
      console.log("Main App URL:", MAIN_APP_URL);
      console.log("Current window location:", window.location.origin);
      
      // Validate URL before attempting to load
      if (!isValidUrl) {
        setIsLoading(false);
        setIsValidatingUrl(false);
        setHasError(true);
        setErrorMessage("Voice URL is not configured correctly. Please contact support.");
        return;
      }

      // Check if URL is accessible (with timeout)
      validateUrl(DEMO_STORE.voiceUrl)
        .then((accessible) => {
          setIsValidatingUrl(false);
          setUrlAccessible(accessible);
          
          if (!accessible) {
            setIsLoading(false);
            setHasError(true);
            const isLocalhost = MAIN_APP_URL.includes('localhost:5000');
            setErrorMessage(
              isLocalhost
                ? "The main app doesn't appear to be running on port 5000. Please make sure the main application is started."
                : "Unable to reach the voice interface. Please check your connection or contact support."
            );
          }
          // If accessible, let the iframe try to load
        })
        .catch((error) => {
          console.error("URL validation failed:", error);
          setIsValidatingUrl(false);
          setUrlAccessible(true); // Assume accessible if validation fails (might be CORS)
        });
      
      // Set a shorter timeout to detect if iframe fails to load (10 seconds)
      const timeoutId = setTimeout(() => {
        setIsLoading((current) => {
          if (current) {
            setHasError(true);
            const isLocalhost = MAIN_APP_URL.includes('localhost:5000');
            setErrorMessage(
              isLocalhost
                ? "Voice interface is taking too long to load. Make sure the main app is running on port 5000 and try again."
                : "Voice interface is taking too long to load. Please check your connection or try again."
            );
            console.warn("Voice iframe load timeout after 10 seconds");
            return false;
          }
          return current;
        });
      }, 10000); // Reduced to 10 seconds
      
      return () => clearTimeout(timeoutId);
    }
  }, [open, isValidUrl]);

  const handleIframeLoad = () => {
    setIsLoading(false);
    setHasError(false);
    setUrlAccessible(true);
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setHasError(true);
    const isLocalhost = MAIN_APP_URL.includes('localhost:5000');
    setErrorMessage(
      isLocalhost
        ? "Failed to load voice interface. Make sure the main app is running on port 5000."
        : "Failed to load voice interface. Please check your connection or try again later."
    );
    console.error("Voice iframe failed to load");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl w-[95vw] h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="p-4 border-b shrink-0">
          <DialogTitle className="flex items-center gap-2">
            <Mic className="w-5 h-5 text-primary" />
            Voice Chat with AI Sommelier
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 min-h-0 relative">
          {(isLoading || isValidatingUrl) && (
            <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">
                  {isValidatingUrl ? "Checking connection..." : "Loading voice interface..."}
                </p>
                {isValidatingUrl && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Verifying {MAIN_APP_URL.includes('localhost') ? 'local' : 'remote'} connection...
                  </p>
                )}
              </div>
            </div>
          )}
          {hasError || !isValidUrl ? (
            <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
              <div className="flex flex-col items-center gap-4 p-6 text-center max-w-md">
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                  <Mic className="w-8 h-8 text-destructive" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Unable to Load Voice Interface</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {errorMessage || (!isValidUrl 
                      ? "Voice URL is not configured correctly. Please contact support." 
                      : "There was an error loading the voice interface.")}
                  </p>
                  {!isValidUrl && (
                    <p className="text-xs text-muted-foreground mb-4">
                      Expected URL format: http://... or https://...
                    </p>
                  )}
                  {MAIN_APP_URL.includes('localhost:5000') && (
                    <div className="bg-muted/50 rounded-lg p-3 mb-4 text-left">
                      <p className="text-xs font-medium mb-1">Troubleshooting:</p>
                      <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                        <li>Make sure the main app is running on port 5000</li>
                        <li>Check that the voice page is accessible at: {DEMO_STORE.voiceUrl}</li>
                        <li>Verify there are no firewall or network restrictions</li>
                      </ul>
                    </div>
                  )}
                  <div className="flex gap-2 justify-center">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>
                      Close
                    </Button>
                    <Button onClick={() => {
                      setHasError(false);
                      setIsLoading(true);
                      setIsValidatingUrl(true);
                      setUrlAccessible(null);
                      // Force iframe reload by changing key
                      const iframe = document.querySelector('iframe[title="SommelierAI Voice"]') as HTMLIFrameElement;
                      if (iframe) {
                        iframe.src = DEMO_STORE.voiceUrl + '&_t=' + Date.now();
                      }
                    }}>
                      Retry
                    </Button>
                  </div>
                  {MAIN_APP_URL.includes('localhost') && (
                    <Button
                      variant="link"
                      className="mt-2 text-xs"
                      onClick={() => {
                        window.open(DEMO_STORE.voiceUrl, '_blank');
                      }}
                    >
                      Open in new tab instead
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ) : urlAccessible !== false && (
          <iframe
              key={open ? DEMO_STORE.voiceUrl : undefined} // Force reload when modal opens
            src={DEMO_STORE.voiceUrl}
            className="w-full h-full border-0"
            style={{ height: 'calc(90vh - 65px)' }}
            title="SommelierAI Voice"
            allow="microphone"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
          />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function LiquorStoreDemo() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>("interact");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    storeName: "",
    phone: "",
  });

  // Fetch products directly from the main app API (Heroku)
  // This avoids needing a backend on Vercel for the demo page
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `${MAIN_APP_URL}/api/products?storeId=${DEMO_STORE.id}`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const demoRequestMutation = trpc.demo.request.useMutation({
    onSuccess: () => {
      toast.success("Thank you! Our team will contact you within 24 hours to schedule your personalized demo.");
      setFormData({ name: "", email: "", storeName: "", phone: "" });
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to submit request. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    demoRequestMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-8 lg:pt-32 lg:pb-16 min-h-[35vh] lg:min-h-[50vh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/liquor-store/demo-liquor-store-hero.jpg"
            srcSet="/images/liquor-store/demo-liquor-store-hero-640.jpg 640w, /images/liquor-store/demo-liquor-store-hero-1280.jpg 1280w, /images/liquor-store/demo-liquor-store-hero.jpg 1920w"
            sizes="100vw"
            alt="Interactive demo of SommelierAI wine recommendation app"
            className="w-full h-full object-cover object-top sm:object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/60 to-primary/40" />
        </div>

        <div className="container relative z-10">
          <div className="text-center px-4">
            <Badge className="mb-2 lg:mb-4 text-xs bg-white/20 text-white border-white/30 backdrop-blur-sm">Interactive Demo</Badge>
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-3 lg:mb-6 text-white drop-shadow-lg">
              Try SommelierAI{" "}
              <span className="text-gold-gradient">
                Now
              </span>
            </h1>
            <p className="text-sm sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto drop-shadow-md">
              Experience our AI sommelier with real inventory from a demo store
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Tab Navigation */}
      <MobileTabNav
        activeTab={mobileTab}
        onTabChange={setMobileTab}
        productCount={products.length}
      />

      {/* Interactive Demo Section */}
      <section className="py-8 lg:py-24">
        <div className="container">
          {/* Desktop: Side by side */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Inventory Panel */}
            <InventoryPanel products={products} isLoading={isLoading} />

            {/* Interaction Panel */}
            <InteractionPanel
              onChatClick={() => setChatOpen(true)}
              onVoiceClick={() => setVoiceOpen(true)}
            />
          </div>

          {/* Mobile: Tab-based layout */}
          <div className="lg:hidden max-w-lg mx-auto">
            {mobileTab === "inventory" && (
              <InventoryPanel
                products={products}
                isLoading={isLoading}
                isMobile
              />
            )}
            {mobileTab === "interact" && (
              <InteractionPanel
                onChatClick={() => setChatOpen(true)}
                onVoiceClick={() => setVoiceOpen(true)}
                isMobile
              />
            )}
          </div>
        </div>
      </section>

      {/* Demo Request Form */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <Badge className="mb-4">Request a Demo</Badge>
            <h2 className="text-4xl font-bold mb-4">Want a Personalized Demo?</h2>
            <p className="text-xl text-muted-foreground">
              Schedule a live demo with our team to see how SommelierAI fits your store
            </p>
          </div>

          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="storeName">Store Name *</Label>
                  <Input
                    id="storeName"
                    type="text"
                    placeholder="Wine & Spirits Co."
                    value={formData.storeName}
                    onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={demoRequestMutation.isPending}
                >
                  {demoRequestMutation.isPending ? "Submitting..." : "Request Demo"}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  We'll contact you within 24 hours to schedule your personalized demo
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book a live demo and see how this fits your store workflow
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/contact">
              Book Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Modals */}
      <ChatModal open={chatOpen} onOpenChange={setChatOpen} />
      <VoiceModal open={voiceOpen} onOpenChange={setVoiceOpen} />

      <Footer />
    </div>
  );
}


