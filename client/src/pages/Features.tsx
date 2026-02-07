import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Mic,
  Brain,
  BarChart3,
  QrCode,
  Globe,
  Upload,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import MarketingCtaBand from "@/components/MarketingCtaBand";

export default function Features() {
  const features = [
    {
      icon: Mic,
      category: "Voice Experience",
      title: "Natural Voice and Text Conversations",
      description:
        "Guests can ask questions naturally and get fast, context-aware answers in the channel they prefer.",
      benefits: [
        "Understands follow-up questions",
        "Supports voice and text",
        "Keeps conversational context",
      ],
    },
    {
      icon: Brain,
      category: "Recommendation Intelligence",
      title: "Personalized Suggestions from Your Catalog",
      description:
        "Recommendations are based on your inventory or menu, customer preferences, and price range.",
      benefits: [
        "Budget-aware recommendations",
        "Flavor and preference matching",
        "Relevant alternatives when items are unavailable",
      ],
    },
    {
      icon: Upload,
      category: "Catalog Operations",
      title: "Fast Inventory and Menu Setup",
      description:
        "Upload CSV files and keep product or menu data current without heavy implementation work.",
      benefits: [
        "Bulk CSV import",
        "Category and attribute mapping",
        "Simple update workflows",
      ],
    },
    {
      icon: QrCode,
      category: "In-Store Activation",
      title: "Branded QR Experiences",
      description:
        "Generate and deploy QR touchpoints in minutes for self-service product discovery and ordering.",
      benefits: [
        "Location-specific QR codes",
        "Printable assets",
        "Scan and engagement tracking",
      ],
    },
    {
      icon: Globe,
      category: "Language Coverage",
      title: "English and Spanish Support",
      description:
        "Serve more customers clearly in their preferred language with one consistent system.",
      benefits: [
        "Bilingual customer support",
        "Consistent product guidance",
        "Smooth language switching",
      ],
    },
    {
      icon: BarChart3,
      category: "Performance Insights",
      title: "Actionable Analytics",
      description:
        "Track conversation quality, demand trends, and conversion signals to improve operations.",
      benefits: [
        "Usage and engagement metrics",
        "Top intent and product visibility",
        "Optimization opportunities by location",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Features | SommelierAI"
        description="Explore SommelierAI features for liquor stores and restaurants: voice AI, recommendations, QR workflows, bilingual support, and analytics."
      />
      <Header />

      <main id="main-content">
        <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-muted/40 border-b border-border/60">
          <div className="container text-center max-w-4xl">
            <Badge className="mb-4 bg-secondary/15 text-secondary border-secondary/30">
              Product Capabilities
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Built for real service pressure, not demo conditions
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Every feature is designed to reduce missed opportunities during busy
              shifts while keeping the guest experience clear and fast.
            </p>
            <Button size="lg" asChild>
              <Link href="/contact">
                Book Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container max-w-6xl">
            <SectionHeading
              title="Core Feature Areas"
              description="A practical feature set covering guest conversations, product intelligence, and operational visibility."
            />

            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <Card key={feature.title} className="border border-border/60 shadow-none">
                    <CardContent className="p-7">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <Badge variant="outline" className="mb-2 text-xs">
                            {feature.category}
                          </Badge>
                          <h2 className="text-2xl font-semibold leading-tight">{feature.title}</h2>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-5">{feature.description}</p>

                      <div className="space-y-2">
                        {feature.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-secondary mt-1 shrink-0" />
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-muted/30 border-y border-border/50">
          <div className="container max-w-5xl">
            <SectionHeading
              title="How Rollout Works"
              description="A straightforward four-step implementation path for store and restaurant teams."
            />

            <div className="grid md:grid-cols-4 gap-5">
              {[
                {
                  step: "01",
                  title: "Upload Data",
                  description: "Import your inventory or menu using CSV templates.",
                },
                {
                  step: "02",
                  title: "Configure",
                  description: "Set channels, language support, and recommendation logic.",
                },
                {
                  step: "03",
                  title: "Launch",
                  description: "Deploy QR touchpoints and activate guest conversations.",
                },
                {
                  step: "04",
                  title: "Optimize",
                  description: "Review analytics and tune for conversion and speed.",
                },
              ].map((step) => (
                <Card key={step.step} className="border border-border/60 shadow-none">
                  <CardContent className="p-6 text-center">
                    <p className="text-xs tracking-[0.18em] uppercase text-secondary font-medium mb-2">
                      Step {step.step}
                    </p>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <MarketingCtaBand
          badgeText="Next Step"
          title="See the workflows with your own data"
          description="In a short session, we can map your current process and show where the system improves speed and conversion."
          buttonText="Book Demo"
          note="We can also review a sample menu or inventory file live."
        />
      </main>

      <Footer />
    </div>
  );
}
