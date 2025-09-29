import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Card as CardType } from "@shared/schema";

export function CreditCards() {
  const { data: cards, isLoading } = useQuery<CardType[]>({
    queryKey: ["/api/cards"],
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">My Cards</h3>
            <Button className="glow-accent" data-testid="button-add-card">
              <Plus className="w-4 h-4 mr-2" />
              Add Card
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-48 bg-muted rounded-xl animate-pulse"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!cards || cards.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-foreground">My Cards</h3>
            <Button className="glow-accent" data-testid="button-add-card">
              <Plus className="w-4 h-4 mr-2" />
              Add Card
            </Button>
          </div>
          <div className="text-center text-muted-foreground">
            No cards found. Add your first card to get started.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">My Cards</h3>
          <Button className="glow-accent" data-testid="button-add-card">
            <Plus className="w-4 h-4 mr-2" />
            Add Card
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div 
              key={card.id}
              className={`${card.gradient} text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer animate-fade-in`}
              data-testid={`card-${card.type}-${card.lastFour}`}
            >
              <div className="flex justify-between items-start mb-8">
                <div className="text-white/80 text-sm uppercase">{card.type}</div>
                <div className="text-white/80 text-sm uppercase">{card.cardType}</div>
              </div>
              <div className="space-y-4">
                <div className="number-font text-lg tracking-wider">
                  {card.type === 'amex' ? 
                    `${card.type.toUpperCase().slice(0, 4)} ****** ${card.lastFour}` :
                    `${card.lastFour.slice(0, 2)}** **** **** ${card.lastFour.slice(-2)}`
                  }
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-white/60 text-xs">VALID THRU</div>
                    <div className="number-font text-sm">{card.expiryDate}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/60 text-xs">CARDHOLDER</div>
                    <div className="text-sm font-medium">{card.cardholderName}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
