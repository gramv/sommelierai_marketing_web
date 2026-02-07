import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import {
  ArrowRight,
  Wine,
  UtensilsCrossed,
  Clock,
  Globe,
  Zap,
  Phone,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeading from "@/components/SectionHeading";
import MarketingCtaBand from "@/components/MarketingCtaBand";

export default function MainLanding() {
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const cardsAnimation = useScrollAnimation({ threshold: 0.1 });
  const trustAnimation = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="SommelierAI | AI for Liquor Stores and Restaurants"
        description="Capture more calls, guide more guests, and improve service speed with AI built for real operations."
        keywords="liquor store AI, restaurant AI, phone ordering, menu recommendations"
        ogImage="/images/hero/hero-main.jpg"
      />
      <Header />

      <main id="main-content">
        <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center pt-20 pb-14">
          <div className="absolute inset-0 z-0 overflow-hidden bg-primary">
            <img
              src="/images/hero/hero-main.jpg"
              srcSet="/images/hero/hero-main-640.jpg 640w, /images/hero/hero-main-1280.jpg 1280w, /images/hero/hero-main.jpg 1920w"
              sizes="100vw"
              alt="AI supporting guest service"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/62 to-black/40" />
          </div>

          <div className="container relative z-10">
            <div
              ref={heroAnimation.ref}
              className={`max-w-3xl transition-all duration-700 ${
                heroAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.24em] text-white/70 mb-4">
                Operations-first AI platform
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-5">
                Improve service speed without expanding headcount
              </h1>
              <p className="text-lg sm:text-xl text-white/88 leading-relaxed mb-8 max-w-2xl">
                SommelierAI helps liquor stores and restaurants handle high-volume
                demand with voice and text workflows tailored to real-world shifts.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="group" asChild>
                  <Link href="/contact">
                    Book Demo
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/12 hover:text-white"
                  asChild
                >
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>

              <div className="mt-7 grid sm:grid-cols-3 gap-3 max-w-2xl">
                {[
                  "Setup in minutes",
                  "English and Spanish",
                  "Month-to-month",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-md border border-white/20 px-3 py-2 text-sm text-white/90"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-muted/30" ref={cardsAnimation.ref}>
          <div className="container max-w-6xl">
            <div
              className={`transition-all duration-700 ${
                cardsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <SectionHeading
                title="Choose Your Product"
                description="Dedicated workflows for both liquor retail and restaurant service."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-7">
              <Card
                className={`border border-border/60 shadow-none transition-all duration-700 ${
                  cardsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: "100ms" }}
              >
                <CardContent className="p-7 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-primary/12 flex items-center justify-center">
                      <Wine className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold">Liquor Store AI</h2>
                  </div>

                  <p className="text-muted-foreground mb-5">
                    Capture missed calls and guide in-store shoppers with inventory-aware
                    recommendations.
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground mb-6">
                    <p>Phone ordering automation for pickup requests</p>
                    <p>QR-based product discovery and recommendations</p>
                    <p>Catalog-aware suggestions with price context</p>
                  </div>

                  <Button className="w-full group" asChild>
                    <Link href="/liquor-store">
                      Explore Liquor Store AI
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card
                className={`border border-border/60 shadow-none transition-all duration-700 ${
                  cardsAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <CardContent className="p-7 lg:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-primary/12 flex items-center justify-center">
                      <UtensilsCrossed className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold">Restaurant AI</h2>
                  </div>

                  <p className="text-muted-foreground mb-5">
                    Reduce phone congestion and streamline table ordering with direct-to-kitchen workflows.
                  </p>

                  <div className="space-y-2 text-sm text-muted-foreground mb-6">
                    <p>Automated reservations and takeout handling</p>
                    <p>Table ordering support via QR</p>
                    <p>Kitchen-friendly order routing and visibility</p>
                  </div>

                  <Button className="w-full group" asChild>
                    <Link href="/restaurant">
                      Explore Restaurant AI
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" ref={trustAnimation.ref}>
          <div className="container max-w-6xl">
            <div
              className={`transition-all duration-700 ${
                trustAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <SectionHeading
                title="What You Can Launch Today"
                description="Core capabilities that directly affect call capture, ordering speed, and conversion."
              />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Phone,
                  title: "Call Capture",
                  description: "Answer routine calls during rush periods without dropping service quality.",
                },
                {
                  icon: Globe,
                  title: "Bilingual Service",
                  description: "Handle English and Spanish customer interactions in one consistent experience.",
                },
                {
                  icon: Clock,
                  title: "Faster Throughput",
                  description: "Reduce repetitive interactions so staff can focus on high-value moments.",
                },
                {
                  icon: Zap,
                  title: "Quick Setup",
                  description: "Import your data and activate workflows without long implementation cycles.",
                },
                {
                  icon: ChartNoAxesCombined,
                  title: "Performance Visibility",
                  description: "Track demand trends and usage patterns to tune operations over time.",
                },
                {
                  icon: Wine,
                  title: "Catalog-Aware Guidance",
                  description: "Recommend from what you actually stock and serve, with practical alternatives.",
                },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card
                    key={item.title}
                    className={`border border-border/60 shadow-none transition-all duration-700 ${
                      trustAnimation.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${100 + index * 60}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <MarketingCtaBand
          badgeText="Ready"
          title="See how this fits your current workflow"
          description="We can map your existing process and show where automation removes operational bottlenecks."
          buttonText="Book Demo"
        />
      </main>

      <Footer />
    </div>
  );
}
