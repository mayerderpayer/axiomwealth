import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTransactionSchema, insertCardSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Cards
  app.get("/api/cards", async (req, res) => {
    try {
      const cards = await storage.getCards();
      res.json(cards);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cards" });
    }
  });

  app.post("/api/cards", async (req, res) => {
    try {
      const validatedData = insertCardSchema.parse(req.body);
      const card = await storage.createCard(validatedData);
      res.json(card);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid card data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create card" });
      }
    }
  });

  app.get("/api/cards/selected", async (req, res) => {
    try {
      const selectedCard = await storage.getSelectedCard();
      res.json(selectedCard);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch selected card" });
    }
  });

  app.post("/api/cards/:id/select", async (req, res) => {
    try {
      const selectedCard = await storage.selectCard(req.params.id);
      if (!selectedCard) {
        res.status(404).json({ message: "Card not found" });
        return;
      }
      res.json(selectedCard);
    } catch (error) {
      res.status(500).json({ message: "Failed to select card" });
    }
  });

  app.patch("/api/cards/:id", async (req, res) => {
    try {
      const validatedData = insertCardSchema.partial().parse(req.body);
      const updatedCard = await storage.updateCard(req.params.id, validatedData);
      if (!updatedCard) {
        res.status(404).json({ message: "Card not found" });
        return;
      }
      res.json(updatedCard);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid card data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update card" });
      }
    }
  });

  // Transactions
  app.get("/api/transactions", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const selectedCard = await storage.getSelectedCard();
      
      const transactions = selectedCard
        ? await storage.getTransactionsByCard(selectedCard.id)
        : await storage.getTransactions(limit);
      
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.get("/api/transactions/categories", async (req, res) => {
    try {
      const selectedCard = await storage.getSelectedCard();
      const categories = selectedCard 
        ? await storage.getTransactionsByCategoryForCard(selectedCard.id)
        : await storage.getTransactionsByCategory();
      res.json(categories);
    } catch (error) {
      console.error("Transaction categories error:", error);
      res.status(500).json({ message: "Failed to fetch transaction categories", error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.post("/api/transactions", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.parse(req.body);
      const transaction = await storage.createTransaction(validatedData);
      res.json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid transaction data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create transaction" });
      }
    }
  });

  app.patch("/api/transactions/:id", async (req, res) => {
    try {
      const validatedData = insertTransactionSchema.partial().parse(req.body);
      const updatedTransaction = await storage.updateTransaction(req.params.id, validatedData);
      if (!updatedTransaction) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }
      res.json(updatedTransaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid transaction data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update transaction" });
      }
    }
  });

  app.delete("/api/transactions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTransaction(req.params.id);
      if (!deleted) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }
      res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete transaction" });
    }
  });

  app.delete("/api/cards/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteCard(req.params.id);
      if (!deleted) {
        res.status(404).json({ message: "Card not found" });
        return;
      }
      res.json({ message: "Card deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete card" });
    }
  });

  // Balance History
  app.get("/api/balance-history", async (req, res) => {
    try {
      const cardId = req.query.cardId as string | undefined;
      const history = await storage.getBalanceHistory(cardId);
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch balance history" });
    }
  });

  // Stocks
  app.get("/api/stocks", async (req, res) => {
    try {
      const stocks = await storage.getStocks();
      res.json(stocks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stocks" });
    }
  });

  // Portfolio
  app.get("/api/portfolio/history", async (req, res) => {
    try {
      const history = await storage.getPortfolioHistory();
      res.json(history);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch portfolio history" });
    }
  });

  // Analytics
  app.get("/api/analytics/overview", async (req, res) => {
    try {
      const selectedCard = await storage.getSelectedCard();
      
      let totalBalance, monthlySpending, monthlyIncome;
      
      if (selectedCard) {
        totalBalance = selectedCard.balance;
        monthlySpending = await storage.getMonthlySpendingByCard(selectedCard.id);
        monthlyIncome = await storage.getMonthlyIncomeByCard(selectedCard.id);
      } else {
        totalBalance = await storage.getTotalBalance();
        monthlySpending = await storage.getMonthlySpending();
        monthlyIncome = await storage.getMonthlyIncome();
      }
      
      const investmentValue = await storage.getInvestmentValue();

      res.json({
        totalBalance,
        monthlySpending,
        monthlyIncome,
        investmentValue,
        selectedCardId: selectedCard?.id || null
      });
    } catch (error) {
      console.error("Analytics overview error:", error);
      res.status(500).json({ message: "Failed to fetch analytics overview", error: error instanceof Error ? error.message : String(error) });
    }
  });

  app.get("/api/analytics/trends", async (req, res) => {
    try {
      const selectedCard = await storage.getSelectedCard();
      const trends = selectedCard 
        ? await storage.getMonthlyTrendsByCard(selectedCard.id) 
        : await storage.getMonthlyTrends();
      res.json(trends);
    } catch (error) {
      console.error("Analytics trends error:", error);
      res.status(500).json({ message: "Failed to fetch monthly trends", error: error instanceof Error ? error.message : String(error) });
    }
  });

  // User Settings
  app.get("/api/settings", async (req, res) => {
    try {
      const settings = await storage.getUserSettings();
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user settings" });
    }
  });

  app.patch("/api/settings", async (req, res) => {
    try {
      const userId = "default_user";
      const settings = await storage.updateUserSettings(userId, req.body);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user settings" });
    }
  });

  // Stock Market API integration
  app.get("/api/stocks/update", async (req, res) => {
    try {
      // This would typically fetch from Alpha Vantage or similar API
      // For now, simulate live updates
      const stocks = await storage.getStocks();
      const updatedStocks = await Promise.all(
        stocks.map(async (stock) => {
          const priceChange = (Math.random() - 0.5) * 10; // Random price change
          const newPrice = parseFloat(stock.price) + priceChange;
          const changePercent = (priceChange / parseFloat(stock.price)) * 100;
          
          return await storage.createOrUpdateStock({
            symbol: stock.symbol,
            name: stock.name,
            price: newPrice.toFixed(2),
            change: priceChange.toFixed(2),
            changePercent: changePercent.toFixed(2),
            marketCap: stock.marketCap
          });
        })
      );
      
      res.json(updatedStocks);
    } catch (error) {
      res.status(500).json({ message: "Failed to update stock prices" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
