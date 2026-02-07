import { Card, CardContent } from "@/components/ui/card";
import { Phone, Wine, UtensilsCrossed, Quote, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import MarketingCtaBand from "@/components/MarketingCtaBand";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  const storyAnimation = useScrollAnimation({ threshold: 0.2 });
  const problemAnimation = useScrollAnimation({ threshold: 0.2 });
  const whyAnimation = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="About SommelierAI | Built for Store Owners"
        description="Built by someone who worked the floor. AI for liquor stores and restaurants that actually solves real problems: missed calls, overwhelmed customers."
        keywords="about SommelierAI, liquor store AI, restaurant AI, retail AI story"
      />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-14 lg:pt-32 lg:pb-20 min-h-[46vh] lg:min-h-[56vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/shared/About.jpg"
            srcSet="/images/shared/About-640.jpg 640w, /images/shared/About-1280.jpg 1280w, /images/shared/About.jpg 1920w"
            sizes="100vw"
            alt="About page background"
            className="w-full h-full object-cover object-top sm:object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/45" />
        </div>

        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto px-4">
            <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-white/75 mb-4">
              Built by operators, not theorists
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 text-white">
              We built SommelierAI for the busiest hour of your day
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed">
              Real floor experience shaped every workflow. The goal is simple: help teams
              serve more guests without adding operational chaos.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section ref={storyAnimation.ref} className="py-16 lg:py-24 bg-muted/30">
        <div
          className={`container max-w-5xl transition-all duration-700 ${
            storyAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <Quote className="w-10 h-10 text-secondary mb-5" />
              <p
                className="text-2xl font-medium mb-6 leading-relaxed text-foreground"
                style={{ fontFamily: "'Fraunces', serif" }}
              >
                "Most tools looked good in demos but failed during rush hour. We built
                this one for the real shift."
              </p>

              <div className="space-y-5 text-base lg:text-lg text-muted-foreground leading-relaxed">
                <p>
                  The first problem was always the same: staff had to choose between
                  helping people in person and answering calls.
                </p>

                <p>
                  The second problem was decision fatigue. Guests faced long menus and
                  endless shelves without guidance, then left without buying.
                </p>

                <p>
                  The third problem was service timing. Missed reservations, slow
                  ordering, and repetitive questions ate into revenue.
                </p>
              </div>
            </div>

            <Card className="border border-border/60 shadow-none bg-background">
              <CardContent className="p-7 lg:p-8">
                <h3 className="text-xl font-semibold mb-4">What We Believe</h3>
                <div className="space-y-4">
                  {[
                    "AI should adapt to your existing process, not force a new one.",
                    "Customer conversations should feel natural and useful, not scripted.",
                    "Setup should be measured in minutes, not weeks.",
                    "Pricing should be straightforward and month-to-month.",
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-1 shrink-0" />
                      <p className="text-sm lg:text-base text-muted-foreground">{point}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 border-l-2 border-secondary/60 pl-5 py-1">
            <p className="text-base lg:text-lg font-medium text-foreground">
              We are not replacing teams. We are protecting revenue when teams are at
              capacity.
            </p>
          </div>
        </div>
      </section>

      {/* The Problems We Solve */}
      <section ref={problemAnimation.ref} className="py-16 lg:py-24">
        <div className="container max-w-5xl">
          <div
            className={`transition-all duration-700 ${
              problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <SectionHeading
              title="The Problems We Solve"
              description="Three consistent failure points across stores and restaurants became the foundation for our product."
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card
              className={`border border-border/60 shadow-none transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Missed Calls</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Customers rarely wait. If a call is missed during a rush, that order usually
                  goes to the next option.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`border border-border/60 shadow-none transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Wine className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Overwhelmed Customers</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Too many options and too little guidance means lower confidence and smaller
                  baskets.
                </p>
              </CardContent>
            </Card>

            <Card
              className={`border border-border/60 shadow-none transition-all duration-700 ${
                problemAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <UtensilsCrossed className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Rush Hour Chaos</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  When traffic spikes, routine guest questions and order capture overload the
                  team and delay service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section ref={whyAnimation.ref} className="py-16 lg:py-24 bg-muted/30">
        <div className="container max-w-4xl">
          <div
            className={`transition-all duration-700 ${
              whyAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <SectionHeading
              title="Why SommelierAI Is Different"
              description="Everything is built around operating reality: constrained teams, live inventory, and immediate ROI."
            />
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Built for your inventory and menu",
                description:
                  "Recommendations come from what you actually stock and serve, not a generic dataset.",
              },
              {
                title: "Setup in minutes",
                description:
                  "Upload your catalog or menu, publish QR, and go live without heavy implementation work.",
              },
              {
                title: "Natural conversation",
                description:
                  "Guests can use voice or text and get clear suggestions without rigid scripts.",
              },
              {
                title: "English and Spanish",
                description:
                  "Serve more customers in their preferred language with consistent product guidance.",
              },
              {
                title: "No long-term contracts",
                description:
                  "Straightforward month-to-month pricing built for owner-operator decisions.",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className={`border border-border/60 shadow-none transition-all duration-700 ${
                  whyAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <MarketingCtaBand
        badgeText="Beta Access"
        title="Let Us Show You How It Works"
        description="Book a 15-minute demo. We will walk you through exactly how it can help your business."
        buttonText="Book Demo"
        note="No sales pitch. Just a real conversation about your needs."
      />

      <Footer />
    </div>
  );
}
