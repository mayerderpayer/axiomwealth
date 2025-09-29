import { useQuery } from "@tanstack/react-query";
import { Wallet, CreditCard, TrendingUp, PieChart, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface AnalyticsOverview {
  totalBalance: string;
  monthlySpending: string;
  monthlyIncome: string;
  investmentValue: string;
}

export function QuickStats() {
  const { data: analytics, isLoading } = useQuery<AnalyticsOverview>({
    queryKey: ["/api/analytics/overview"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="pt-6">
              <div className="h-4 bg-muted rounded mb-4"></div>
              <div className="h-8 bg-muted rounded mb-2"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center text-muted-foreground">
        Failed to load analytics data
      </div>
    );
  }

  const stats = [
    {
      title: "Total Balance",
      value: `$${analytics.totalBalance}`,
      change: "+12.5% from last month",
      trend: "up",
      icon: Wallet,
      color: "text-accent"
    },
    {
      title: "Monthly Spending",
      value: `$${analytics.monthlySpending}`,
      change: "-8.2% from last month",
      trend: "down",
      icon: CreditCard,
      color: "text-warning"
    },
    {
      title: "Monthly Income",
      value: `$${analytics.monthlyIncome}`,
      change: "+5.1% from last month",
      trend: "up",
      icon: TrendingUp,
      color: "text-success"
    },
    {
      title: "Investments",
      value: `$${analytics.investmentValue}`,
      change: "+23.4% from last month",
      trend: "up",
      icon: PieChart,
      color: "text-accent"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={stat.title} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">{stat.title}</h3>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="space-y-1">
              <p 
                className="text-3xl font-bold text-foreground number-font" 
                data-testid={`stat-${stat.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {stat.value}
              </p>
              <p className={`text-sm flex items-center ${
                stat.trend === "up" ? "text-success" : "text-destructive"
              }`}>
                {stat.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1" />
                )}
                {stat.change}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
