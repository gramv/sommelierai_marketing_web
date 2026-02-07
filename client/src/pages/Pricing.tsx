import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, Phone, Wine, ArrowRight, Shield } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";

export default function Pricing() {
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
      answer: "We're currently in waitlist mode. Book a demo to see the product in action and get early access when we launch.",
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
      <section className="py-16 lg:py-24">
        <div className="container text-center">
          <Badge className="mb-4">Pricing</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Choose one product or get both and save $49/month
          </p>
          <p className="text-muted-foreground">
            No setup fees • Cancel anytime • Book a demo to get started
          </p>
        </div>
      </section>

      {/* Product Pricing Cards */}
      <section className="py-8 lg:py-12">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <Card key={product.name} className="relative">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{product.name}</h3>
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
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button className="w-full" size="lg" asChild>
                      <Link href={product.href}>
                        {product.cta}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Bundle Offer */}
          <Card className="max-w-4xl mx-auto border-primary shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div>
                  <Badge className="mb-2">Best Value</Badge>
                  <h3 className="text-3xl font-bold mb-2">Complete Bundle</h3>
                  <p className="text-muted-foreground mb-4">
                    Get both Phone AI and In-Store AI together
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span>Phone Ordering AI ($149 value)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span>In-Store AI ($149 value)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary" />
                      <span className="font-semibold">Save $49/month</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center md:text-right">
                  <div className="mb-4">
                    <div className="text-muted-foreground line-through text-xl">$298</div>
                    <div className="text-5xl font-bold">$249</div>
                    <div className="text-muted-foreground">/month</div>
                  </div>
                  <Button size="lg" asChild>
                    <Link href="/contact">
                      Book a Demo
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="flex flex-col items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <h4 className="font-semibold">No Setup Fees</h4>
              <p className="text-sm text-muted-foreground">
                Start using AI immediately, no hidden costs
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Check className="w-8 h-8 text-primary" />
              <h4 className="font-semibold">Cancel Anytime</h4>
              <p className="text-sm text-muted-foreground">
                Month-to-month billing, no long-term contracts
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Phone className="w-8 h-8 text-primary" />
              <h4 className="font-semibold">Setup in 5 Minutes</h4>
              <p className="text-sm text-muted-foreground">
                We'll walk you through everything on the demo call
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about pricing
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book a demo to see the AI in action and get early access
          </p>

          <Button size="lg" variant="secondary" className="text-lg" asChild>
            <Link href="/contact">
              Book Your Demo
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
