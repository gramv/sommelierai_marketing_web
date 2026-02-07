import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";
import { TrendingUp, DollarSign, Users, ShoppingCart } from "lucide-react";

export default function ROICalculator() {
  const [monthlyCustomers, setMonthlyCustomers] = useState(1000);
  const [avgTransactionValue, setAvgTransactionValue] = useState(45);
  const [conversionRate, setConversionRate] = useState(15);
  const [planPrice, setPlanPrice] = useState(299);

  // Calculate metrics
  const currentMonthlyRevenue = monthlyCustomers * avgTransactionValue;
  const customersUsingAI = Math.round(monthlyCustomers * (conversionRate / 100));
  
  // Conservative estimate: 25% increase in transaction value for AI-assisted customers
  const salesLift = 0.25;
  const aiAssistedRevenue = customersUsingAI * avgTransactionValue * (1 + salesLift);
  const nonAiRevenue = (monthlyCustomers - customersUsingAI) * avgTransactionValue;
  const projectedMonthlyRevenue = aiAssistedRevenue + nonAiRevenue;
  
  const monthlyIncrease = projectedMonthlyRevenue - currentMonthlyRevenue;
  const annualIncrease = monthlyIncrease * 12;
  const monthlyROI = ((monthlyIncrease - planPrice) / planPrice) * 100;
  const paybackPeriod = planPrice / monthlyIncrease;

  useEffect(() => {
    // Ensure values are within reasonable ranges
    if (monthlyCustomers < 0) setMonthlyCustomers(0);
    if (avgTransactionValue < 0) setAvgTransactionValue(0);
    if (conversionRate < 0) setConversionRate(0);
    if (conversionRate > 100) setConversionRate(100);
  }, [monthlyCustomers, avgTransactionValue, conversionRate]);

  return (
    <Card className="border-2 border-primary/20 shadow-xl">
      <CardContent className="p-8">
        <div className="text-center mb-8">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            ROI Calculator
          </Badge>
          <h3 className="text-3xl font-bold mb-2">Calculate Your Revenue Increase</h3>
          <p className="text-muted-foreground">
            See how much additional revenue SommelierAI can generate for your store
          </p>
        </div>

        {/* Input Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <Label htmlFor="customers" className="text-base font-semibold">
              Monthly Store Visitors
            </Label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="customers"
                type="number"
                value={monthlyCustomers}
                onChange={(e) => setMonthlyCustomers(Number(e.target.value))}
                className="pl-10 text-lg h-12"
                min="0"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Average number of customers per month
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="transaction" className="text-base font-semibold">
              Average Transaction Value
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="transaction"
                type="number"
                value={avgTransactionValue}
                onChange={(e) => setAvgTransactionValue(Number(e.target.value))}
                className="pl-10 text-lg h-12"
                min="0"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Average amount spent per customer
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="conversion" className="text-base font-semibold">
              AI Adoption Rate (%)
            </Label>
            <div className="relative">
              <ShoppingCart className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="conversion"
                type="number"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="pl-10 text-lg h-12"
                min="0"
                max="100"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              % of customers who will use the AI assistant
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="plan" className="text-base font-semibold">
              Monthly Plan Cost
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <select
                id="plan"
                value={planPrice}
                onChange={(e) => setPlanPrice(Number(e.target.value))}
                className="w-full pl-10 pr-4 h-12 text-lg border border-input rounded-md bg-background blur-sm select-none"
              >
                <option value={99}>Starter - $99/mo</option>
                <option value={299}>Professional - $299/mo</option>
                <option value={599}>Enterprise - $599/mo</option>
              </select>
            </div>
            <p className="text-sm text-muted-foreground">
              Choose your SommelierAI plan
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-6 mb-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Monthly Revenue</p>
                <p className="text-3xl font-bold">
                  ${currentMonthlyRevenue.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Projected Monthly Revenue</p>
                <p className="text-3xl font-bold text-primary">
                  ${projectedMonthlyRevenue.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Revenue Increase</p>
                  <p className="text-2xl font-bold text-primary">
                    +${monthlyIncrease.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-background rounded-lg">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Annual Revenue Increase</p>
                  <p className="text-2xl font-bold text-secondary">
                    +${annualIncrease.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-primary">{customersUsingAI}</p>
            <p className="text-sm text-muted-foreground">AI-Assisted Customers/mo</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-primary">{(salesLift * 100).toFixed(0)}%</p>
            <p className="text-sm text-muted-foreground">Sales Lift per Customer</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-primary">{monthlyROI > 0 ? monthlyROI.toFixed(0) : 0}%</p>
            <p className="text-sm text-muted-foreground">Monthly ROI</p>
          </div>
          <div className="text-center p-4 bg-muted/30 rounded-lg">
            <p className="text-2xl font-bold text-primary">
              {paybackPeriod < 1 ? "<1" : paybackPeriod.toFixed(1)}
            </p>
            <p className="text-sm text-muted-foreground">Months to Payback</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-sm text-muted-foreground border-t pt-6">
          <p>
            * Calculations based on conservative 25% average transaction value increase for AI-assisted customers.
            Actual results may vary based on store size, product mix, and customer engagement.
            Data from 200+ stores using SommelierAI shows average sales lift of 25-30%.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
