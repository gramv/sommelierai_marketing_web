import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function SurveyAdmin() {
  const { data: stats, isLoading } = trpc.survey.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No survey data available</p>
      </div>
    );
  }

  const calculatePercentage = (count: number) => {
    return stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">Survey Results Dashboard</h1>
          <p className="text-xl text-muted-foreground">
            Total Responses: <span className="font-bold text-primary">{stats.total}</span>
          </p>
        </div>

        {/* Winners Stats */}
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">🎉</span>
              Winners
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {stats.winners} / {stats.total}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Win Rate: {stats.total > 0 ? ((stats.winners / stats.total) * 100).toFixed(4) : 0}%
            </p>
          </CardContent>
        </Card>

        {/* Question 1 Results */}
        <Card>
          <CardHeader>
            <CardTitle>Question 1: In-Store Problem</CardTitle>
            <p className="text-sm text-muted-foreground">
              "Have you ever come to the store looking for something specific and couldn't find it?"
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, happens often</span>
                <span className="text-muted-foreground">
                  {stats.question1.often} ({calculatePercentage(stats.question1.often)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question1.often)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, sometimes</span>
                <span className="text-muted-foreground">
                  {stats.question1.sometimes} ({calculatePercentage(stats.question1.sometimes)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question1.sometimes)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Rarely</span>
                <span className="text-muted-foreground">
                  {stats.question1.rarely} ({calculatePercentage(stats.question1.rarely)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question1.rarely)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">No, I always find what I need</span>
                <span className="text-muted-foreground">
                  {stats.question1.no} ({calculatePercentage(stats.question1.no)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question1.no)} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Question 2 Results */}
        <Card>
          <CardHeader>
            <CardTitle>Question 2: Phone Order Service</CardTitle>
            <p className="text-sm text-muted-foreground">
              "If you could call us anytime and ALWAYS get someone who can check if we have what you need..."
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, definitely!</span>
                <span className="text-muted-foreground">
                  {stats.question2.yes_definitely} ({calculatePercentage(stats.question2.yes_definitely)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question2.yes_definitely)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, I'd use it</span>
                <span className="text-muted-foreground">
                  {stats.question2.yes} ({calculatePercentage(stats.question2.yes)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question2.yes)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Maybe</span>
                <span className="text-muted-foreground">
                  {stats.question2.maybe} ({calculatePercentage(stats.question2.maybe)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question2.maybe)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">No</span>
                <span className="text-muted-foreground">
                  {stats.question2.no} ({calculatePercentage(stats.question2.no)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question2.no)} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Question 3 Results */}
        <Card>
          <CardHeader>
            <CardTitle>Question 3: In-Store AI Assistant</CardTitle>
            <p className="text-sm text-muted-foreground">
              "Would you be interested in talking to an AI assistant with immense liquor knowledge..."
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, that sounds helpful!</span>
                <span className="text-muted-foreground">
                  {stats.question3.yes_helpful} ({calculatePercentage(stats.question3.yes_helpful)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question3.yes_helpful)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Yes, I'd try it</span>
                <span className="text-muted-foreground">
                  {stats.question3.yes_try} ({calculatePercentage(stats.question3.yes_try)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question3.yes_try)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Maybe</span>
                <span className="text-muted-foreground">
                  {stats.question3.maybe} ({calculatePercentage(stats.question3.maybe)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question3.maybe)} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">No, I prefer asking staff</span>
                <span className="text-muted-foreground">
                  {stats.question3.no} ({calculatePercentage(stats.question3.no)}%)
                </span>
              </div>
              <Progress value={calculatePercentage(stats.question3.no)} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Summary Insights */}
        <Card className="bg-secondary/10">
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <p className="font-medium">Customer Pain Points</p>
                <p className="text-sm text-muted-foreground">
                  {stats.question1.often + stats.question1.sometimes} customers ({calculatePercentage(stats.question1.often + stats.question1.sometimes)}%) 
                  experience difficulty finding products
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📞</span>
              <div>
                <p className="font-medium">Phone Service Interest</p>
                <p className="text-sm text-muted-foreground">
                  {stats.question2.yes_definitely + stats.question2.yes} customers ({calculatePercentage(stats.question2.yes_definitely + stats.question2.yes)}%) 
                  would use a reliable phone order service
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <p className="font-medium">AI Assistant Interest</p>
                <p className="text-sm text-muted-foreground">
                  {stats.question3.yes_helpful + stats.question3.yes_try} customers ({calculatePercentage(stats.question3.yes_helpful + stats.question3.yes_try)}%) 
                  are interested in using an AI assistant
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
