import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, ChevronRight, ChevronLeft } from "lucide-react";
import SpinningWheel from "@/components/SpinningWheel";

type Question1Answer = "often" | "sometimes" | "rarely" | "no";
type Question2Answer = "yes_definitely" | "yes" | "maybe" | "no";
type Question3Answer = "yes_helpful" | "yes_try" | "maybe" | "no";

export default function Survey() {
  const [step, setStep] = useState<"welcome" | "q1" | "q2" | "q3" | "contact" | "spin" | "result">("welcome");
  const [answers, setAnswers] = useState<{
    question1?: Question1Answer;
    question2?: Question2Answer;
    question3?: Question3Answer;
    email?: string;
    phone?: string;
  }>({});
  const [isWinner, setIsWinner] = useState(false);

  const submitMutation = trpc.survey.submit.useMutation({
    onSuccess: (data) => {
      setIsWinner(data.isWinner);
      setStep("spin");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit survey");
    },
  });

  const handleNext = () => {
    if (step === "welcome") setStep("q1");
    else if (step === "q1" && answers.question1) setStep("q2");
    else if (step === "q2" && answers.question2) setStep("q3");
    else if (step === "q3" && answers.question3) setStep("contact");
    else if (step === "contact") {
      // Submit survey
      submitMutation.mutate({
        question1: answers.question1!,
        question2: answers.question2!,
        question3: answers.question3!,
        email: answers.email,
        phone: answers.phone,
      });
    }
  };

  const handleBack = () => {
    if (step === "q1") setStep("welcome");
    else if (step === "q2") setStep("q1");
    else if (step === "q3") setStep("q2");
    else if (step === "contact") setStep("q3");
  };

  const handleSpinComplete = () => {
    setStep("result");
  };

  const handleReset = () => {
    setAnswers({});
    setIsWinner(false);
    setStep("welcome");
  };

  // Auto-reset after 3 seconds on result screen
  useEffect(() => {
    if (step === "result") {
      const timer = setTimeout(() => {
        handleReset();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const canProceed = () => {
    if (step === "q1") return !!answers.question1;
    if (step === "q2") return !!answers.question2;
    if (step === "q3") return !!answers.question3;
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-2 border-primary/20">
        <CardContent className="p-8 md:p-12">
          {/* Welcome Screen */}
          {step === "welcome" && (
            <div className="text-center space-y-6">
              <div className="text-7xl mb-4 animate-bounce">📋</div>
              <h1 className="text-4xl md:text-5xl font-bold text-primary">
                Quick Customer Survey
              </h1>
              <p className="text-lg text-foreground/80">
                Help us serve you better! Answer 3 quick questions and get a chance to
              </p>
              <div className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 border-4 border-amber-500 rounded-xl p-6 shadow-lg transform hover:scale-105 transition-transform">
                <p className="text-2xl md:text-3xl font-black text-amber-900">
                  🎁 Win ANY Bottle Worth Up To $200!
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Takes less than 1 minute • Your feedback matters
              </p>
              <Button size="lg" onClick={handleNext} className="w-full md:w-auto px-12">
                Start Survey
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          )}

          {/* Question 1 */}
          {step === "q1" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-semibold text-primary">Question 1 of 3</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground leading-tight">
                Ever visited our/any liquor store looking for something specific but couldn't find it?
              </h2>
              <RadioGroup
                value={answers.question1}
                onValueChange={(value) => {
                  setAnswers({ ...answers, question1: value as Question1Answer });
                  setTimeout(() => setStep("q2"), 300);
                }}
                className="space-y-4"
              >
                {[
                  { value: "often", label: "Yes, happens often" },
                  { value: "sometimes", label: "Yes, sometimes" },
                  { value: "rarely", label: "Rarely" },
                  { value: "no", label: "No, I always find what I need" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-5 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                      answers.question1 === option.value
                        ? "border-primary bg-primary/10 shadow-md scale-[1.02]"
                        : "border-gray-200 hover:border-primary/60 hover:bg-primary/5"
                    }`}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext} disabled={!canProceed()} className="flex-1">
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Question 2 */}
          {step === "q2" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-semibold text-primary">Question 2 of 3</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground leading-tight">
                Would you use a phone service where you can call anytime, check product availability, place orders, and have them ready when you arrive?
              </h2>
              <RadioGroup
                value={answers.question2}
                onValueChange={(value) => {
                  setAnswers({ ...answers, question2: value as Question2Answer });
                  setTimeout(() => setStep("q3"), 300);
                }}
                className="space-y-4"
              >
                {[
                  { value: "yes_definitely", label: "Yes, definitely!" },
                  { value: "yes", label: "Yes, I'd use it" },
                  { value: "maybe", label: "Maybe" },
                  { value: "no", label: "No" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-5 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                      answers.question2 === option.value
                        ? "border-primary bg-primary/10 shadow-md scale-[1.02]"
                        : "border-gray-200 hover:border-primary/60 hover:bg-primary/5"
                    }`}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext} disabled={!canProceed()} className="flex-1">
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Question 3 */}
          {step === "q3" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-8">
                <span className="text-sm font-semibold text-primary">Question 3 of 3</span>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                  <div className="w-3 h-3 rounded-full bg-primary shadow-sm"></div>
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-foreground leading-tight">
                Would you like an in-store AI assistant that:
              </h2>
              <ul className="list-disc list-inside space-y-2 mb-6 text-lg text-foreground/80">
                <li>Has natural conversations</li>
                <li>Has expert wine & liquor knowledge</li>
                <li>Suggests perfect pairings & recommendations</li>
              </ul>
              <RadioGroup
                value={answers.question3}
                onValueChange={(value) => {
                  setAnswers({ ...answers, question3: value as Question3Answer });
                  setTimeout(() => setStep("contact"), 300);
                }}
                className="space-y-4"
              >
                {[
                  { value: "yes_helpful", label: "Yes, that sounds helpful!" },
                  { value: "yes_try", label: "Yes, I'd try it" },
                  { value: "maybe", label: "Maybe" },
                  { value: "no", label: "No, I prefer asking staff" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-5 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${
                      answers.question3 === option.value
                        ? "border-primary bg-primary/10 shadow-md scale-[1.02]"
                        : "border-gray-200 hover:border-primary/60 hover:bg-primary/5"
                    }`}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1 text-base">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext} disabled={!canProceed()} className="flex-1">
                  Next
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Contact Info (Optional) */}
          {step === "contact" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">Almost Done! 🎉</h2>
                <p className="text-muted-foreground">
                  Leave your contact info so we can notify you if you win (optional)
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={answers.email || ""}
                    onChange={(e) => setAnswers({ ...answers, email: e.target.value })}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone (Optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={answers.phone || ""}
                    onChange={(e) => setAnswers({ ...answers, phone: e.target.value })}
                    className="mt-2"
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-8">
                <Button variant="outline" onClick={handleBack} className="flex-1">
                  <ChevronLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={submitMutation.isPending}
                  className="flex-1"
                >
                  {submitMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Spin the Wheel!
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs text-center text-muted-foreground mt-4">
                You can skip contact info and still spin the wheel
              </p>
            </div>
          )}

          {/* Spinning Wheel */}
          {step === "spin" && (
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold">Time to Spin! 🎰</h2>
              <SpinningWheel isWinner={isWinner} onComplete={handleSpinComplete} />
            </div>
          )}

          {/* Result */}
          {step === "result" && (
            <div className="text-center space-y-6">
              {isWinner ? (
                <>
                  <div className="text-8xl mb-4">🎉</div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary">
                    Congratulations! You Won!
                  </h2>
                  <div className="bg-primary/10 border-2 border-primary rounded-lg p-6">
                    <p className="text-xl font-bold">
                      You've won ANY bottle worth up to $200!
                    </p>
                  </div>
                  <p className="text-muted-foreground">
                    {answers.email || answers.phone
                      ? "We'll contact you shortly to claim your prize!"
                      : "Please see a staff member to claim your prize!"}
                  </p>
                </>
              ) : (
                <>
                  <div className="text-6xl mb-4">🙏</div>
                  <h2 className="text-2xl md:text-3xl font-bold">
                    Thank You for Your Feedback!
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Your input helps us improve our service. Better luck next time!
                  </p>
                </>
              )}
              <p className="text-sm text-muted-foreground mt-4">
                Starting new survey in 3 seconds...
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
