import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, DollarSign, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CaseStudies() {
  const caseStudies = [
    {
      company: "Wine & Spirits Co.",
      location: "New York, NY",
      type: "Independent Store",
      challenge: "High customer service demands during peak hours led to long wait times and lost sales.",
      solution: "Implemented SommelierAI with QR codes throughout the store, allowing customers to get instant recommendations without staff assistance.",
      results: [
        { metric: "30%", label: "Increase in wine sales" },
        { metric: "60%", label: "Reduction in staff questions" },
        { metric: "25%", label: "Higher average transaction value" },
      ],
      quote: "SommelierAI increased our wine sales by 30%. Customers love the instant recommendations!",
      author: "John Smith, Owner",
    },
    {
      company: "Premium Liquors",
      location: "Los Angeles, CA",
      type: "Chain (5 locations)",
      challenge: "Difficulty serving Spanish-speaking customers and limited staff availability during busy periods.",
      solution: "Deployed SommelierAI across all 5 locations with English and Spanish language support.",
      results: [
        { metric: "40%", label: "Increase in Spanish-speaking customers" },
        { metric: "50%", label: "Reduction in peak hour wait times" },
        { metric: "$15K", label: "Additional monthly revenue" },
      ],
      quote: "Best investment we've made. Reduced staff questions by 60% during peak hours.",
      author: "Maria Garcia, Manager",
    },
    {
      company: "Downtown Liquor",
      location: "Chicago, IL",
      type: "Independent Store",
      challenge: "Limited product knowledge among part-time staff and language barriers with diverse customer base.",
      solution: "Integrated SommelierAI to provide expert recommendations and multi-language support.",
      results: [
        { metric: "35%", label: "Increase in premium product sales" },
        { metric: "45%", label: "Improvement in customer satisfaction" },
        { metric: "20%", label: "Reduction in product returns" },
      ],
      quote: "The Spanish language support opened up a whole new customer base for us.",
      author: "David Chen, Owner",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <Badge className="mb-4">Case Studies</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Real Results from{" "}
            <span className="text-primary">
              Real Stores
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how liquor stores are using SommelierAI to increase sales and improve customer experience
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 lg:py-24">
        <div className="container space-y-16">
          {caseStudies.map((study, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  {/* Left: Company Info & Challenge */}
                  <div className="p-8 lg:p-12 bg-muted/30">
                    <div className="mb-6">
                      <h2 className="text-3xl font-bold mb-2">{study.company}</h2>
                      <p className="text-muted-foreground">{study.location}</p>
                      <Badge className="mt-2">{study.type}</Badge>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                            <span className="text-destructive font-bold">!</span>
                          </div>
                          Challenge
                        </h3>
                        <p className="text-muted-foreground">{study.challenge}</p>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-primary font-bold">✓</span>
                          </div>
                          Solution
                        </h3>
                        <p className="text-muted-foreground">{study.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Results & Quote */}
                  <div className="p-8 lg:p-12">
                    <h3 className="text-2xl font-bold mb-6">Results</h3>
                    
                    <div className="grid gap-6 mb-8">
                      {study.results.map((result, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                            {i === 0 && <TrendingUp className="w-6 h-6 text-white" />}
                            {i === 1 && <Users className="w-6 h-6 text-white" />}
                            {i === 2 && <DollarSign className="w-6 h-6 text-white" />}
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-primary mb-1">{result.metric}</div>
                            <div className="text-sm text-muted-foreground">{result.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-6 bg-muted/30 rounded-lg border-l-4 border-primary">
                      <p className="text-lg italic mb-4">"{study.quote}"</p>
                      <p className="font-semibold">{study.author}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Common Benefits Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Common Benefits Across All Stores</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These results are typical for stores using SommelierAI
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, metric: "25-40%", label: "Sales Increase" },
              { icon: Users, metric: "50-60%", label: "Reduced Staff Burden" },
              { icon: Clock, metric: "5 min", label: "Setup Time" },
              { icon: DollarSign, metric: "3-6x", label: "ROI in First Year" },
            ].map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">{benefit.metric}</div>
                    <div className="text-sm text-muted-foreground">{benefit.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to See Similar Results?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join 200+ liquor stores already using SommelierAI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">
                Book Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
              <Link href="/demo">Watch Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
