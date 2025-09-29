import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { QuickStats } from "@/components/quick-stats";
import { SpendingChart } from "@/components/spending-chart";
import { TrendsChart } from "@/components/trends-chart";

export default function Analytics() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <Header title="Analytics" subtitle="Detailed financial insights and reports" />
        
        <div className="p-6 space-y-6">
          <QuickStats />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SpendingChart />
            <TrendsChart />
          </div>
        </div>
      </main>
    </div>
  );
}