import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Book, 
  Rocket, 
  Settings, 
  BarChart3, 
  MessageSquare, 
  Globe,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function Documentation() {
  const quickStartSteps = [
    {
      title: "Sign Up & Choose Your Plan",
      description: "Create your account and select the plan that best fits your store's needs. Start with our 14-day free trial to explore all features risk-free.",
    },
    {
      title: "Upload Your Inventory",
      description: "Import your product catalog via CSV or manually add items through our dashboard. Include product names, descriptions, prices, and any special attributes.",
    },
    {
      title: "Generate QR Codes",
      description: "Download customized QR codes from your dashboard. Print and place them throughout your store—on shelves, end caps, or at the checkout counter.",
    },
    {
      title: "Train Your AI (Optional)",
      description: "Customize your AI assistant's personality, add store-specific recommendations, and set up special promotions or featured products.",
    },
    {
      title: "Go Live",
      description: "Your AI sommelier is ready! Customers can scan QR codes and start receiving personalized recommendations immediately.",
    },
  ];

  const features = [
    {
      icon: MessageSquare,
      title: "Conversational AI",
      description: "Multi-turn conversations that understand context and customer preferences throughout the interaction.",
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Seamless English and Spanish conversations with automatic language detection and switching.",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track customer interactions, popular products, conversion rates, and revenue impact in real-time.",
    },
    {
      icon: Settings,
      title: "Inventory Management",
      description: "Easy-to-use interface for managing your product catalog, updating prices, and highlighting featured items.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <section className="pt-24 pb-12 lg:pt-32 lg:pb-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
        <div className="container text-center">
          <Badge className="mb-4">Documentation</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Getting Started with <span className="text-primary">SommelierAI</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to set up and optimize your AI-powered voice assistant
          </p>
        </div>
      </section>

      {/* Quick Start Guide */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="flex items-center gap-3 mb-8">
            <Rocket className="w-8 h-8 text-primary" />
            <h2 className="text-4xl font-bold">Quick Start Guide</h2>
          </div>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
            Get your AI sommelier up and running in less than 30 minutes with our step-by-step setup process.
          </p>

          <div className="space-y-6">
            {quickStartSteps.map((step, index) => (
              <Card key={index}>
                <CardContent className="p-6 flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <Link href="/contact">
                Book Your Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="flex items-center gap-3 mb-8">
            <Book className="w-8 h-8 text-primary" />
            <h2 className="text-4xl font-bold">Key Features</h2>
          </div>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl">
            Explore the powerful features that make SommelierAI the world's first conversational voice AI for liquor retail.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-8">
                    <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best Practices */}
      <section className="py-16 lg:py-24">
        <div className="container max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Best Practices</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">QR Code Placement</h3>
              <p className="text-muted-foreground mb-4">
                Strategic QR code placement maximizes customer engagement and AI usage. We recommend placing codes in high-traffic areas where customers naturally pause to browse. Effective locations include shelf talkers next to featured products, end-cap displays, wine section entrances, and checkout counters. Ensure codes are at eye level and well-lit for easy scanning.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Product Catalog Optimization</h3>
              <p className="text-muted-foreground mb-4">
                The quality of your product data directly impacts recommendation accuracy. Include detailed descriptions with tasting notes, food pairing suggestions, origin information, and price points. Regularly update inventory levels to prevent recommending out-of-stock items. Use consistent naming conventions and categorization to help the AI understand your catalog structure.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Staff Training</h3>
              <p className="text-muted-foreground mb-4">
                While SommelierAI reduces staff burden, brief training ensures smooth integration. Educate your team about how the AI works, encourage them to try it themselves, and empower them to guide customers to QR codes. Staff should understand that the AI complements their expertise rather than replacing it, handling routine questions while freeing them to focus on complex customer needs.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4">Analytics Review</h3>
              <p className="text-muted-foreground mb-4">
                Review your analytics dashboard weekly to identify trends and optimization opportunities. Monitor which products customers ask about most frequently, track conversion rates by category, and analyze peak usage times. Use these insights to adjust inventory, create targeted promotions, and refine your product catalog for better recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-4xl font-bold mb-8">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">How long does setup take?</h3>
                <p className="text-muted-foreground">
                  Most stores complete the full setup process in 20-30 minutes. This includes account creation, inventory upload, QR code generation, and initial testing. Our guided onboarding walks you through each step.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Do customers need to download an app?</h3>
                <p className="text-muted-foreground">
                  No. SommelierAI works entirely through the web browser. Customers simply scan the QR code with their phone's camera, and the AI assistant opens instantly—no app download or account creation required.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">What if a customer asks about a product not in our inventory?</h3>
                <p className="text-muted-foreground">
                  The AI is trained to recommend only products from your uploaded catalog. If a customer asks about something you don't carry, the AI will suggest similar alternatives from your inventory that match their preferences.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Can I customize the AI's responses?</h3>
                <p className="text-muted-foreground">
                  Yes. You can customize the AI's personality, add store-specific recommendations, highlight featured products, and set up promotional messaging through your dashboard settings.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">How do I update my inventory?</h3>
                <p className="text-muted-foreground">
                  You can update your inventory anytime through the dashboard. Upload a new CSV file to bulk update products, or manually add, edit, or remove individual items. Changes take effect immediately.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Need More Help?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our support team is here to help you succeed with SommelierAI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Contact Support</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
              <Link href="/demo">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
