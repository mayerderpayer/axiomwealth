import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { QuickStats } from "@/components/quick-stats";
import { CreditCards } from "@/components/credit-cards";
import { SpendingChart } from "@/components/spending-chart";
import { TrendsChart } from "@/components/trends-chart";
import { StockMarket } from "@/components/stock-market";
import { TransactionHistory } from "@/components/transaction-history";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <Header />
        
        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <QuickStats />

          {/* Credit Cards Section */}
          <CreditCards />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SpendingChart />
            <TrendsChart />
          </div>

          {/* Stock Market & Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StockMarket />
            <TransactionHistory />
          </div>
        </div>
      </main>
    </div>
  );
}
