import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type SignupStep = 1 | 2 | 3;

export default function Signup() {
  const [currentStep, setCurrentStep] = useState<SignupStep>(1);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  
  const [formData, setFormData] = useState({
    // Step 1: Account Info
    email: "",
    fullName: "",
    phone: "",
    
    // Step 2: Store Info
    storeName: "",
    storeAddress: "",
    city: "",
    state: "",
    zip: "",
    storeType: "independent" as "independent" | "chain" | "other",
    numberOfLocations: "1",
    
    // Step 3: Plan Selection
    selectedPlan: "professional" as "starter" | "professional" | "enterprise",
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const signupMutation = trpc.signup.createStoreSignup.useMutation({
    onSuccess: () => {
      setShowConfirmation(true);
      toast.success("Request submitted successfully!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to submit request. Please try again.");
    },
  });

  const checkoutMutation = trpc.signup.createCheckoutSession.useMutation({
    onSuccess: (data) => {
      if (data.checkoutUrl) {
        toast.info("Redirecting to secure checkout...");
        window.open(data.checkoutUrl, '_blank');
      }
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to create checkout session.");
    },
  });

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep((prev) => (prev + 1) as SignupStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as SignupStep);
    }
  };

  const handlePayment = () => {
    // Determine the Stripe plan based on selected plan and billing cycle
    const stripePlan = `${formData.selectedPlan}_${billingCycle}`;
    
    checkoutMutation.mutate({
      email: formData.email,
      fullName: formData.fullName,
      plan: stripePlan,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentStep === 3) {
      // Submit the form
      signupMutation.mutate({
        ...formData,
        billingCycle,
      });
    } else {
      handleNext();
    }
  };

  const plans = [
    {
      id: "starter" as const,
      name: "Starter",
      monthlyPrice: 99,
      annualPrice: 950,
      features: [
        "Up to 500 conversations/month",
        "Up to 1,000 products",
        "Basic analytics",
        "Email support",
      ],
    },
    {
      id: "professional" as const,
      name: "Professional",
      monthlyPrice: 299,
      annualPrice: 2870,
      popular: true,
      features: [
        "Unlimited conversations",
        "Unlimited products",
        "Advanced analytics",
        "Priority support",
        "API access",
        "Multi-store support",
      ],
    },
  ];

  // Show confirmation message after successful submission
  if (showConfirmation) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 flex-1 flex items-center">
          <div className="container max-w-2xl">
            <Card>
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Thank You for Your Interest!</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We've received your signup request. Our team will review your information and get back to you within 24 hours to complete your account setup.
                </p>
                <div className="bg-muted/50 rounded-lg p-6 mb-6">
                  <p className="text-sm text-muted-foreground mb-2">What happens next?</p>
                  <ul className="text-sm space-y-2 text-left max-w-md mx-auto">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>Our team will verify your store information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>You'll receive a personalized onboarding email</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>We'll schedule a demo call to get you started</span>
                    </li>
                  </ul>
                </div>
                <div className="flex gap-4 justify-center">
                  <Button onClick={() => window.location.href = '/'}>Return to Homepage</Button>
                  <Button variant="outline" onClick={() => window.location.href = '/contact'}>Contact Us</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="container max-w-5xl">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-center gap-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep >= step
                        ? "bg-primary text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step}
                  </div>
                  {step < 3 && (
                    <div
                      className={`w-16 h-1 mx-2 transition-colors ${
                        currentStep > step ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 max-w-md mx-auto">
              <span className="text-sm text-muted-foreground">Account</span>
              <span className="text-sm text-muted-foreground">Store Info</span>
              <span className="text-sm text-muted-foreground">Plan</span>
            </div>
          </div>

          <Card>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Account Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold mb-2">Create Your Account</h2>
                      <p className="text-muted-foreground">Start your 14-day free trial</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="John Smith"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number (Optional)</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                {/* Step 2: Store Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold mb-2">Tell Us About Your Store</h2>
                      <p className="text-muted-foreground">Help us customize your experience</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="storeName">Store Name *</Label>
                      <Input
                        id="storeName"
                        type="text"
                        placeholder="Wine & Spirits Co."
                        value={formData.storeName}
                        onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="storeAddress">Store Address *</Label>
                      <Input
                        id="storeAddress"
                        type="text"
                        placeholder="123 Main Street"
                        value={formData.storeAddress}
                        onChange={(e) => setFormData({ ...formData, storeAddress: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          type="text"
                          placeholder="New York"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          type="text"
                          placeholder="NY"
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code *</Label>
                        <Input
                          id="zip"
                          type="text"
                          placeholder="10001"
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="storeType">Store Type *</Label>
                      <Select
                        value={formData.storeType}
                        onValueChange={(value) => setFormData({ ...formData, storeType: value as any })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="independent">Independent</SelectItem>
                          <SelectItem value="chain">Chain</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfLocations">Number of Locations *</Label>
                      <Select
                        value={formData.numberOfLocations}
                        onValueChange={(value) => setFormData({ ...formData, numberOfLocations: value })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2-5">2-5</SelectItem>
                          <SelectItem value="6-10">6-10</SelectItem>
                          <SelectItem value="10+">10+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {/* Step 3: Plan Selection */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold mb-2">Choose Your Plan</h2>
                      <p className="text-muted-foreground">14-day free trial, cancel anytime</p>
                    </div>

                    {/* Billing Toggle */}
                    <div className="flex items-center justify-center gap-4 mb-8">
                      <button
                        type="button"
                        onClick={() => setBillingCycle("monthly")}
                        className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                          billingCycle === "monthly"
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        Monthly
                      </button>
                      <button
                        type="button"
                        onClick={() => setBillingCycle("annual")}
                        className={`px-6 py-2 rounded-lg font-medium transition-colors relative ${
                          billingCycle === "annual"
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        Annual
                        <Badge className="absolute -top-2 -right-2 bg-secondary text-xs">Save 20%</Badge>
                      </button>
                    </div>

                    {/* Plan Cards */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {plans.map((plan) => (
                        <Card
                          key={plan.id}
                          className={`cursor-pointer transition-all ${
                            formData.selectedPlan === plan.id
                              ? "border-primary shadow-lg ring-2 ring-primary"
                              : "hover:border-primary/50"
                          } ${plan.popular ? "relative" : ""}`}
                          onClick={() => setFormData({ ...formData, selectedPlan: plan.id })}
                        >
                          {plan.popular && (
                            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
                          )}
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-xl font-bold">{plan.name}</h3>
                              {formData.selectedPlan === plan.id && (
                                <CheckCircle2 className="w-6 h-6 text-primary" />
                              )}
                            </div>

                            <div className="mb-6">
                              <span className="text-3xl font-bold">
                                ${billingCycle === "monthly" ? plan.monthlyPrice : plan.annualPrice}
                              </span>
                              <span className="text-muted-foreground">
                                /{billingCycle === "monthly" ? "month" : "year"}
                              </span>
                            </div>

                            <ul className="space-y-2">
                              {plan.features.map((feature, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                      <p>Enterprise plan? <a href="/contact" className="text-primary hover:underline">Contact sales</a></p>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  {currentStep > 1 ? (
                    <Button type="button" variant="outline" onClick={handleBack}>
                      <ArrowLeft className="mr-2 w-4 h-4" />
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}

                  <Button
                    type="submit"
                    disabled={signupMutation.isPending || checkoutMutation.isPending}
                  >
                    {currentStep === 3
                      ? signupMutation.isPending || checkoutMutation.isPending
                        ? "Processing..."
                        : "Start Free Trial"
                      : "Continue"}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>

              {/* Trust Indicators */}
              <div className="mt-8 pt-6 border-t text-center space-y-2">
                <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>14-day free trial</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>Cancel anytime</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
