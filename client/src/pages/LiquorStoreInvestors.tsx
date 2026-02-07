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
  ShoppingCart,
  ExternalLink,
  Phone,
  MessageSquare,
  Wine,
  AlertTriangle,
  Lightbulb,
  Building2,
  Percent,
  Calendar,
  Award,
  PhoneOff,
  UserX,
  HelpCircle,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// Data for charts - all sourced from verified research
const aiMarketGrowthData = [
  { year: "2024", value: 12.06 },
  { year: "2025", value: 15.17 },
  { year: "2026", value: 19.08 },
  { year: "2027", value: 24.00 },
  { year: "2028", value: 30.20 },
  { year: "2029", value: 38.00 },
  { year: "2030", value: 47.82 },
];

const retailChatbotData = [
  { year: "2023", value: 12 },
  { year: "2024", value: 18 },
  { year: "2025", value: 27 },
  { year: "2026", value: 40 },
  { year: "2027", value: 55 },
  { year: "2028", value: 72 },
];

const costComparisonData = [
  { name: "AI Chatbot", cost: 0.5, fill: "hsl(var(--primary))" },
  { name: "Human Agent", cost: 6.0, fill: "hsl(var(--muted-foreground))" },
];

const customerPreferenceData = [
  { name: "Want Personalized Experience", value: 65, fill: "hsl(var(--primary))" },
  { name: "Generic Experience OK", value: 35, fill: "hsl(var(--muted))" },
];

// Chart configurations
const aiMarketChartConfig = {
  value: { label: "Market Size ($B)", color: "hsl(var(--primary))" },
};

const chatbotChartConfig = {
  value: { label: "Spending ($B)", color: "hsl(var(--secondary))" },
};

const costChartConfig = {
  cost: { label: "Cost per Interaction", color: "hsl(var(--primary))" },
};

export default function LiquorStoreInvestors() {
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const problemAnimation = useScrollAnimation({ threshold: 0.15 });
  const solutionAnimation = useScrollAnimation({ threshold: 0.15 });
  const marketAnimation = useScrollAnimation({ threshold: 0.15 });
  const whyNowAnimation = useScrollAnimation({ threshold: 0.15 });
  const competitiveAnimation = useScrollAnimation({ threshold: 0.15 });
  const tractionAnimation = useScrollAnimation({ threshold: 0.15 });
  const unitEconomicsAnimation = useScrollAnimation({ threshold: 0.15 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.15 });

  const painPoints = [
    {
      icon: PhoneOff,
      title: "Missed Phone Calls = Lost Revenue",
      stat: "30%+",
      description: "of phone calls go unanswered during peak hours. Each missed call is a lost sale averaging $50-200.",
      source: "Industry research",
    },
    {
      icon: UserX,
      title: "Overwhelmed Customers Leave",
      stat: "65%",
      description: "of liquor retail customers prefer brands offering personalized shopping experiences. Without guidance, they leave.",
      source: "WiFi Talents Research, 2024",
    },
    {
      icon: HelpCircle,
      title: "Staff Can't Be Experts on Everything",
      stat: "15,000+",
      description: "SKUs in average liquor store. Staff can't know pairing suggestions, tasting notes, and cocktail recipes for all.",
    },
  ];

  const solutionPoints = [
    {
      icon: Phone,
      title: "AI Answers Every Call",
      description: "Never miss an order. AI takes pickup orders, answers questions, and provides recommendations 24/7.",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: MessageSquare,
      title: "In-Store AI Sommelier",
      description: "Customers scan QR code for instant expert recommendations, food pairings, and cocktail recipes.",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Wine,
      title: "Works With Your Inventory",
      description: "Recommendations from products you actually have in stock. No more 'we don't carry that.'",
      color: "from-amber-500 to-amber-600",
    },
  ];

  const marketStats = [
    { value: 280, suffix: "B+", label: "US Alcohol Beverage Market", icon: ShoppingCart, source: "2024, 4.5% CAGR" },
    { value: 45649, suffix: "", label: "Liquor Stores in the US", icon: Building2, source: "IBISWorld 2025", format: "number" },
    { value: 47.82, suffix: "B", label: "AI Customer Service (2030)", icon: Zap, source: "MarketsandMarkets" },
    { value: 25.8, suffix: "%", label: "AI Market CAGR", icon: TrendingUp, source: "2024-2030" },
  ];

  const whyNowPoints = [
    {
      icon: AlertTriangle,
      title: "Industry 15 Years Behind",
      description: "Wine retail is 'massively behind' in data insights and consumer behavior tech that other e-commerce had 15 years ago.",
      source: "Danny Cooper, CIO Virgin Wines (DB Conference 2025)",
      sourceUrl: "https://www.vinetur.com/en/2025101392156/wine-industry-lags-15-years-behind-in-tech-adoption-experts-warn-at-db-conference.html",
    },
    {
      icon: Clock,
      title: "Customers Want AI Now",
      description: "65% of liquor retail customers prefer personalized shopping experiences. AI provides instant, knowledgeable recommendations.",
      source: "WiFi Talents Research, 2024",
      sourceUrl: "https://wifitalents.com/customer-experience-in-the-liquor-industry-statistics/",
    },
    {
      icon: Users,
      title: "Gen Z & Millennials are Buyers",
      description: "Young adults find wine selection overwhelming. They want guidance but feel embarrassed to ask staff. AI solves this.",
      source: "Wine Market Council, 2024",
      sourceUrl: "https://www.winebusiness.com/news/article/294194",
    },
    {
      icon: BarChart3,
      title: "12x Cost Advantage",
      description: "$0.50 AI interaction cost vs $6.00 human agent cost per customer conversation. Massive margin improvement.",
      source: "Industry Research, 2025",
      sourceUrl: "https://www.fullview.io/blog/ai-chatbot-statistics",
    },
  ];

  const competitiveAdvantages = [
    { title: "Voice & Phone AI", description: "Only solution with phone ordering AI", unique: true },
    { title: "In-Store QR Experience", description: "AI sommelier on customer's phone", unique: true },
    { title: "Inventory-Aware", description: "Recommends from actual stock", unique: false },
    { title: "Bilingual", description: "English & Spanish support", unique: false },
    { title: "5-Minute Setup", description: "No technical expertise needed", unique: false },
    { title: "Cocktail Recipes", description: "Using products you sell", unique: true },
  ];

  const competitors = [
    { name: "City Hive", focus: "E-commerce, web ordering", gap: "No phone AI, no in-store" },
    { name: "Bottle POS", focus: "Point of sale system", gap: "No AI recommendations" },
    { name: "Generic Chatbots", focus: "Basic Q&A", gap: "Not wine/spirit specialized" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Investors | SommelierAI - AI for Liquor Stores"
        description="Market opportunity: $280B alcohol market meets $47.8B AI revolution. Voice-enabled AI for liquor stores. First mover in a market ready for disruption."
        keywords="liquor store AI investment, retail AI opportunity, voice AI investment, sommelier AI investors"
      />
      <Header />

      {/* Hero Section - More Dramatic */}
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
              The <span className="text-gold-gradient">$280B</span> Alcohol Market
              <br />
              <span className="text-white/90">Hasn't Met AI Yet</span>
            </h1>

            <p className="text-base sm:text-lg md:text-2xl text-white/85 max-w-3xl mx-auto leading-relaxed font-light">
              We're building the AI layer for 45,000+ liquor stores. Voice ordering, 
              in-store recommendations, and inventory intelligence—starting with the verticals 
              that everyone else forgot.
            </p>

            {/* Key Metrics Row */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8 pt-4 md:pt-6">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-secondary">$0.50</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">AI cost per interaction</div>
              </div>
              <div className="w-px h-12 md:h-16 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-white">12x</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">cheaper than human</div>
              </div>
              <div className="w-px h-12 md:h-16 bg-white/20 hidden sm:block" />
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-5xl font-bold text-secondary">15yr</div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">industry tech lag</div>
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
                <Link href="/demo/liquorstoreai">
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
              The Problem
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
              Liquor Stores Are <span className="text-red-600">Bleeding Revenue</span>
            </h2>
            <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Every day, stores lose customers to overwhelm, missed calls, and lack of expertise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 max-w-6xl mx-auto">
            {painPoints.map((point, index) => (
              <Card
                key={index}
                className={`relative overflow-hidden border-red-200/50 dark:border-red-900/30 hover:shadow-xl transition-all duration-700 ${
                  problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500" />
                <CardContent className="pt-6 pb-4 md:pt-8 md:pb-6">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-3 md:mb-5">
                    <point.icon className="w-5 h-5 md:w-7 md:h-7 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="text-3xl md:text-5xl font-black text-red-600 dark:text-red-400 mb-2 md:mb-3">{point.stat}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{point.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{point.description}</p>
                  {point.source && (
                    <p className="text-[10px] md:text-xs text-muted-foreground/70 mt-2 md:mt-3">— {point.source}</p>
                  )}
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
              AI That <span className="text-primary">Works Where Staff Can't</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              SommelierAI handles the phone, guides customers in-store, and never forgets a product detail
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
                    Try our live demo. Ask for wine recommendations, cocktail recipes, or place a pickup order—
                    just like your customers would.
                  </p>
                  <Button size="lg" className="group" asChild>
                    <Link href="/demo/liquorstoreai">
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
                        <Wine className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">SommelierAI</div>
                        <div className="text-xs text-muted-foreground">AI Assistant</div>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="bg-muted rounded-lg p-3">
                        "I'm looking for a red wine for beef stew, around $20"
                      </div>
                      <div className="bg-primary/10 rounded-lg p-3 text-primary">
                        "Perfect! For beef stew, I'd recommend our <strong>Louis Jadot Bourgogne Pinot Noir</strong> at $18.99. 
                        Its earthy notes complement slow-cooked beef beautifully. Would you like me to set one aside for pickup?"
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
              Two Massive Markets <span className="text-primary">Converging</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Traditional retail meets AI customer service—we're at the intersection
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto mb-12 md:mb-16">
            {marketStats.map((stat, index) => (
              <Card
                key={index}
                className={`text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-700 ${
                  marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="pt-4 pb-4 md:pt-8 md:pb-6 px-2 md:px-6">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 md:mb-4">
                    <stat.icon className="w-5 h-5 md:w-7 md:h-7 text-primary" />
                  </div>
                  <div className="text-2xl md:text-4xl font-bold text-primary mb-1 md:mb-2">
                    {stat.suffix !== "%" && stat.format !== "number" && "$"}
                    <AnimatedCounter 
                      end={stat.value} 
                      decimals={stat.value % 1 !== 0 ? 2 : 0} 
                      suffix={stat.suffix}
                      separator={stat.format === "number" ? "," : undefined}
                    />
                  </div>
                  <p className="font-medium text-xs md:text-base mb-0.5 md:mb-1">{stat.label}</p>
                  <p className="text-[10px] md:text-xs text-muted-foreground">{stat.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts - scrollable on mobile */}
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            <Card className={`transition-all duration-700 ${marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "300ms" }}>
              <CardContent className="pt-4 md:pt-6 px-3 md:px-6">
                <h3 className="text-base md:text-lg font-semibold mb-1">AI Customer Service Market</h3>
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">$12.06B → $47.82B by 2030 (25.8% CAGR)</p>
                <div className="overflow-x-auto -mx-3 px-3 md:mx-0 md:px-0">
                  <ChartContainer config={aiMarketChartConfig} className="h-[200px] md:h-[250px] w-full min-w-[300px]">
                    <AreaChart data={aiMarketGrowthData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="aiMarketGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} tickFormatter={(v) => `$${v}B`} width={45} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#aiMarketGradient)" />
                    </AreaChart>
                  </ChartContainer>
                </div>
                <a href="https://www.marketsandmarkets.com/Market-Reports/ai-for-customer-service-market-244430169.html" target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> MarketsandMarkets (Feb 2025)
                </a>
              </CardContent>
            </Card>

            <Card className={`transition-all duration-700 ${marketAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "400ms" }}>
              <CardContent className="pt-4 md:pt-6 px-3 md:px-6">
                <h3 className="text-base md:text-lg font-semibold mb-1">Retail Chatbot Spending</h3>
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">$12B → $72B by 2028 (6x growth)</p>
                <div className="overflow-x-auto -mx-3 px-3 md:mx-0 md:px-0">
                  <ChartContainer config={chatbotChartConfig} className="h-[200px] md:h-[250px] w-full min-w-[300px]">
                    <BarChart data={retailChatbotData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} />
                      <YAxis tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} tickFormatter={(v) => `$${v}B`} width={45} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ChartContainer>
                </div>
                <a href="https://www.juniperresearch.com/press/retail-spend-over-chatbots-to-reach-12bn-globally/" target="_blank" rel="noopener noreferrer" className="text-[10px] md:text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> Juniper Research (2023)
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
              Market conditions have never been more favorable for AI-powered retail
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
              No One Owns <span className="text-purple-600">Voice AI</span> for Liquor
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Competitors focus on e-commerce or POS. We own the phone and in-store experience.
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
                        <Badge variant="outline" className="text-xs">{competitor.focus}</Badge>
                      </div>
                      <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        Gap: {competitor.gap}
                      </p>
              </CardContent>
            </Card>
                ))}
              </div>

              <div className="mt-6 p-6 rounded-xl bg-gradient-to-br from-primary to-primary/80 text-white">
                <h4 className="font-bold mb-2">First-Mover Window</h4>
                <p className="text-white/90 text-sm">
                  The wine industry is 15 years behind other retail in tech adoption. 
                  This creates a <strong>12-18 month window</strong> to establish category leadership 
                  before larger players notice the opportunity.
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
              AI dramatically reduces cost-per-interaction while improving customer satisfaction
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {/* Cost Comparison Chart */}
            <Card className={`transition-all duration-700 ${unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">Cost Per Interaction</h3>
                <p className="text-sm text-muted-foreground mb-4">AI is 12x more cost-effective than human agents</p>
                <ChartContainer config={costChartConfig} className="h-[200px] w-full">
                  <BarChart data={costComparisonData} layout="vertical" margin={{ top: 10, right: 30, left: 80, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickFormatter={(v) => `$${v}`} domain={[0, 7]} />
                    <YAxis type="category" dataKey="name" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} width={80} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="cost" radius={[0, 8, 8, 0]}>
                      {costComparisonData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
                <a href="https://www.fullview.io/blog/ai-chatbot-statistics" target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-2">
                  <ExternalLink className="w-3 h-3" /> Fullview Research (2025)
                </a>
              </CardContent>
            </Card>

            {/* Customer Preference Chart */}
            <Card className={`transition-all duration-700 ${unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "100ms" }}>
              <CardContent className="pt-6">
                <h3 className="text-lg font-semibold mb-1">Customer Expectations</h3>
                <p className="text-sm text-muted-foreground mb-4">65% of liquor customers want personalized experiences</p>
                <div className="h-[200px] w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={customerPreferenceData} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={60} 
                        outerRadius={85} 
                        paddingAngle={3} 
                        dataKey="value"
                      >
                        {customerPreferenceData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute text-center">
                    <div className="text-3xl font-bold text-primary">65%</div>
                    <div className="text-xs text-muted-foreground">Want Personal</div>
                  </div>
                </div>
                <div className="flex justify-center gap-6 text-xs mt-2">
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-primary" /> Want Personalized (65%)</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-muted" /> Generic OK (35%)</span>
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
                <div className="text-4xl font-bold text-green-600 mb-2">$3.50</div>
                <p className="font-medium mb-1">Return per $1</p>
                <p className="text-sm text-muted-foreground">Average ROI on AI investment</p>
              </CardContent>
            </Card>

            <Card
              className={`text-center transition-all duration-700 ${
                unitEconomicsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="pt-8 pb-6">
                <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="font-medium mb-1">Always Available</p>
                <p className="text-sm text-muted-foreground">Never miss a call or customer</p>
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
                <p className="text-sm text-muted-foreground">Upload inventory and go live</p>
              </CardContent>
            </Card>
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
              <Link href="/demo/liquorstoreai">
                Try Live Demo
              </Link>
            </Button>
          </div>

          <p className="text-sm text-white/60">
            Currently in beta with select liquor stores. First close targeting Q2 2026.
          </p>
        </div>
      </section>

      {/* Sources Section */}
      <section className="py-16 bg-muted/30 border-t">
        <div className="container">
          <h3 className="text-xl font-bold mb-8 text-center">Research Sources & Citations</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto text-sm">
            <a href="https://www.marketsandmarkets.com/Market-Reports/ai-for-customer-service-market-244430169.html" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">MarketsandMarkets</p>
                <p className="text-muted-foreground text-xs">AI Customer Service Market Report 2024-2030</p>
              </div>
            </a>
            <a href="https://www.theiwsr.com/insight/iwsr-projects-alcohol-ecommerce-channel-to-surpass-36-billion-by-2028/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">IWSR</p>
                <p className="text-muted-foreground text-xs">Alcohol E-Commerce Projections (Feb 2025)</p>
              </div>
            </a>
            <a href="https://www.ibisworld.com/united-states/industry/beer-wine-liquor-stores/1051/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">IBISWorld</p>
                <p className="text-muted-foreground text-xs">Beer, Wine & Liquor Stores Industry 2025</p>
              </div>
            </a>
            <a href="https://www.juniperresearch.com/press/retail-spend-over-chatbots-to-reach-12bn-globally/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Juniper Research</p>
                <p className="text-muted-foreground text-xs">Retail Chatbot Spending Forecast 2023-2028</p>
              </div>
            </a>
            <a href="https://www.fullview.io/blog/ai-customer-service-stats" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Fullview Research</p>
                <p className="text-muted-foreground text-xs">80+ AI Customer Service Statistics (2025)</p>
              </div>
            </a>
            <a href="https://www.vinetur.com/en/2025101392156/wine-industry-lags-15-years-behind-in-tech-adoption-experts-warn-at-db-conference.html" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">Vinetur / DB Conference</p>
                <p className="text-muted-foreground text-xs">Wine Industry Tech Adoption Report (Oct 2025)</p>
              </div>
            </a>
            <a href="https://wifitalents.com/customer-experience-in-the-liquor-industry-statistics/" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 p-4 rounded-xl bg-card border hover:border-primary hover:shadow-md transition-all">
              <ExternalLink className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold">WiFi Talents Research</p>
                <p className="text-muted-foreground text-xs">Customer Experience in Liquor Industry (2024)</p>
              </div>
            </a>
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
