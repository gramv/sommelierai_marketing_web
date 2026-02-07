import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, Phone, Wine, ArrowRight, Shield, Sparkles } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function LiquorStorePricing() {
  // Scroll animation hooks
  const heroAnimation = useScrollAnimation({ threshold: 0.1 });
  const cardsAnimation = useScrollAnimation({ threshold: 0.2 });
  const bundleAnimation = useScrollAnimation({ threshold: 0.2 });
  const trustAnimation = useScrollAnimation({ threshold: 0.2 });
  const faqAnimation = useScrollAnimation({ threshold: 0.2 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.3 });

  const products = [
    {
      icon: Phone,
      name: "Phone Ordering AI",
      tagline: "Never miss another call",
      price: 149,
      description: "AI answers your phone 24/7, takes orders, texts you details",
      features: [
        "Unlimited phone calls",
        "Natural AI voice",
        "SMS order notifications",
        "Works with your inventory",
        "English & Spanish",
        "Setup in 5 minutes",
      ],
      cta: "Book a Demo",
      href: "/contact",
    },
    {
      icon: Wine,
      name: "In-Store AI",
      tagline: "Help customers find the perfect bottle",
      price: 149,
      description: "QR code sommelier that recommends from YOUR inventory",
      features: [
        "Unlimited customer scans",
        "Personalized recommendations",
        "Budget-aware suggestions",
        "Works with your inventory",
        "English & Spanish",
        "Setup in 5 minutes",
      ],
      cta: "Book a Demo",
      href: "/contact",
    },
  ];

  const faqs = [
    {
      question: "Can I get both products together?",
      answer: "Yes! Get the Complete Bundle (Phone AI + In-Store AI) for $249/month and save $49. Book a demo to learn more.",
    },
    {
      question: "Is there a free trial?",
      answer: "We're currently in beta. Book a demo to see the product in action and get early access with special beta pricing.",
    },
    {
      question: "How does setup work?",
      answer: "Phone AI: Forward your store number to our AI number (5 minutes). In-Store AI: Upload inventory CSV, print QR codes (5 minutes). We'll guide you through everything on the demo call.",
    },
    {
      question: "What if customers can't tell it's AI?",
      answer: "That's the point! Our AI sounds natural and helpful. Customers get their questions answered instantly, whether you're busy, closed, or understaffed.",
    },
    {
      question: "Do you integrate with my POS system?",
      answer: "Not yet, but it's on our roadmap. Currently, you receive order details via text and process payment when the customer picks up (just like a phone order today).",
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, no long-term contracts. Month-to-month billing. Cancel anytime.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Liquor Store AI Pricing | $149/mo Phone AI + In-Store AI - SommelierAI"
        description="Affordable AI for liquor stores. Phone Ordering AI $149/mo, In-Store Recommendations $149/mo, or Bundle $249/mo. No setup fees. Cancel anytime. Book a demo."
        keywords="liquor store AI pricing, retail AI cost, AI phone answering pricing, wine recommendation AI cost, liquor store automation pricing, affordable retail AI, AI for small business, liquor store software pricing"
      />
      <Header />

      {/* Hero Section */}
      <section
        ref={heroAnimation.ref}
        className="py-16 lg:py-24 relative overflow-hidden"
      >
        {/* Floating decorative elements */}
        <div className="floating-element w-48 h-48 bg-primary/10 top-10 -left-20" style={{ animationDelay: '0s' }} />
        <div className="floating-element w-32 h-32 bg-secondary/10 bottom-10 right-10" style={{ animationDelay: '2s' }} />

        <div className={`container text-center relative z-10 transition-all duration-700 ${heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            href="/liquor-store"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6 group"
          >
            <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            Back to Liquor Store AI
          </Link>
          <Badge className="mb-4 animate-pulse-slow">Liquor Store AI Pricing</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Simple, <span className="text-gradient">Transparent</span> Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Choose one product or get both and save $49/month
          </p>
          <p className="text-muted-foreground flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              No setup fees
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-1">
              <Check className="w-4 h-4 text-green-500" />
              Beta pricing locked in
            </span>
          </p>
        </div>
      </section>

      {/* Product Pricing Cards */}
      <section
        ref={cardsAnimation.ref}
        className="py-8 lg:py-12"
      >
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <Card
                  key={product.name}
                  className={`relative card-hover group transition-all duration-700 ${cardsAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.tagline}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <span className="text-5xl font-bold">${product.price}</span>
                      <span className="text-muted-foreground">/month</span>
                    </div>

                    <p className="text-muted-foreground mb-6">{product.description}</p>

                    <ul className="space-y-3 mb-8">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 group/item">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-foreground transition-colors">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full cta-button group/btn" size="lg" asChild>
                      <Link href={product.href}>
                        {product.cta}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bundle Offer */}
          <Card
            ref={bundleAnimation.ref}
            className={`max-w-4xl mx-auto border-primary shadow-xl relative overflow-hidden transition-all duration-700 ${bundleAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent shimmer-bg pointer-events-none" />

            <CardContent className="p-8 relative">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <Badge className="mb-2 bg-gradient-to-r from-primary to-secondary text-white border-0 animate-pulse-slow">
                    <Sparkles className="w-3 h-3 mr-1" />
                    Best Value
                  </Badge>
                  <h3 className="text-3xl font-bold mb-2">Complete Bundle</h3>
                  <p className="text-muted-foreground mb-4">
                    Get both Phone AI and In-Store AI together
                  </p>
                  <ul className="space-y-2">
                    {[
                      { text: "Phone Ordering AI ($149 value)", highlight: false },
                      { text: "In-Store AI ($149 value)", highlight: false },
                      { text: "Save $49/month", highlight: true }
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2 group">
                        <Check className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                        <span className={item.highlight ? "font-semibold text-primary" : ""}>
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="text-center md:text-right">
                  <div className="mb-4">
                    <div className="text-muted-foreground line-through text-xl">$298</div>
                    <div className="text-5xl font-bold text-gradient">$249</div>
                    <div className="text-muted-foreground">/month</div>
                  </div>
                  <Button size="lg" className="cta-button group shadow-xl" asChild>
                    <Link href="/contact">
                      Book a Demo
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Signals */}
      <section
        ref={trustAnimation.ref}
        className="py-12 bg-muted/30"
      >
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            {[
              {
                icon: Shield,
                title: "No Setup Fees",
                description: "Start using AI immediately, no hidden costs"
              },
              {
                icon: Check,
                title: "Cancel Anytime",
                description: "Month-to-month billing, no long-term contracts"
              },
              {
                icon: Phone,
                title: "Beta Pricing Locked",
                description: "Join now and keep your rate forever"
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col items-center gap-3 transition-all duration-700 ${trustAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center hover:scale-110 hover:bg-primary/20 transition-all">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        ref={faqAnimation.ref}
        className="py-16 lg:py-24"
      >
        <div className="container max-w-3xl">
          <div className={`text-center mb-12 transition-all duration-700 ${faqAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about pricing
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={`transition-all duration-500 ${faqAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <AccordionTrigger className="text-left hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section
        ref={ctaAnimation.ref}
        className="py-16 lg:py-24 bg-gradient-to-br from-primary via-primary to-accent text-white relative overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/5 rounded-full -top-48 -left-48 animate-pulse-slow" />
          <div className="absolute w-64 h-64 bg-white/5 rounded-full bottom-0 right-0 animate-pulse-slow" style={{ animationDelay: '1s' }} />
          <div className="absolute w-32 h-32 bg-white/10 rounded-full top-1/2 left-1/3 animate-float" />
        </div>

        <div className={`container text-center relative z-10 transition-all duration-700 ${ctaAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a demo to see the AI in action and get early access
          </p>

          <Button
            size="lg"
            variant="secondary"
            className="text-lg group hover:scale-105 transition-transform shadow-xl"
            asChild
          >
            <Link href="/contact">
              Book Your Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
