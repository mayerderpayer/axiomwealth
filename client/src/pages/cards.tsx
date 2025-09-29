import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { CreditCards } from "@/components/credit-cards";

export default function Cards() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <Header title="Cards" subtitle="Manage your credit cards and accounts" />
        
        <div className="p-6">
          <CreditCards />
        </div>
      </main>
    </div>
  );
}