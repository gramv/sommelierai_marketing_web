import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO, organizationSchema, productSchema } from "@/components/SEO";
import { 
  Mic, 
  QrCode, 
  Globe, 
  Brain, 
  BarChart3, 
  Zap,
  ArrowRight,
  Star,
  CheckCircle2
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { trpc } from "@/lib/trpc";

export default function Home() {
  // Fetch dynamic stats from database
  const { data: stats } = trpc.stats.getCounters.useQuery(undefined, {
    refetchInterval: 60000, // Refetch every minute
  });
  const features = [
    {
      icon: Zap,
      title: "24/7 Availability",
      description: "AI never sleeps, never takes breaks. Serve customers anytime, day or night.",
    },
    {
      icon: Mic,
      title: "Natural-Sounding AI Voice",
      description: "Customers can't tell it's AI. Sounds like a helpful store employee.",
    },
    {
      icon: Brain,
      title: "Works with YOUR Inventory",
      description: "Recommends only products you have in stock. No wasted conversations.",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Fluent in English and Spanish. Serve every customer in their language.",
    },
    {
      icon: CheckCircle2,
      title: "Simple Setup in Minutes",
      description: "No technical skills needed. Upload inventory, connect phone, go live.",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track orders, customer preferences, and sales trends in real-time.",
    },
  ];

  const testimonials = [
    {
      quote: "SommelierAI increased our wine sales by 30%. Customers love the instant recommendations!",
      author: "John Smith",
      role: "Owner, Wine & Spirits Co.",
      rating: 5,
    },
    {
      quote: "Best investment we've made. Reduced staff questions by 60% during peak hours.",
      author: "Maria Garcia",
      role: "Manager, Premium Liquors",
      rating: 5,
    },
    {
      quote: "The Spanish language support opened up a whole new customer base for us.",
      author: "David Chen",
      role: "Owner, Downtown Liquor",
      rating: 5,
    },
  ];

  const problems = [
    "Customers overwhelmed by thousands of options",
    "Staff stretched thin during peak hours",
    "Lost sales from decision paralysis",
    "Language barriers limit customer service",
    "Lack of insights into customer preferences",
  ];

  const solutions = [
    "Instant AI recommendations via QR code",
    "24/7 availability, no staff needed",
    "Multi-language support (English & Spanish)",
    "Deep analytics on customer preferences",
    "Increase average transaction value by 25-40%",
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Liquor Store AI Assistant | Phone Ordering & In-Store Recommendations - SommelierAI"
        description="#1 AI assistant for liquor stores. AI answers phones 24/7 for orders + in-store wine recommendations via QR code. Increase sales, reduce missed calls. Used by 50+ stores."
        keywords="liquor store AI, retail AI, wine store AI, AI for liquor stores, liquor store phone ordering, AI phone answering service, retail automation AI, wine recommendation AI, liquor store automation, AI assistant for retail, voice AI for stores, automated phone ordering, QR code wine recommendations, liquor retail technology, wine store technology, AI for independent retailers, retail voice AI, liquor store software, wine store software, AI sommelier"
        ogImage="/logo.png"
        structuredData={{
          "@context": "https://schema.org",
          "@graph": [organizationSchema, productSchema]
        }}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/hero-bg.jpg"
            srcSet="/hero-bg-640.jpg 640w, /hero-bg-1280.jpg 1280w, /hero-bg.jpg 1376w"
            sizes="100vw"
            alt=""
            className="w-full h-full object-cover opacity-40"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80" />
        </div>
        
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-8 animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                Your Store's{" "}
                <span className="text-primary">
                  AI Assistant
                </span>
                {" "}— On the Phone and On the Floor
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Two AI tools that help you sell more and work less.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg" asChild>
                  <Link href="/contact">
                    Book a Demo
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg" asChild>
                  <Link href="#how-it-works">See How It Works</Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>24/7 phone coverage</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>No missed orders</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Set up in 5 minutes</span>
                </div>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative animate-slide-up">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/qr-scan-correct.jpg"
                  srcSet="/qr-scan-correct-640.jpg 640w, /qr-scan-correct-1280.jpg 1280w, /qr-scan-correct.jpg 1376w"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt="Customer scanning QR code poster for wine recommendations"
                  className="w-full h-auto"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="container">
          <p className="text-center text-lg text-muted-foreground">
            Trusted by 50+ independent liquor stores across the US
          </p>
        </div>
      </section>

      {/* Two Product Cards */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Phone Ordering AI */}
            <Card className="border-primary/30 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 space-y-6">
                <div className="text-5xl">📞</div>
                <h2 className="text-3xl font-bold">Phone Ordering AI</h2>
                <p className="text-xl text-muted-foreground font-semibold">
                  "Never miss another call"
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>AI answers your phone 24/7</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Takes orders naturally</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Texts you order details</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Customer picks up, pays</span>
                  </li>
                </ul>
                <Button className="w-full" size="lg" asChild>
                  <Link href="#phone-how-it-works">
                    See How It Works
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* In-Store AI */}
            <Card className="border-secondary/30 hover:shadow-xl transition-shadow">
              <CardContent className="p-8 space-y-6">
                <div className="text-5xl">🍷</div>
                <h2 className="text-3xl font-bold">In-Store AI</h2>
                <p className="text-xl text-muted-foreground font-semibold">
                  "Help customers find the perfect bottle"
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Customer scans QR code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>AI recommends wines/spirits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Personalized to taste/budget</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Increases basket size</span>
                  </li>
                </ul>
                <Button className="w-full" size="lg" variant="outline" asChild>
                  <Link href="#instore-how-it-works">
                    See How It Works
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works - Phone Ordering */}
      <section id="phone-how-it-works" className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How Phone Ordering Works</h2>
            <p className="text-xl text-muted-foreground">Three simple steps to never miss a sale</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4">
                  <img
                    src="/phone-step1-customer-calling.jpg"
                    srcSet="/phone-step1-customer-calling-640.jpg 640w, /phone-step1-customer-calling-1280.jpg 1280w, /phone-step1-customer-calling.jpg 1376w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="Customer calling from home"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Customer Calls</h3>
                  <p className="text-muted-foreground">AI answers instantly, 24/7</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4 flex items-center justify-center bg-muted">
                  <img
                    src="/phone-step2-ai-interface.jpg"
                    srcSet="/phone-step2-ai-interface-640.jpg 640w, /phone-step2-ai-interface.jpg 768w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="AI voice interface"
                    className="h-full w-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Takes Order</h3>
                  <p className="text-muted-foreground">Confirms items & pickup time</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4 flex items-center justify-center bg-muted">
                  <img
                    src="/phone-step3-sms-order.jpg"
                    srcSet="/phone-step3-sms-order-640.jpg 640w, /phone-step3-sms-order.jpg 768w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="SMS order notification"
                    className="h-full w-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">You Get a Text</h3>
                  <p className="text-muted-foreground">Order ready when they arrive</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works - In-Store AI */}
      <section id="instore-how-it-works" className="py-16 lg:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">How In-Store AI Works</h2>
            <p className="text-xl text-muted-foreground">Help every customer find their perfect bottle</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4">
                  <img
                    src="/qr-scan-correct.jpg"
                    srcSet="/qr-scan-correct-640.jpg 640w, /qr-scan-correct-1280.jpg 1280w, /qr-scan-correct.jpg 1376w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="Customer scanning QR code"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Customer Scans QR</h3>
                  <p className="text-muted-foreground">On shelf or at entrance</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4 flex items-center justify-center bg-muted">
                  <img
                    src="/instore-step2-ai-asking.jpg"
                    srcSet="/instore-step2-ai-asking-640.jpg 640w, /instore-step2-ai-asking.jpg 768w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="AI asking questions"
                    className="h-full w-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Asks Questions</h3>
                  <p className="text-muted-foreground">Budget, occasion, preferences</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="aspect-[4/3] relative rounded-lg overflow-hidden mb-4 flex items-center justify-center bg-muted">
                  <img
                    src="/instore-step3-recommendation.jpg"
                    srcSet="/instore-step3-recommendation-640.jpg 640w, /instore-step3-recommendation.jpg 768w"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt="AI wine recommendation"
                    className="h-full w-auto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">AI Recommends</h3>
                  <p className="text-muted-foreground">From YOUR inventory, with location</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Both Products Include:</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to serve customers better
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>



      {/* Final CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Sell More and Work Less?</h2>
          <p className="text-xl mb-8 opacity-90">Join stores already using AI to serve customers better.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg" asChild>
              <Link href="/contact">
                Book Your Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg bg-transparent border-white text-white hover:bg-white/10" asChild>
              <Link href="/pricing">See Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
