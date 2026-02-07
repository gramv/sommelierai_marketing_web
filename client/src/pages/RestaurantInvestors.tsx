import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import {
  ArrowRight,
  TrendingUp,
  DollarSign,
  Users,
  Target,
  Clock,
  BarChart3,
  Sparkles,
  CheckCircle2,
  Globe,
  Zap,
  UtensilsCrossed,
  ExternalLink,
  AlertTriangle,
  Phone,
  XCircle,
  Building2,
  Monitor,
  Languages,
  QrCode,
  Store,
  Lightbulb,
  PhoneOff,
  UserX,
  ChefHat,
  Percent,
  Calendar,
  Award,
  MessageSquare,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// Restaurant Tech Market Growth Data - Source: 360iResearch
const restaurantTechGrowthData = [
  { year: "2024", value: 6.76 },
  { year: "2025", value: 7.99 },
  { year: "2026", value: 9.46 },
  { year: "2027", value: 11.21 },
  { year: "2028", value: 13.28 },
  { year: "2029", value: 15.74 },
  { year: "2030", value: 18.79 },
];

// AI in QSR Market Growth Data - Source: Market.us (29.4% CAGR)
const aiQsrGrowthData = [
  { year: "2024", value: 0.92 },
  { year: "2026", value: 1.54 },
  { year: "2028", value: 2.58 },
  { year: "2030", value: 4.32 },
  { year: "2032", value: 7.23 },
  { year: "2034", value: 12.05 },
];

// Labor Cost Comparison - Source: SoundHound ROI Calculator
const laborCostData = [
  { name: "AI Voice Agent", cost: 5998, fill: "hsl(var(--primary))" },
  { name: "Phone Staff (Annual)", cost: 45724, fill: "hsl(var(--muted-foreground))" },
];

// AI Adoption Data - Source: Popmenu 2024 / TouchBistro
const consumerPreferenceData = [
  { name: "Adopting/Considering AI", value: 79, fill: "hsl(var(--primary))" },
  { name: "Not Yet Adopting", value: 21, fill: "hsl(var(--muted))" },
];

// Chart configurations
const restaurantTechChartConfig = {
  value: { label: "Market Size ($B)", color: "hsl(var(--primary))" },
};

const aiQsrChartConfig = {
  value: { label: "Market Size ($B)", color: "hsl(var(--secondary))" },
};

const laborCostChartConfig = {
  cost: { label: "Annual Cost", color: "hsl(var(--primary))" },
};

export default function RestaurantInvestors() {
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const problemAnimation = useScrollAnimation({ threshold: 0.15 });
  const solutionAnimation = useScrollAnimation({ threshold: 0.15 });
  const marketAnimation = useScrollAnimation({ threshold: 0.15 });
  const whyNowAnimation = useScrollAnimation({ threshold: 0.15 });
  const competitiveAnimation = useScrollAnimation({ threshold: 0.15 });
  const unitEconomicsAnimation = useScrollAnimation({ threshold: 0.15 });
  const caseStudiesAnimation = useScrollAnimation({ threshold: 0.15 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.15 });

  const painPoints = [
    {
      icon: UserX,
      title: "Crippling Labor Shortage",
      stat: "75%+",
      description: "annual turnover rate. Industry average remains at crisis levels with hundreds of thousands of positions unfilled.",
      source: "Bureau of Labor Statistics 2024",
    },
    {
      icon: PhoneOff,
      title: "Missed Calls = Lost Orders",
      stat: "30%",
      description: "of phone calls go unanswered during peak hours. Every missed call is a lost reservation or takeout order.",
      source: "Restaurant Technology News",
    },
    {
      icon: DollarSign,
      title: "Crushing Labor Costs",
      stat: "30-35%",
      description: "of revenue goes to labor costs, rising faster than pre-pandemic levels.",
      source: "National Restaurant Association 2024",
    },
    {
      icon: AlertTriangle,
      title: "Expensive Turnover",
      stat: "$5,864",
      description: "average cost to replace a single restaurant employee. High turnover devastates margins.",
      source: "Center for Hospitality Research",
    },
  ];

  const solutionPoints = [
    {
      icon: Phone,
      title: "AI Phone Ordering",
      description: "Never miss a reservation or takeout order. AI handles phone calls 24/7 with natural conversation.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: QrCode,
      title: "Table QR Ordering",
      description: "Guests scan, browse, and order directly to the kitchen. Running tabs, modifiers, everything.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: ChefHat,
      title: "Kitchen Display System",
      description: "Real-time order management with 86 board. Orders flow straight from phone or table to kitchen.",
      color: "from-orange-500 to-orange-600",
    },
  ];

  const marketStats = [
    { value: 1.1, suffix: "T", label: "US Restaurant Industry", icon: UtensilsCrossed, source: "NRA 2024" },
    { value: 750, suffix: "K+", label: "Restaurant Locations", icon: Building2, source: "IBISWorld", format: "number" },
    { value: 29.94, suffix: "B", label: "AI in F&B by 2026", icon: Zap, source: "Brown Bacon" },
    { value: 79, suffix: "%", label: "Restaurants Adopting AI", icon: TrendingUp, source: "Popmenu 2024" },
  ];

  const whyNowPoints = [
    {
      icon: Users,
      title: "Labor Crisis is Existential",
      description: "54% of operators cite shrinking labor pool as their #1 concern. 30% of workers plan to leave in under 2 years.",
      source: "NRN / Restaurant Dive 2024",
      sourceUrl: "https://www.restaurantdive.com/news/restaurant-labor-market-worker-shortage-in-6-key-statistics/694990/",
    },
    {
      icon: Target,
      title: "79% Already Moving to AI",
      description: "79% of restaurant operators have implemented or are actively considering AI for ordering and operations.",
      source: "Popmenu AI Report 2024",
      sourceUrl: "https://get.popmenu.com/toolkit/ai-in-restaurants",
    },
    {
      icon: DollarSign,
      title: "760% ROI Proven",
      description: "Voice AI delivers 760% annual ROI compared to hiring dedicated phone staff. Math that works.",
      source: "SoundHound ROI Calculator",
      sourceUrl: "https://www.soundhound.com/voice-ai-blog/760-annual-roi-with-voice-ai-for-phone-ordering/",
    },
    {
      icon: BarChart3,
      title: "Consumer Demand is Clear",
      description: "89% of operators already use AI. 82% of restaurant executives plan to increase AI investments this year.",
      source: "TouchBistro / Deloitte 2025",
      sourceUrl: "https://www.deloitte.com/us/en/insights/industry/retail-distribution/ai-in-restaurants.html",
    },
  ];

  const competitiveAdvantages = [
    { title: "Full-Stack Solution", description: "Voice + Chat + KDS + Dashboard", unique: true },
    { title: "Table-Based Running Tabs", description: "Unique dine-in experience", unique: true },
    { title: "Bilingual", description: "English & Spanish support", unique: false },
    { title: "Independent Restaurant Focus", description: "70% of market underserved", unique: true },
    { title: "5-Minute Setup", description: "Upload menu and go live", unique: false },
    { title: "QR + Conversational AI", description: "Combined experience", unique: true },
  ];

  const competitors = [
    { name: "ConverseNow", focus: "Voice ordering only", gap: "No KDS, no table ordering, no chat", funding: "$28.8M raised" },
    { name: "SoundHound", focus: "Enterprise voice AI", gap: "No table ordering, enterprise-only focus", funding: "Public company" },
    { name: "Presto", focus: "Drive-thru automation", gap: "QSR-only, no dine-in support", funding: "$90M+ raised" },
  ];

  const caseStudies = [
    {
      company: "Wendy's",
      locations: "500+",
      description: "Deploying AI drive-thru by end of 2025. Fresh AI already in 160+ locations.",
      source: "Restaurant Technology News",
    },
    {
      company: "Red Lobster",
      locations: "~500",
      description: "Partnering with SoundHound to automate phone lines across all locations.",
      source: "Restaurant Technology News",
    },
    {
      company: "Captain D's",
      locations: "525",
      description: "Deploying Presto Phoenix to handle drive-thru orders at all locations.",
      source: "NRN",
    },
    {
      company: "Applebee's/IHOP",
      locations: "Testing",
      description: "Dine Brands testing Voice AI Agents to handle customer orders over the phone.",
      source: "Food On Demand",
    },
  ];

  const sources = [
    { name: "National Restaurant Association", title: "Industry Statistics 2025", url: "https://restaurant.org/research-and-media/research/industry-statistics/" },
    { name: "Popmenu", title: "AI in Restaurants Report 2024 (79% AI Adoption)", url: "https://get.popmenu.com/toolkit/ai-in-restaurants" },
    { name: "Deloitte", title: "AI in Restaurants Survey 2025", url: "https://www.deloitte.com/us/en/insights/industry/retail-distribution/ai-in-restaurants.html" },
    { name: "SoundHound", title: "Voice AI ROI Calculator (760% ROI)", url: "https://www.soundhound.com/voice-ai-blog/760-annual-roi-with-voice-ai-for-phone-ordering/" },
    { name: "Market.us", title: "AI in QSR Market Report", url: "https://market.us/report/ai-in-quick-service-restaurants-market/" },
    { name: "360iResearch", title: "Restaurant Tech Solutions 2024-2030", url: "https://www.360iresearch.com/library/intelligence/restaurant-technology-solutions" },
    { name: "Restaurant Dive", title: "Labor Market Statistics", url: "https://www.restaurantdive.com/news/restaurant-labor-market-worker-shortage-in-6-key-statistics/694990/" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Investors | SommelierAI - AI for Restaurants"
        description="Market opportunity: $1.1T restaurant industry meets AI automation. Voice + chat ordering, kitchen display, bilingual support. See why investors are excited."
        keywords="restaurant AI investment, voice ordering AI, restaurant automation, kitchen display system, QR ordering, restaurant technology investment"
      />
      <Header />

      {/* Hero Section - Dramatic */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center pt-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/85" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-48 md:w-72 h-48 md:h-72 bg-secondary rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-64 md:w-96 h-64 md:h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>
        <div className="absolute inset-0 bg-[url('/images/pattern-dots.svg')] opacity-5" />

        <div className="container relative z-10 px-4">
          <div
            ref={heroAnimation.ref}
            className={`max-w-5xl mx-auto text-center space-y-4 sm:space-y-6 md:space-y-8 transition-all duration-1000 ${
              heroAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <Badge className="bg-secondary/90 text-secondary-foreground border-0 text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5 shadow-lg">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Investment Opportunity — Seed Round Open
            </Badge>

            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              The <span className="text-gold-gradient">$1.1T</span> Restaurant Industry
              <br />
              <span className="text-white/90">Is Desperate for AI</span>
            </h1>

            <p className="text-base sm:text-lg md:text-2xl text-white/85 max-w-3xl mx-auto leading-relaxed font-light">
              79% of restaurants are adopting AI. We're the only full-stack solution: 
              phone ordering, table QR, kitchen display—built for the 70% of restaurants 
              that are independent operators.
            </p>

            {/* Key Metrics Row */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 pt-4 md:pt-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-secondary">760%</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">Annual ROI</div>
              </div>
              <div className="w-px h-12 md:h-16 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-white">75%+</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">turnover rate crisis</div>
              </div>
              <div className="w-px h-12 md:h-16 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-secondary">7.6x</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">cheaper than staff</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 md:pt-6">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base sm:text-lg px-6 sm:px-8 group shadow-xl w-full sm:w-auto" asChild>
                <Link href="/contact">
                  Schedule Investor Call
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base sm:text-lg border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 w-full sm:w-auto" asChild>
                <Link href="/demo/restaurant">
                  <Zap className="mr-2 w-4 h-4 sm:w-5 sm:h-5" />
                  Try Live Demo
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator - hidden on mobile */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:block">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 rounded-full bg-white/50" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section
        ref={problemAnimation.ref}
        className="py-12 md:py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-background"
      >
        <div className="container">
          <div
            className={`text-center mb-8 md:mb-16 transition-all duration-700 ${
              problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-3 md:mb-4 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-0 text-xs">
              <AlertTriangle className="w-3 h-3 mr-1" />
              The Crisis
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              Restaurants Are <span className="text-red-600">Drowning</span>
            </h2>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Labor shortage, rising costs, and missed revenue—the industry is desperate for automation
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
            {painPoints.map((point, index) => (
              <Card
                key={index}
                className={`relative overflow-hidden border-red-200/50 dark:border-red-900/30 hover:shadow-xl transition-all duration-700 ${
                  problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500" />
                <CardContent className="pt-6 pb-4">
                  <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-4">
                    <point.icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="text-4xl font-black text-red-600 dark:text-red-400 mb-2">{point.stat}</div>
                  <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                  <p className="text-sm text-muted-foreground">{point.description}</p>
                  <p className="text-xs text-muted-foreground/70 mt-2">— {point.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section
        ref={solutionAnimation.ref}
        className="py-20 lg:py-28"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              solutionAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0">
              <Lightbulb className="w-3 h-3 mr-1" />
              The Solution
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              The Only <span className="text-primary">Full-Stack</span> Restaurant AI
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Phone → Table → Kitchen. One seamless system that handles everything.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {solutionPoints.map((point, index) => (
              <div
                key={index}
                className={`relative group transition-all duration-700 ${
                  solutionAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${point.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl`} />
                <Card className="relative h-full border-2 hover:border-primary/50 transition-colors">
                  <CardContent className="pt-8 pb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${point.color} flex items-center justify-center mb-5 shadow-lg`}>
                      <point.icon className="w-7 h-7 text-white" />
                </div>
                    <h3 className="text-xl font-bold mb-3">{point.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                  </CardContent>
                </Card>
                </div>
            ))}
            </div>

          {/* Product Demo Preview */}
          <div
            className={`mt-16 max-w-4xl mx-auto transition-all duration-700 ${
              solutionAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border bg-gradient-to-br from-primary/5 to-secondary/5 p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4">See It In Action</h3>
                  <p className="text-muted-foreground mb-6">
                    Try our live demo. Make a reservation, place a takeout order, or experience 
                    table-side QR ordering—just like your customers would.
                  </p>
                  <Button size="lg" className="group" asChild>
                    <Link href="/demo/restaurant">
                      Try Live Demo
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
              </div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-xl opacity-20 blur-2xl" />
                  <div className="relative bg-card rounded-xl p-6 shadow-lg border">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                        <UtensilsCrossed className="w-5 h-5 text-white" />
                </div>
                      <div>
                        <div className="font-semibold">SommelierAI</div>
                        <div className="text-xs text-muted-foreground">Restaurant Assistant</div>
              </div>
                </div>
                    <div className="space-y-3 text-sm">
                      <div className="bg-muted rounded-lg p-3">
                        "I'd like to make a reservation for 4 at 7pm tonight"
              </div>
                      <div className="bg-primary/10 rounded-lg p-3 text-primary">
                        "Perfect! I have a table for 4 available at 7pm. Can I get a name and phone number to confirm your reservation?"
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section
        ref={marketAnimation.ref}
        className="py-20 lg:py-28 bg-gradient-to-b from-primary/5 to-transparent"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-0">
              <TrendingUp className="w-3 h-3 mr-1" />
              Market Opportunity
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              A <span className="text-primary">Trillion-Dollar</span> Industry Ready for AI
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The largest industry in America meets the fastest-growing technology sector
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16">
            {marketStats.map((stat, index) => (
              <Card
                key={index}
                className={`text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-700 ${
                  marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-8 pb-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-7 h-7 text-primary" />
                </div>
                  <div className="text-4xl font-bold text-primary mb-2">
                    {stat.suffix !== "%" && stat.format !== "number" && "$"}
                    <AnimatedCounter 
                      end={stat.value} 
                      decimals={stat.value % 1 !== 0 ? 2 : 0} 
                      suffix={stat.suffix}
                    />
                </div>
                  <p className="font-medium mb-1">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className={`transition-all duration-700 ${marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "300ms" }}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">Restaurant Technology Market</h3>
                <p className="text-sm text-muted-foreground mb-4">$6.76B → $18.79B by 2030 (18.55% CAGR)</p>
                <ChartContainer config={restaurantTechChartConfig} className="h-[250px] w-full">
                  <AreaChart data={restaurantTechGrowthData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="restaurantTechGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${v}B`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#restaurantTechGradient)" />
                  </AreaChart>
                </ChartContainer>
                <a href="https://www.360iresearch.com/library/intelligence/restaurant-technology-solutions" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> 360iResearch (2024)
                </a>
              </CardContent>
            </Card>

            <Card className={`transition-all duration-700 ${marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "400ms" }}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">AI in Quick Service Restaurants</h3>
                <p className="text-sm text-muted-foreground mb-4">$915M → $12.05B by 2034 (29.4% CAGR)</p>
                <ChartContainer config={aiQsrChartConfig} className="h-[250px] w-full">
                  <BarChart data={aiQsrGrowthData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${v}B`} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ChartContainer>
                <a href="https://market.us/report/ai-in-quick-service-restaurants-market/" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> Market.us (2024)
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section
        ref={whyNowAnimation.ref}
        className="py-20 lg:py-28"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              whyNowAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-0">
              <Clock className="w-3 h-3 mr-1" />
              Timing
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why <span className="text-amber-600">Now</span> Is the Moment
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The labor crisis has made AI adoption not just attractive—but necessary
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {whyNowPoints.map((point, index) => (
              <Card
                key={index}
                className={`group hover:shadow-lg hover:border-primary/50 transition-all duration-700 ${
                  whyNowAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <point.icon className="w-6 h-6 text-white" />
                  </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold mb-2">{point.title}</h3>
                      <p className="text-muted-foreground mb-3 text-sm leading-relaxed">{point.description}</p>
                      <a
                        href={point.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {point.source}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Landscape */}
      <section
        ref={competitiveAnimation.ref}
        className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-background"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              competitiveAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 border-0">
              <Target className="w-3 h-3 mr-1" />
              Competitive Edge
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Competitors Do <span className="text-purple-600">One Thing</span>. We Do Everything.
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The only full-stack solution for independent restaurants—the 70% of market everyone ignores.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            {/* Our Advantages */}
            <div
              className={`transition-all duration-700 ${
                competitiveAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                SommelierAI Differentiation
              </h3>
              <div className="grid gap-3">
                    {competitiveAdvantages.map((advantage, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-4 rounded-xl ${
                      advantage.unique 
                        ? "bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20" 
                        : "bg-card border"
                    }`}
                  >
                    <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${advantage.unique ? "text-primary" : "text-green-500"}`} />
                    <div className="flex-1">
                      <span className="font-semibold">{advantage.title}</span>
                      {advantage.unique && (
                        <Badge className="ml-2 bg-primary/20 text-primary text-[10px] px-1.5 py-0">UNIQUE</Badge>
                      )}
                      <p className="text-sm text-muted-foreground">{advantage.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Competitor Gaps */}
            <div
              className={`transition-all duration-700 ${
                competitiveAnimation.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <h3 className="text-xl font-bold mb-6">Competitor Landscape</h3>
              <div className="space-y-4">
                {competitors.map((competitor, index) => (
                  <Card key={index} className="border-dashed">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold">{competitor.name}</span>
                        <Badge variant="outline" className="text-xs">{competitor.funding}</Badge>
                  </div>
                      <p className="text-sm text-muted-foreground mb-1">Focus: {competitor.focus}</p>
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Gap: {competitor.gap}
                  </p>
                </CardContent>
              </Card>
                ))}
              </div>

              <div className="mt-6 p-6 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-white">
                <h4 className="font-bold mb-2">The Underserved 70%</h4>
                <p className="text-white/90 text-sm">
                  Enterprise-focused competitors ignore independent restaurants—the <strong>70% of the market</strong> that 
                  desperately needs affordable AI solutions. We're built specifically for them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unit Economics */}
      <section
        ref={unitEconomicsAnimation.ref}
        className="py-20 lg:py-28"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-0">
              <DollarSign className="w-3 h-3 mr-1" />
              Unit Economics
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              The Numbers <span className="text-green-600">Work</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proven ROI that makes the decision obvious for restaurant operators
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {/* Cost Comparison Chart */}
            <Card className={`transition-all duration-700 ${unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">Annual Cost Comparison</h3>
                <p className="text-sm text-muted-foreground mb-4">AI is 7.6x more cost-effective than phone staff</p>
                <ChartContainer config={laborCostChartConfig} className="h-[200px] w-full">
                  <BarChart data={laborCostData} layout="vertical" margin={{ top: 10, right: 30, left: 100, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
                    <YAxis type="category" dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} width={100} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="cost" radius={[0, 8, 8, 0]}>
                      {laborCostData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
                <a href="https://www.soundhound.com/voice-ai-blog/760-annual-roi-with-voice-ai-for-phone-ordering/" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> SoundHound ROI Calculator
                </a>
              </CardContent>
            </Card>

            {/* Restaurant AI Adoption Chart */}
            <Card className={`transition-all duration-700 ${unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "100ms" }}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">Restaurant AI Adoption</h3>
                <p className="text-sm text-muted-foreground mb-4">79% of operators have adopted or are considering AI</p>
                <div className="h-[200px] w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={consumerPreferenceData} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={60} 
                        outerRadius={85} 
                        paddingAngle={3} 
                        dataKey="value"
                      >
                        {consumerPreferenceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center">
                    <div className="text-3xl font-bold text-primary">79%</div>
                    <div className="text-xs text-muted-foreground">Adopting AI</div>
                  </div>
                </div>
                <div className="flex justify-center gap-6 text-xs mt-2">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary" /> Adopting/Planning (79%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-muted" /> Not Yet (21%)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* ROI Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card
              className={`text-center bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200/50 dark:border-green-800/30 transition-all duration-700 ${
                unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <Percent className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <div className="text-4xl font-bold text-green-600 mb-2">760%</div>
                <p className="font-medium mb-1">Annual ROI</p>
                <p className="text-sm text-muted-foreground">SoundHound verified</p>
              </CardContent>
            </Card>

            <Card
              className={`text-center transition-all duration-700 ${
                unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <DollarSign className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-primary mb-2">$3-5K</div>
                <p className="font-medium mb-1">Monthly Savings</p>
                <p className="text-sm text-muted-foreground">Eliminating phone staff</p>
              </CardContent>
            </Card>

            <Card
              className={`text-center transition-all duration-700 ${
                unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-primary mb-2">5 min</div>
                <p className="font-medium mb-1">Setup Time</p>
                <p className="text-sm text-muted-foreground">Upload menu and go live</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section
        ref={caseStudiesAnimation.ref}
        className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-background"
      >
        <div className="container">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              caseStudiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-0">
              <Building2 className="w-3 h-3 mr-1" />
              Industry Validation
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Enterprise <span className="text-primary">Already Adopted</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Major chains are deploying AI at scale. Independent restaurants are next.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
            {caseStudies.map((study, index) => (
              <Card
                key={index}
                className={`transition-all duration-700 hover:shadow-xl ${
                  caseStudiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-6 pb-4">
                  <h3 className="text-xl font-bold mb-1">{study.company}</h3>
                  <div className="text-2xl font-bold text-primary mb-2">{study.locations}</div>
                  <p className="text-sm text-muted-foreground mb-2">{study.description}</p>
                  <p className="text-xs text-muted-foreground/70">— {study.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div
            className={`text-center p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 max-w-3xl mx-auto transition-all duration-700 ${
              caseStudiesAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <p className="text-lg italic text-muted-foreground mb-2">
              "If enterprise chains are deploying voice AI at 500+ locations, 
              the technology is proven. The question is: who will serve the{" "}
              <span className="font-bold text-primary">independent 70%</span>?"
            </p>
            <p className="text-sm text-muted-foreground">— That's exactly where we come in.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        ref={ctaAnimation.ref}
        className="py-24 lg:py-32 bg-gradient-to-br from-primary via-primary/95 to-primary/85 text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl" />
        </div>

        <div
          className={`container text-center max-w-4xl relative z-10 transition-all duration-700 ${
            ctaAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Badge className="mb-8 bg-secondary text-secondary-foreground border-0 text-sm px-5 py-2.5">
            <Sparkles className="w-4 h-4 mr-2" />
            Limited Partner Spots Available
          </Badge>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Learn More?
          </h2>

          <p className="text-xl md:text-2xl mb-10 text-white/85 leading-relaxed max-w-2xl mx-auto">
            Schedule a meeting to discuss investment opportunities, see our technology in action, 
            or explore partnership potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-10 group shadow-xl"
              asChild
            >
              <Link href="/contact">
                Schedule Investor Call
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg border-white/30 text-white hover:bg-white/10 px-10"
              asChild
            >
              <Link href="/demo/restaurant">
                Try Live Demo
              </Link>
            </Button>
          </div>

          <p className="text-sm text-white/60">
            Currently in beta with select restaurants. First close targeting Q2 2026.
          </p>
        </div>
      </section>

      {/* Sources Section */}
      <section className="py-16 bg-muted/30 border-t">
        <div className="container">
          <h3 className="text-xl font-bold mb-8 text-center">Research Sources & Citations</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto text-sm">
            {sources.map((source, index) => (
              <a
                key={index}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all"
              >
                <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">{source.name}</p>
                  <p className="text-muted-foreground text-xs">{source.title}</p>
                </div>
              </a>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-8">
            All statistics verified as of January 2026. Click any source to view original research.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
