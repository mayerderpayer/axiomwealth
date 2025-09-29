import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Transaction } from "@shared/schema";

export function TransactionHistory() {
  const { data: transactions, isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
    queryFn: () => fetch("/api/transactions?limit=5").then(res => res.json()),
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">Recent Transactions</h3>
            <Button variant="ghost" className="text-accent hover:text-accent/80">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse flex items-center justify-between p-3 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div>
                    <div className="h-4 bg-muted rounded w-32 mb-2"></div>
                    <div className="h-3 bg-muted rounded w-24"></div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-muted rounded w-16 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">Recent Transactions</h3>
            <Button variant="ghost" className="text-accent hover:text-accent/80">
              View All
            </Button>
          </div>
          <div className="text-center text-muted-foreground">
            No transactions found
          </div>
        </CardContent>
      </Card>
    );
  }

  const getCategoryIcon = (category: string, icon?: string) => {
    if (icon) return icon;
    
    switch (category.toLowerCase()) {
      case 'food & dining':
        return 'fas fa-utensils';
      case 'income':
        return 'fas fa-building';
      case 'shopping':
        return 'fas fa-shopping-bag';
      case 'transportation':
        return 'fas fa-car';
      default:
        return 'fas fa-circle';
    }
  };

  const formatDate = (date: string | Date) => {
    const transactionDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (transactionDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (transactionDate.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return transactionDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">Recent Transactions</h3>
          <Button 
            variant="ghost" 
            className="text-accent hover:text-accent/80"
            data-testid="view-all-transactions"
          >
            View All
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div 
              key={transaction.id}
              className="transaction-item flex items-center justify-between p-3 rounded-lg"
              data-testid={`transaction-${transaction.id}`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'income' ? 'bg-success' :
                  transaction.category === 'Food & Dining' ? 'bg-accent' :
                  transaction.category === 'Shopping' ? 'bg-warning' :
                  transaction.category === 'Transportation' ? 'bg-destructive' :
                  'bg-muted'
                }`}>
                  <i className={`${getCategoryIcon(transaction.category, transaction.icon)} ${
                    transaction.type === 'income' || transaction.category === 'Transportation' ? 'text-white' :
                    'text-accent-foreground'
                  }`}></i>
                </div>
                <div>
                  <p className="font-medium text-foreground">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.category} • {formatDate(transaction.date)}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium number-font ${
                  transaction.type === 'income' ? 'text-success' : 'text-destructive'
                }`}>
                  {transaction.type === 'income' ? '+' : ''}${Math.abs(parseFloat(transaction.amount)).toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {transaction.cardId ? 'Card Payment' : 'Direct Deposit'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
