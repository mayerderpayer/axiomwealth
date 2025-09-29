import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Stock, PortfolioValue } from "@shared/schema";

export function StockMarket() {
  const queryClient = useQueryClient();
  
  const { data: stocks, isLoading: stocksLoading } = useQuery<Stock[]>({
    queryKey: ["/api/stocks"],
  });

  const { data: portfolioHistory, isLoading: portfolioLoading } = useQuery<PortfolioValue[]>({
    queryKey: ["/api/portfolio/history"],
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update stock prices every 30 seconds
      fetch("/api/stocks/update")
        .then(() => {
          queryClient.invalidateQueries({ queryKey: ["/api/stocks"] });
          queryClient.invalidateQueries({ queryKey: ["/api/portfolio/history"] });
        })
        .catch(console.error);
    }, 30000);

    return () => clearInterval(interval);
  }, [queryClient]);

  if (stocksLoading || portfolioLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Stock Market</h3>
          <div className="space-y-4 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-center justify-between p-4 rounded-lg bg-muted">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-muted-foreground rounded-full"></div>
                  <div>
                    <div className="h-4 bg-muted-foreground rounded w-24 mb-2"></div>
                    <div className="h-3 bg-muted-foreground rounded w-16"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-muted-foreground rounded w-16 mb-2"></div>
                  <div className="h-3 bg-muted-foreground rounded w-12"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="h-48 bg-muted rounded animate-pulse"></div>
        </CardContent>
      </Card>
    );
  }

  if (!stocks || stocks.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Stock Market</h3>
          <div className="text-center text-muted-foreground">
            No stock data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = portfolioHistory?.map(point => ({
    time: new Date(point.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    }),
    value: parseFloat(point.value)
  })) || [];

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-6">Stock Market</h3>
        <div className="space-y-4 mb-6">
          {stocks.map((stock) => (
            <div 
              key={stock.id}
              className="stock-ticker flex items-center justify-between p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
              data-testid={`stock-${stock.symbol.toLowerCase()}`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                  stock.symbol === 'AAPL' ? 'bg-accent' :
                  stock.symbol === 'TSLA' ? 'bg-success' :
                  'bg-warning'
                }`}>
                  {stock.symbol}
                </div>
                <div>
                  <p className="font-medium text-foreground">{stock.name}</p>
                  <p className="text-sm text-muted-foreground">NASDAQ</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground number-font">${stock.price}</p>
                <p className={`text-sm flex items-center justify-end ${
                  parseFloat(stock.changePercent) >= 0 ? 'text-success' : 'text-destructive'
                }`}>
                  {parseFloat(stock.changePercent) >= 0 ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {parseFloat(stock.changePercent) >= 0 ? '+' : ''}{stock.changePercent}%
                </p>
              </div>
            </div>
          ))}
        </div>

        {chartData.length > 0 && (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis 
                  dataKey="time" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  interval="preserveStartEnd"
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={['dataMin', 'dataMax']}
                  tickFormatter={(value) => `$${value.toFixed(0)}`}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Portfolio Value']}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, stroke: "hsl(var(--accent))", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
