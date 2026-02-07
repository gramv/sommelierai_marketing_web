import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Wine, UtensilsCrossed, ArrowRight, CirclePlay } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import SectionHeading from "@/components/SectionHeading";
import MarketingCtaBand from "@/components/MarketingCtaBand";

export default function DemoLanding() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Product Demos | SommelierAI"
        description="Explore interactive demos for SommelierAI Liquor Store AI and Restaurant AI workflows."
      />
      <Header />

      <main id="main-content" className="flex-1">
        <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-muted/35 border-b border-border/60">
          <div className="container text-center max-w-4xl">
            <Badge className="mb-4 bg-secondary/15 text-secondary border-secondary/30">
              <CirclePlay className="w-3 h-3 mr-1" />
              Interactive Demos
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Try the product experience directly
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Pick the workflow that matches your business and explore how guests
              interact with SommelierAI in real time.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container max-w-5xl">
            <SectionHeading
              title="Select a Demo"
              description="Each demo reflects practical usage patterns for its business type."
            />

            <div className="grid md:grid-cols-2 gap-7">
              <Card className="border border-border/60 shadow-none h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Wine className="w-7 h-7 text-primary" />
                  </div>

                  <h2 className="text-2xl font-semibold mb-3">Liquor Store AI</h2>
                  <p className="text-muted-foreground mb-5">
                    Explore recommendation flows, pairing guidance, and product discovery
                    tied to real inventory data.
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground mb-6">
                    <p>In-store QR guidance</p>
                    <p>Voice and text interactions</p>
                    <p>Inventory-aware recommendations</p>
                  </div>

                  <Button className="mt-auto group" asChild>
                    <Link href="/demo/liquorstoreai">
                      Open Liquor Store Demo
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-border/60 shadow-none h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <UtensilsCrossed className="w-7 h-7 text-primary" />
                  </div>

                  <h2 className="text-2xl font-semibold mb-3">Restaurant AI</h2>
                  <p className="text-muted-foreground mb-5">
                    Test table-ordering conversations and ordering workflows that
                    connect to kitchen operations.
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground mb-6">
                    <p>Table QR ordering</p>
                    <p>Menu guidance and clarifications</p>
                    <p>Operational handoff visibility</p>
                  </div>

                  <Button className="mt-auto group" asChild>
                    <Link href="/demo/restaurant">
                      Open Restaurant Demo
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <MarketingCtaBand
          badgeText="Need a Guided Walkthrough?"
          title="We can run a live demo with your real use case"
          description="If you want to see specific flows, we can tailor a walkthrough to your inventory or menu."
          buttonText="Book Demo"
        />
      </main>

      <Footer />
    </div>
  );
}
