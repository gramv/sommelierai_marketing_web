import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SEO } from "@/components/SEO";
import { Phone, Mail, ArrowRight, Check, Wine, UtensilsCrossed } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [businessType, setBusinessType] = useState<"liquor" | "restaurant">("liquor");

  const contactMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success("Thanks, your request was sent.");
    },
    onError: (error) => {
      toast.error(error.message || "We couldn't submit your request. Please try again.");
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const businessName = String(formData.get("businessName") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const businessLabel = businessType === "restaurant" ? "Restaurant" : "Liquor Store";

    contactMutation.mutate({
      name,
      email,
      phone: phone || undefined,
      storeName: businessName || undefined,
      subject: `${businessLabel} Demo Request`,
      message: [message, `Business type: ${businessLabel}`].filter(Boolean).join("\n\n"),
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <SEO
          title="Contact Us | SommelierAI"
          description="Book a demo for SommelierAI. See how AI can help your liquor store or restaurant."
        />
        <Header />

        <main id="main-content" className="flex-1 flex items-center justify-center py-24">
          <div className="container max-w-lg">
            <Card className="border border-border/60 shadow-none text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-5">
                  <Check className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-bold mb-3">Request Received</h1>
                <p className="text-muted-foreground mb-7">
                  We will reach out within one business day to schedule your demo.
                </p>
                <Button asChild>
                  <a href="/">Return Home</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SEO
        title="Book a Demo | SommelierAI"
        description="Schedule a short demo and see how SommelierAI improves service speed for liquor stores and restaurants."
        keywords="SommelierAI demo, liquor store AI demo, restaurant AI demo, book demo"
      />
      <Header />

      <main id="main-content">
        <section className="relative pt-24 pb-14 lg:pt-32 lg:pb-20 min-h-[44vh] lg:min-h-[52vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/shared/Contact.jpg"
              srcSet="/images/shared/Contact-640.jpg 640w, /images/shared/Contact-1280.jpg 1280w, /images/shared/Contact.jpg 1920w"
              sizes="100vw"
              alt="Contact page background"
              className="w-full h-full object-cover object-top sm:object-center"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/62 to-black/40" />
          </div>

          <div className="container relative z-10">
            <div className="text-center max-w-3xl mx-auto px-4">
              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-white/75 mb-4">
                Schedule a live walkthrough
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
                Let us map this to your real workflow
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-white/90 leading-relaxed">
                A focused 15-minute session to review your current process and where
                automation helps immediately.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 lg:py-20">
          <div className="container max-w-5xl">
            <div className="grid lg:grid-cols-5 gap-6 md:gap-8 lg:gap-10">
              <Card className="lg:col-span-3 border border-border/60 shadow-none">
                <CardContent className="p-5 sm:p-7">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name *</Label>
                      <Input id="name" name="name" placeholder="John Smith" required className="bg-muted/30" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name *</Label>
                      <Input
                        id="businessName"
                        name="businessName"
                        placeholder="Smith's Wine & Spirits"
                        required
                        className="bg-muted/30"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label>Business Type *</Label>
                      <RadioGroup
                        value={businessType}
                        onValueChange={(value) => setBusinessType(value as "liquor" | "restaurant")}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        <Label
                          htmlFor="liquor-store"
                          className="flex items-center gap-3 border border-border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors [&:has(:checked)]:border-primary [&:has(:checked)]:bg-primary/5"
                        >
                          <RadioGroupItem value="liquor" id="liquor-store" />
                          <Wine className="w-5 h-5 text-primary" />
                          <span>Liquor Store</span>
                        </Label>
                        <Label
                          htmlFor="restaurant"
                          className="flex items-center gap-3 border border-border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors [&:has(:checked)]:border-primary [&:has(:checked)]:bg-primary/5"
                        >
                          <RadioGroupItem value="restaurant" id="restaurant" />
                          <UtensilsCrossed className="w-5 h-5 text-primary" />
                          <span>Restaurant</span>
                        </Label>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        required
                        className="bg-muted/30"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className="bg-muted/30" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">What should we focus on?</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Share current challenges, volume, or rollout goals."
                        rows={4}
                        className="bg-muted/30 resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full group" disabled={contactMutation.isPending}>
                      {contactMutation.isPending ? (
                        <span className="animate-pulse">Sending...</span>
                      ) : (
                        <>
                          Book Demo
                          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      No spam. We will only use this to coordinate your demo.
                    </p>
                  </form>
                </CardContent>
              </Card>

              <div className="lg:col-span-2 space-y-4">
                <Card className="border border-border/60 shadow-none bg-muted/20">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">What to Expect</h3>
                    <ul className="space-y-4 text-sm text-muted-foreground">
                      <li>
                        <span className="text-foreground font-medium">1. Workflow review:</span> current process, demand peaks, pain points.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">2. Live product walkthrough:</span> tailored to your business type.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">3. Rollout discussion:</span> setup steps and expected impact.
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border border-border/60 shadow-none">
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-4">Direct Contact</h4>
                    <div className="space-y-3">
                      <a href="tel:+13472632091" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                        <Phone className="w-4 h-4" />
                        <span>(347) 263-2091</span>
                      </a>
                      <a
                        href="mailto:support@sommelierai.io"
                        className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>support@sommelierai.io</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
