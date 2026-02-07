import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { SEO } from "@/components/SEO";
import { ArrowRight, Check, Phone, QrCode, Wine, ClipboardList } from "lucide-react";
import { Link } from "wouter";
import SectionHeading from "@/components/SectionHeading";
import MarketingCtaBand from "@/components/MarketingCtaBand";

export default function PricingHub() {
  const liquorPlans = [
    {
      name: "Phone Ordering AI",
      price: "$149",
      icon: Phone,
      summary: "AI answers calls and sends order details by SMS.",
    },
    {
      name: "In-Store AI Sommelier",
      price: "$149",
      icon: Wine,
      summary: "QR-based recommendations from your live inventory.",
    },
    {
      name: "Complete Bundle",
      price: "$249",
      icon: Check,
      summary: "Phone and in-store tools with monthly savings.",
      featured: true,
    },
  ];

  const restaurantPlans = [
    {
      name: "Phone AI",
      price: "$99",
      icon: Phone,
      summary: "Reservations and takeout calls handled 24/7.",
    },
    {
      name: "Table QR Ordering",
      price: "$99",
      icon: QrCode,
      summary: "Guests order from the table without waiting.",
    },
    {
      name: "Kitchen Display",
      price: "$49",
      icon: ClipboardList,
      summary: "All channels flow into one prioritized screen.",
    },
    {
      name: "Complete Bundle",
      price: "$199",
      icon: Check,
      summary: "Full stack bundle with monthly savings.",
      featured: true,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Pricing | SommelierAI"
        description="Compare pricing for Liquor Store AI and Restaurant AI. Transparent monthly plans, bundle options, and no long-term contracts."
        keywords="SommelierAI pricing, liquor store AI pricing, restaurant AI pricing"
      />
      <Header />

      <main id="main-content">
        <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-muted/35 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <Badge className="mb-4 bg-secondary/15 text-secondary border-secondary/30">
              Pricing
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
              Choose your workflow and pricing model
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Same platform foundation, specialized by industry. Month-to-month
              plans with clear module-level options.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container max-w-6xl">
            <SectionHeading
              title="Compare by Industry"
              description="Select your business type to view module pricing and bundled options."
            />

            <Tabs defaultValue="liquor" className="w-full">
              <TabsList className="mx-auto h-10 rounded-lg bg-card border border-border/70 p-1">
                <TabsTrigger value="liquor" className="px-5 rounded-lg">
                  Liquor Store AI
                </TabsTrigger>
                <TabsTrigger value="restaurant" className="px-5 rounded-lg">
                  Restaurant AI
                </TabsTrigger>
              </TabsList>

              <TabsContent value="liquor" className="mt-8">
                <div className="grid md:grid-cols-3 gap-5 text-left mb-7">
                  {liquorPlans.map((plan) => {
                    const Icon = plan.icon;
                    return (
                      <Card
                        key={plan.name}
                        className={`h-full border border-border/60 shadow-none ${
                          plan.featured ? "border-primary/45 ring-1 ring-primary/15" : ""
                        }`}
                      >
                        <CardHeader className="pb-2">
                          {plan.featured ? <Badge className="w-fit mb-1">Best Value</Badge> : null}
                          <CardTitle className="text-lg flex items-center gap-2">
                            <Icon className="w-5 h-5 text-primary" />
                            {plan.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-3xl font-bold mb-2">
                            {plan.price}
                            <span className="text-sm text-muted-foreground">/mo</span>
                          </p>
                          <p className="text-sm text-muted-foreground mb-3">{plan.summary}</p>
                          {plan.featured ? (
                            <p className="text-xs font-medium text-primary">Includes both modules</p>
                          ) : null}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button asChild size="lg" className="min-w-64">
                    <Link href="/liquor-store/pricing">
                      View Full Liquor Pricing
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="min-w-56">
                    <Link href="/contact">Book Demo</Link>
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="restaurant" className="mt-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 text-left mb-7">
                  {restaurantPlans.map((plan) => {
                    const Icon = plan.icon;
                    return (
                      <Card
                        key={plan.name}
                        className={`h-full border border-border/60 shadow-none ${
                          plan.featured ? "border-primary/45 ring-1 ring-primary/15" : ""
                        }`}
                      >
                        <CardHeader className="pb-2">
                          {plan.featured ? <Badge className="w-fit mb-1">Best Value</Badge> : null}
                          <CardTitle className="text-base flex items-center gap-2">
                            <Icon className="w-4 h-4 text-primary" />
                            {plan.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-2xl font-bold mb-2">
                            {plan.price}
                            <span className="text-sm text-muted-foreground">/mo</span>
                          </p>
                          <p className="text-sm text-muted-foreground mb-3">{plan.summary}</p>
                          {plan.featured ? (
                            <p className="text-xs font-medium text-primary">All three modules included</p>
                          ) : null}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button asChild size="lg" className="min-w-72">
                    <Link href="/restaurant/pricing">
                      View Full Restaurant Pricing
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="min-w-56">
                    <Link href="/contact">Book Demo</Link>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>

            <p className="text-sm text-muted-foreground mt-8 text-center">
              Need help choosing?{" "}
              <Link href="/contact" className="text-primary underline underline-offset-4">
                Book a demo
              </Link>{" "}
              and we will map the best setup for your current workflow.
            </p>
          </div>
        </section>

        <MarketingCtaBand
          badgeText="Need Help Choosing?"
          title="We can map pricing to your operations"
          description="Share your current call volume and service model, and we will recommend the right plan structure."
          buttonText="Book Demo"
          note="No long-term contract required."
        />
      </main>

      <Footer />
    </div>
  );
}
