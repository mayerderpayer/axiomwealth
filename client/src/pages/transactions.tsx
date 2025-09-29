import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { TransactionHistory } from "@/components/transaction-history";

export default function Transactions() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        <Header title="Transactions" subtitle="View and manage your transaction history" />
        
        <div className="p-6">
          <TransactionHistory />
        </div>
      </main>
    </div>
  );
}