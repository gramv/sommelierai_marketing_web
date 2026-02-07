import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import {
  ArrowRight,
  Phone,
  QrCode,
  ClipboardList,
  Sparkles,
  Calendar,
  ShoppingBag,
  Clock,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BetaCTA from "@/components/BetaCTA";
import ProcessSteps from "@/components/ProcessSteps";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function RestaurantHome() {
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const problemAnimation = useScrollAnimation({ threshold: 0.2 });
  const valuePropsAnimation = useScrollAnimation({ threshold: 0.2 });
  const phoneAnimation = useScrollAnimation({ threshold: 0.2 });
  const tableAnimation = useScrollAnimation({ threshold: 0.2 });
  const chatAnimation = useScrollAnimation({ threshold: 0.2 });
  const integrationAnimation = useScrollAnimation({ threshold: 0.2 });
  const kdsAnimation = useScrollAnimation({ threshold: 0.2 });

  const phoneSteps = [
    {
      image: "/images/restaurant/phone-step1.jpg",
      title: "Phone rings during rush",
      description: "Friday night chaos. You're serving guests. Can't answer the phone.",
    },
    {
      image: "/images/restaurant/phone-step2.jpg",
      title: "AI answers, takes order",
      description: "Jamie handles it naturally. Takes reservations or takeout orders, confirms all details.",
    },
    {
      image: "/images/restaurant/phone-step3.jpg",
      title: "You get the details",
      description: "Order or reservation appears on your dashboard. Everything you need, ready to go.",
    },
  ];

  const tableSteps = [
    {
      image: "/images/restaurant/table-step1.jpg",
      title: "Guest scans QR at table",
      description: "No app download needed. Opens instantly on their phone.",
    },
    {
      image: "/images/restaurant/table-step2.jpg",
      title: "Talks naturally with AI",
      description: "'What's good here?' or 'I'm vegetarian' — Alex helps them build the perfect order.",
    },
    {
      image: "/images/restaurant/table-step3.jpg",
      title: "Order goes to kitchen",
      description: "Straight to your kitchen display. No server needed. No mistakes.",
    },
  ];

  const chatSteps = [
    {
      image: "/images/restaurant/chat-step1.jpg",
      title: "Customer visits your website",
      description: "Browsing your menu online, thinking about ordering or making a reservation.",
    },
    {
      image: "/images/restaurant/chat-step2.jpg",
      title: "Chats with AI on website",
      description: "Natural conversation. Answers questions, takes orders, books tables — all through chat.",
    },
    {
      image: "/images/restaurant/chat-step3.jpg",
      title: "Reservation or order confirmed",
      description: "Customer gets confirmation. You get the details. All automated, 24/7.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Restaurant AI | Phone Orders, Table Ordering, Kitchen Display - SommelierAI"
        description="AI that handles phone calls, lets guests order from their table, and keeps your kitchen organized. Never miss a reservation or order. Join the beta."
        keywords="restaurant AI, phone ordering, table ordering, kitchen display system, restaurant automation"
        ogImage="/images/restaurant/restaurant-hero.jpg"
      />
      <Header />
      <main id="main-content">

      {/* Hero Section */}
      <section className="relative min-h-[66vh] sm:min-h-[74vh] md:min-h-[82vh] lg:min-h-[82vh] flex items-center pt-16 md:pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/restaurant/restaurant-hero.jpg"
            srcSet="/images/restaurant/restaurant-hero-640.jpg 640w, /images/restaurant/restaurant-hero-1280.jpg 1280w, /images/restaurant/restaurant-hero.jpg 1920w"
            sizes="100vw"
            alt="Busy restaurant running smoothly"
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
              Run Your Restaurant,{" "}
              <span className="text-gold-gradient">Not Your Phone</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-white/90 leading-relaxed drop-shadow-md">
              Phone AI, table ordering, website chat, and kitchen display — all working together as one system.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <Button size="lg" className="text-base sm:text-lg group w-full sm:w-auto" asChild>
                <Link href="/contact">
                  Book Demo
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto" asChild>
                <Link href="/demo/restaurant">
                  Try Demo
                  <Sparkles className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg border-white text-white hover:bg-white/10 hover:text-white w-full sm:w-auto" asChild>
                <Link href="/restaurant/pricing">See Pricing</Link>
              </Button>
            </div>

              <p className="text-xs sm:text-sm text-white/70 pt-1 sm:pt-2">
                <Link href="/restaurant/investors" className="underline hover:text-white transition-colors">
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
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
            {/* Center Text - Shows first on mobile */}
            <div
              className={`col-span-2 lg:col-span-1 order-first lg:order-2 text-center transition-all duration-700 mb-4 lg:mb-0 ${
                problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                Sound Familiar?
              </h2>
              <div className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed space-y-2 md:space-y-4">
                <p>
                  Friday rush. Phone won't stop ringing.
                </p>
                <p>
                  Guests waiting for servers. Tickets piling up.
                </p>
                <p className="text-foreground font-medium pt-1 md:pt-2">
                  Every night feels like chaos.
                </p>
              </div>
            </div>

            {/* Left Image - Phone Chaos */}
            <div
              className={`order-2 lg:order-1 relative transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                <img
                  src="/images/restaurant/phone-chaos.jpg"
                  srcSet="/images/restaurant/phone-chaos-640.jpg 640w, /images/restaurant/phone-chaos-1280.jpg 1280w, /images/restaurant/phone-chaos.jpg 1920w"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  alt="Busy restaurant manager handling multiple phone calls during rush hour"
                  className="w-full h-auto object-cover aspect-square sm:aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4">
                  <span className="inline-block bg-black/45 border border-white/20 text-white text-xs md:text-sm font-medium px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                    Phones ringing non-stop
                  </span>
                </div>
              </div>
            </div>

            {/* Right Image - Kitchen Chaos */}
            <div
              className={`order-3 relative transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-lg md:shadow-2xl">
                <img
                  src="/images/restaurant/kitchen-chaos.jpg"
                  srcSet="/images/restaurant/kitchen-chaos-640.jpg 640w, /images/restaurant/kitchen-chaos.jpg 1280w"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  alt="Busy restaurant kitchen with tickets piling up during dinner rush"
                  className="w-full h-auto object-cover aspect-square sm:aspect-[4/3]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-4">
                  <span className="inline-block bg-black/45 border border-white/20 text-white text-xs md:text-sm font-medium px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                    Tickets overflowing
                  </span>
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
              Real benefits that make your restaurant run smoother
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
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Faster Table Turns</h3>
                <p className="text-sm text-muted-foreground">
                  Customers order when ready. No waiting for servers. Turn tables 20-30% faster.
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
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Reduce Order Errors</h3>
                <p className="text-sm text-muted-foreground">
                  AI confirms everything. No miscommunication. Fewer mistakes, happier customers.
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
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">24/7 Reservations</h3>
                <p className="text-sm text-muted-foreground">
                  Never miss a booking. AI handles calls even when you're closed or busy.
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
                  <ClipboardList className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Kitchen Efficiency</h3>
                <p className="text-sm text-muted-foreground">
                  All orders in one place. Color-coded by priority. Kitchen runs smoother.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Phone AI Section */}
      <section
        id="phone-ai"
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
              <span className="text-sm font-medium uppercase tracking-wider">Phone AI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Every Call Answered
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Jamie handles reservations AND takeout orders. You focus on the guests in front of you.
            </p>
          </div>

          <ProcessSteps steps={phoneSteps} className="max-w-5xl mx-auto" />
        </div>
      </section>

      {/* AI Waitress / Table Ordering Section */}
      <section
        id="table-ordering"
        ref={tableAnimation.ref}
        className="py-16 lg:py-24 bg-muted/30"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              tableAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <QrCode className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">Table Ordering AI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Guests Order When They're Ready
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              No waiting for a server. Guest scans QR at the table, has a natural conversation with Alex, 
              and the order goes straight to the kitchen.
            </p>
          </div>

          <ProcessSteps steps={tableSteps} className="max-w-5xl mx-auto" />
        </div>
      </section>

      {/* Website Chat Agent Section */}
      <section
        id="chat-agent"
        ref={chatAnimation.ref}
        className="py-16 lg:py-24"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              chatAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <MessageSquare className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">Website Chat Agent</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Answer Questions 24/7
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Customers browsing your website can chat with AI for reservations, takeout orders, or menu questions. 
              Available even when you're closed.
            </p>
          </div>

          <ProcessSteps steps={chatSteps} className="max-w-5xl mx-auto" />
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
              One System, Three Ways to Serve Customers
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Phone, table, and website — all orders flow into one kitchen display. Everything connected.
            </p>
          </div>

          <div
            className={`max-w-5xl mx-auto transition-all duration-700 ${
              integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="rounded-2xl overflow-hidden shadow-xl img-zoom">
              <img
                src="/images/restaurant/integration-hero.jpg"
                srcSet="/images/restaurant/integration-hero-640.jpg 640w, /images/restaurant/integration-hero-1280.jpg 1280w, /images/restaurant/integration-hero.jpg 1920w"
                sizes="(min-width: 1024px) 80vw, 100vw"
                alt="System integration showing phone, table, and chat all connecting to kitchen display"
                className="w-full h-auto"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="pt-6 pb-6">
                <Phone className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Phone AI</h3>
                <p className="text-sm text-muted-foreground">
                  Handles reservations and takeout calls. Never miss a phone order.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="pt-6 pb-6">
                <QrCode className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Table Ordering</h3>
                <p className="text-sm text-muted-foreground">
                  Guests order from their table. Faster service, happier customers.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`text-center border border-border/70 shadow-lg transition-all duration-700 ${
                integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <CardContent className="pt-6 pb-6">
                <MessageSquare className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="text-lg font-semibold mb-2">Website Chat</h3>
                <p className="text-sm text-muted-foreground">
                  Answer questions and take orders on your website. 24/7 availability.
                </p>
              </CardContent>
            </Card>
          </div>

          <div
            className={`text-center mt-12 transition-all duration-700 ${
              integrationAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/8 border border-border/80">
              <ClipboardList className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold">All orders flow to Kitchen Display</span>
            </div>
          </div>
        </div>
      </section>

      {/* Kitchen Display Section */}
      <section
        id="kitchen-display"
        ref={kdsAnimation.ref}
        className="py-16 lg:py-24"
      >
        <div className="container">
          <div
            className={`text-center mb-12 transition-all duration-700 ${
              kdsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-4 text-primary">
              <ClipboardList className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">Kitchen Display</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Every Order, One Screen
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Phone orders, table orders, website chat orders — all in one place. Color-coded by priority. 
              Cook time tracking. Nothing gets lost.
            </p>
          </div>

          {/* Two images side by side */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* KDS Screen */}
            <div
              className={`transition-all duration-700 ${
                kdsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <div className="rounded-xl overflow-hidden shadow-lg img-zoom mb-4">
                <img
                  src="/images/restaurant/kds-kitchen.jpg"
                  srcSet="/images/restaurant/kds-kitchen-640.jpg 640w, /images/restaurant/kds-kitchen-1280.jpg 1280w, /images/restaurant/kds-kitchen.jpg 1920w"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt="Chef looking at kitchen display screen"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">See Everything at a Glance</h3>
              <p className="text-muted-foreground text-sm">
                Color-coded orders. Cook time tracking. Nothing gets lost.
              </p>
            </div>

            {/* 86 Board */}
            <div
              className={`transition-all duration-700 ${
                kdsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div className="rounded-xl overflow-hidden shadow-lg img-zoom mb-4">
                <img
                  src="/images/restaurant/86-board.jpg"
                  srcSet="/images/restaurant/86-board-640.jpg 640w, /images/restaurant/86-board-1280.jpg 1280w, /images/restaurant/86-board.jpg 1920w"
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt="86 board showing out of stock items"
                  className="w-full h-auto"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="text-lg font-semibold mb-2">86 With One Tap</h3>
              <p className="text-muted-foreground text-sm">
                Out of salmon? One tap. AI tells customers before they order. No awkward moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beta CTA */}
      <BetaCTA
        title="Join the Beta"
        description="Be one of the first restaurants to try our AI. Limited spots available."
        businessType="restaurant"
      />
      </main>

      <Footer />
    </div>
  );
}
