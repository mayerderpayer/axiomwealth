import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { StockMarket } from "@/components/stock-market";

export default function Investments() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <Header title="Investments" subtitle="Track your portfolio and market performance" />
        
        <div className="p-6">
          <StockMarket />
        </div>
      </main>
    </div>
  );
}