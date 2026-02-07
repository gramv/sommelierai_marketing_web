import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import {
  ArrowRight,
  Phone,
  Wine,
  MessageSquare,
  Mic,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Clock,
  Users,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProcessSteps from "@/components/ProcessSteps";
import BetaCTA from "@/components/BetaCTA";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function LiquorStoreHome() {
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const problemAnimation = useScrollAnimation({ threshold: 0.2 });
  const valuePropsAnimation = useScrollAnimation({ threshold: 0.2 });
  const phoneAnimation = useScrollAnimation({ threshold: 0.2 });
  const sommelierAnimation = useScrollAnimation({ threshold: 0.2 });
  const cocktailAnimation = useScrollAnimation({ threshold: 0.2 });
  const integrationAnimation = useScrollAnimation({ threshold: 0.2 });

  const phoneSteps = [
    {
      image: "/images/liquor-store/phone-step1.jpg",
      title: "Phone rings, you're busy",
      description: "You're helping a customer or restocking shelves. Can't answer.",
    },
    {
      image: "/images/liquor-store/phone-step2.jpg",
      title: "AI answers, takes the order",
      description: "Natural conversation. Confirms items and pickup time.",
    },
    {
      image: "/images/liquor-store/phone-step3.jpg",
      title: "You get a text",
      description: "Order details ready. Customer name, items, when they'll pick up.",
    },
  ];

  const sommelierSteps = [
    {
      image: "/images/liquor-store/qr-scan-hero.jpg",
      title: "Customer scans QR code",
      description: "Posted on shelves or at the entrance. Opens instantly, no app needed.",
    },
    {
      image: "/images/liquor-store/instore-step2.jpg",
      title: "Talks or texts with AI",
      description: "'I need wine for pasta night under $20' — voice or chat, their choice.",
    },
    {
      image: "/images/liquor-store/instore-step3.jpg",
      title: "Gets the perfect recommendation",
      description: "From YOUR inventory, with YOUR prices. Even tells them which aisle.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Liquor Store AI | Phone Ordering + In-Store Sommelier - SommelierAI"
        description="AI that answers your phone when you're busy and helps every customer find the perfect bottle. Works with your inventory. English & Spanish. Join the beta."
        keywords="liquor store AI, phone ordering AI, AI sommelier, wine recommendation, liquor store technology"
        ogImage="/images/liquor-store/phone-order-hero.jpg"
      />
      <Header />
      <main id="main-content">

      {/* Hero Section */}
      <section className="relative min-h-[66vh] sm:min-h-[74vh] md:min-h-[82vh] lg:min-h-[82vh] flex items-center pt-16 md:pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/liquor-store/phone-order-hero.jpg"
            srcSet="/images/liquor-store/phone-order-hero-640.jpg 640w, /images/liquor-store/phone-order-hero-1280.jpg 1280w, /images/liquor-store/phone-order-hero.jpg 1920w"
            sizes="100vw"
            alt="Customer ordering wine by phone"
            className="w-full h-full object-cover object-top sm:object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/78 via-primary/62 to-primary/36" />
        </div>

        <div className="container relative z-10">
          <div
            ref={heroAnimation.ref}
            className={`max-w-3xl space-y-4 sm:space-y-6 transition-all duration-700 ${
              heroAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Beta badge */}
            <div className="inline-flex items-center gap-2 beta-badge text-xs sm:text-sm">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>Beta Access</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance text-white drop-shadow-lg">
              Your Store,{" "}
              <span className="text-gold-gradient">Fully Staffed</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed drop-shadow-md">
              Phone AI and in-store sommelier — working together to serve every customer.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <Button size="lg" className="text-base sm:text-lg group w-full sm:w-auto" asChild>
                <Link href="/contact">
                  Book Demo
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto" asChild>
                <Link href="/demo/liquorstoreai">
                  Try Demo
                  <Sparkles className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto" asChild>
                <Link href="/liquor-store/pricing">See Pricing</Link>
              </Button>
            </div>

              <p className="text-xs sm:text-sm text-white/70 pt-1 sm:pt-2">
                <Link href="/liquor-store/investors" className="underline hover:text-white transition-colors">
                  For Investors & Sponsors →
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section
        ref={problemAnimation.ref}
        className="py-12 md:py-16 lg:py-24 bg-muted/30 overflow-hidden"
      >
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 items-center max-w-6xl mx-auto">
            {/* Left Image - Phone Ringing */}
            <div
              className={`md:order-1 transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-sm mx-auto md:max-w-none">
                <img
                  src="/images/liquor-store/phone_ringing.jpg"
                  srcSet="/images/liquor-store/phone_ringing-640.jpg 640w, /images/liquor-store/phone_ringing.jpg 1200w"
                  sizes="(min-width: 1024px) 33vw, 80vw"
                  alt="Store employee busy at register while phone rings"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm md:text-base font-medium drop-shadow-lg">
                    Phone ringing, hands full
                  </p>
                </div>
              </div>
            </div>

            {/* Center Text */}
            <div
              className={`md:order-2 text-center transition-all duration-700 py-6 md:py-0 ${
                problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Sound Familiar?
              </h2>
              <div className="text-lg md:text-xl text-muted-foreground leading-relaxed space-y-4">
                <p>
                  The phone rings. You're helping a customer.
                </p>
                <p>
                  Another customer looks confused in the wine aisle.
                </p>
                <p className="text-foreground font-medium pt-2">
                  You can't be everywhere at once.
                </p>
              </div>
            </div>

            {/* Right Image - Confused Customer */}
            <div
              className={`md:order-3 transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-sm mx-auto md:max-w-none">
                <img
                  src="/images/liquor-store/confused_customer.jpg"
                  srcSet="/images/liquor-store/confused_customer-640.jpg 640w, /images/liquor-store/confused_customer.jpg 1200w"
                  sizes="(min-width: 1024px) 33vw, 80vw"
                  alt="Customer looking confused in wine aisle"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm md:text-base font-medium drop-shadow-lg">
                    Customer needs help
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section
        ref={valuePropsAnimation.ref}
        className="py-16 lg:py-24"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              valuePropsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What You Get
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real benefits that make your store run smoother and sell more
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                valuePropsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Never Miss a Sale</h3>
                <p className="text-sm text-muted-foreground">
                  Phone AI answers even when you're busy. Every call becomes an order.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                valuePropsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Help Every Customer</h3>
                <p className="text-sm text-muted-foreground">
                  In-store AI assists all shoppers. No one leaves confused or empty-handed.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                valuePropsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Increase Sales</h3>
                <p className="text-sm text-muted-foreground">
                  Better recommendations = higher order values. AI suggests perfect pairings.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                valuePropsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">24/7 Availability</h3>
                <p className="text-sm text-muted-foreground">
                  Phone orders even when closed. Customers can order anytime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Phone Ordering AI Section */}
      <section
        id="phone-ordering"
        ref={phoneAnimation.ref}
        className="py-16 lg:py-24"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              phoneAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <Phone className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">Phone Ordering AI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Never Miss Another Order
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              When you're busy, AI picks up. Takes the order. Texts you the details.
            </p>
          </div>

          <ProcessSteps steps={phoneSteps} className="max-w-5xl mx-auto" />
        </div>
      </section>

      {/* In-Store Sommelier Section */}
      <section
        id="sommelier"
        ref={sommelierAnimation.ref}
        className="py-16 lg:py-24 bg-muted/30"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              sommelierAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <Wine className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">In-Store AI Sommelier</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Like Having a Sommelier for Every Customer
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Customer scans QR, talks to AI, finds the perfect bottle. Voice or chat — their choice.
            </p>
          </div>

          {/* Voice & Chat badges */}
          <div
            className={`flex justify-center gap-4 mb-12 transition-all duration-700 ${
              sommelierAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Mic className="w-4 h-4" />
              Voice
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <MessageSquare className="w-4 h-4" />
              Chat
            </div>
          </div>

          <ProcessSteps steps={sommelierSteps} className="max-w-5xl mx-auto" />
        </div>
      </section>

      {/* Cocktail & Party Planning Feature */}
      <section
        ref={cocktailAnimation.ref}
        className="py-16 lg:py-24 bg-muted/30"
      >
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">More Ways to Grow Basket Size</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond basic recommendations, the AI helps customers plan complete purchases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <Card
              className={`border border-border/70 transition-all duration-700 ${
                cocktailAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Wine className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold">Cocktail Recipes</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Customers can ask for drinks they can make tonight, and AI recommends recipes based on products you carry.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Uses your live inventory</li>
                  <li>Suggests full ingredient bundles</li>
                  <li>Drives incremental bottle sales</li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className={`border border-border/70 transition-all duration-700 ${
                cocktailAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "120ms" }}
            >
              <CardContent className="pt-8 pb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">Party Planner</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For group events, AI converts guest count and budget into a practical shopping list your staff can fulfill fast.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Balances budget and quantity</li>
                  <li>Creates complete purchase plans</li>
                  <li>Reduces decision fatigue at the aisle</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integration Section - How It All Works Together */}
      <section
        id="integration"
        ref={integrationAnimation.ref}
        className="py-16 lg:py-24 bg-muted/30"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              One System, Two Ways to Serve Customers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Phone orders and in-store assistance — both connected to your inventory. Everything in sync.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Phone Ordering AI</h3>
                <p className="text-muted-foreground mb-4">
                  Answers calls when you're busy. Takes orders, confirms inventory, texts you the details.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2 text-left max-w-xs mx-auto">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Never miss a phone order</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Real-time inventory check</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Works even when you're closed</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Wine className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">In-Store AI Sommelier</h3>
                <p className="text-muted-foreground mb-4">
                  Customers scan QR, get personalized recommendations. Voice or chat — their choice.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2 text-left max-w-xs mx-auto">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Helps every customer find the perfect bottle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Uses YOUR inventory and prices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>Bilingual (English & Spanish)</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div
            className={`text-center transition-all duration-700 ${
              integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-4 rounded-full bg-primary/8 border border-border/80">
              <CheckCircle2 className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">Both features share the same inventory system</span>
            </div>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              When a phone order comes in, inventory updates instantly. When a customer asks about a product in-store, 
              AI knows if it's available. Everything stays in sync.
            </p>
          </div>
        </div>
      </section>

      {/* Beta CTA */}
      <BetaCTA
        title="Join the Beta"
        description="Be one of the first liquor stores to try our AI. Limited spots available."
        businessType="liquor"
      />
      </main>

      <Footer />
    </div>
  );
}
