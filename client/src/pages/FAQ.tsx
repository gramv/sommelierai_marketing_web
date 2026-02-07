import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEO } from "@/components/SEO";
import { ArrowRight, Wine, UtensilsCrossed, CircleHelp } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import MarketingCtaBand from "@/components/MarketingCtaBand";

export default function FAQ() {
  const generalFaqs = [
    {
      question: "What is SommelierAI?",
      answer:
        "SommelierAI is an operations-focused AI platform for liquor stores and restaurants. It helps teams handle calls, guide customer decisions, and speed up service with workflows tied to your real inventory or menu.",
    },
    {
      question: "How is this different from voicemail or a basic chatbot?",
      answer:
        "Voicemail captures missed intent but does not convert it. Basic bots rely on rigid scripts. SommelierAI is built for live, context-aware interactions that can support real ordering and recommendation scenarios.",
    },
    {
      question: "Do we need technical staff to set this up?",
      answer:
        "No. Most teams can launch quickly by uploading catalog/menu data and enabling channel settings. No dedicated engineering team is required.",
    },
    {
      question: "Which languages are supported?",
      answer:
        "English and Spanish are supported today.",
    },
    {
      question: "Are there long-term contracts?",
      answer:
        "No. Plans are month-to-month.",
    },
  ];

  const liquorStoreFaqs = [
    {
      question: "How does phone ordering support work for liquor stores?",
      answer:
        "When staff cannot pick up, AI can handle the interaction, capture pickup intent, and pass details to your team so orders are not lost during busy periods.",
    },
    {
      question: "What is the in-store AI sommelier experience?",
      answer:
        "Shoppers scan a QR code and ask for guidance through text or voice. Recommendations are drawn from your actual catalog and price context.",
    },
    {
      question: "Can it work with our existing inventory data?",
      answer:
        "Yes. Inventory can be uploaded using structured files and kept updated over time.",
    },
    {
      question: "Can it support cocktail and pairing questions?",
      answer:
        "Yes. It can provide practical suggestions based on what your location carries.",
    },
  ];

  const restaurantFaqs = [
    {
      question: "How does AI assist restaurant phone traffic?",
      answer:
        "It can support reservations and takeout interactions when lines are busy, reducing missed calls and improving response consistency.",
    },
    {
      question: "What is table ordering AI?",
      answer:
        "Guests scan a table QR and place orders through guided conversational flows. Orders are routed to kitchen workflows for faster execution.",
    },
    {
      question: "Does this replace servers?",
      answer:
        "No. It removes repetitive order-taking load so staff can focus on hospitality and higher-value guest moments.",
    },
    {
      question: "Can it handle dietary constraints?",
      answer:
        "Yes, if your menu data includes the relevant ingredient and dietary attributes.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="FAQ | SommelierAI"
        description="Frequently asked questions about SommelierAI setup, workflows, and capabilities for liquor stores and restaurants."
        keywords="SommelierAI FAQ, liquor store AI questions, restaurant AI help"
      />
      <Header />

      <main id="main-content">
        <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-muted/35 border-b border-border/60">
          <div className="container max-w-4xl text-center">
            <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-secondary mb-4">
              Knowledge Base
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-5">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Clear answers about setup, operations, and what to expect in production.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container max-w-4xl">
            <SectionHeading title="General" description="Platform basics and rollout model." />
            <Accordion type="single" collapsible className="space-y-3">
              {generalFaqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`general-${index}`}
                  className="border border-border/60 rounded-lg px-5 data-[state=open]:bg-muted/25"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-muted/25 border-y border-border/50">
          <div className="container max-w-4xl">
            <SectionHeading title="Liquor Store AI" description="Phone workflows and in-store recommendations." />
            <Accordion type="single" collapsible className="space-y-3">
              {liquorStoreFaqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`liquor-${index}`}
                  className="border border-border/60 rounded-lg px-5 bg-background data-[state=open]:bg-muted/25"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-16 lg:py-20">
          <div className="container max-w-4xl">
            <SectionHeading title="Restaurant AI" description="Ordering flows and service throughput." />
            <Accordion type="single" collapsible className="space-y-3">
              {restaurantFaqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`restaurant-${index}`}
                  className="border border-border/60 rounded-lg px-5 data-[state=open]:bg-muted/25"
                >
                  <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="pb-6">
          <div className="container max-w-4xl">
            <div className="border border-border/60 rounded-xl p-6 md:p-8 bg-muted/20 text-center">
              <div className="flex items-center justify-center gap-2 text-secondary mb-2">
                <CircleHelp className="w-4 h-4" />
                <span className="text-xs uppercase tracking-[0.16em]">Need a specific answer?</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold mb-3">We can walk through your use case live</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Share your current operating model and we will show exactly how the platform maps to it.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild>
                  <Link href="/contact">
                    Book Demo
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:support@sommelierai.io">Email Support</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <MarketingCtaBand
          badgeText="Next Step"
          title="See SommelierAI on your own workflow"
          description="A short session can cover setup, data requirements, and expected ROI by channel."
          buttonText="Book Demo"
        />
      </main>

      <Footer />
    </div>
  );
}
