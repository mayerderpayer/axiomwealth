import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  CreditCard, 
  ArrowRightLeft, 
  PieChart, 
  TrendingUp, 
  Settings 
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "Cards", href: "/cards", icon: CreditCard },
  { name: "Transactions", href: "/transactions", icon: ArrowRightLeft },
  { name: "Analytics", href: "/analytics", icon: PieChart },
  { name: "Investments", href: "/investments", icon: TrendingUp },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <BarChart3 className="text-sidebar-primary-foreground text-lg" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-sidebar-foreground">FinanceHub</h1>
            <p className="text-sm text-muted-foreground">Personal Finance</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              data-testid={`nav-${item.name.toLowerCase()}`}
            >
              <a className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}>
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center space-x-3">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=40&h=40" 
            alt="Profile" 
            className="w-10 h-10 rounded-full" 
          />
          <div>
            <p className="font-medium text-sidebar-foreground">Alex Johnson</p>
            <p className="text-sm text-muted-foreground">Premium</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
