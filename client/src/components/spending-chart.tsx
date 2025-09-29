import { useQuery } from "@tanstack/react-query";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Card, CardContent } from "@/components/ui/card";

interface CategoryData {
  category: string;
  amount: string;
  count: number;
}

const COLORS = ["hsl(195, 100%, 50%)", "hsl(142, 100%, 50%)", "hsl(39, 100%, 50%)", "hsl(358, 75%, 59%)", "hsl(210, 6%, 45%)"];

export function SpendingChart() {
  const { data: categories, isLoading } = useQuery<CategoryData[]>({
    queryKey: ["/api/transactions/categories"],
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Spending Overview</h3>
          <div className="h-64 flex items-center justify-center">
            <div className="animate-pulse">
              <div className="w-48 h-48 bg-muted rounded-full"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!categories || categories.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-6">Spending Overview</h3>
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            No spending data available
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = categories.map((category) => ({
    name: category.category,
    value: parseFloat(category.amount),
    count: category.count
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{data.payload.name}</p>
          <p className="text-sm text-muted-foreground">
            ${data.value.toFixed(2)} ({data.payload.count} transactions)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-6">Spending Overview</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 space-y-2">
          {categories.slice(0, 5).map((category, index) => (
            <div key={category.category} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-muted-foreground">{category.category}</span>
              </div>
              <span 
                className="text-sm font-medium number-font"
                data-testid={`category-${category.category.toLowerCase().replace(/\s+/g, '-')}-amount`}
              >
                ${category.amount}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
