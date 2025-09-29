const ALPHA_VANTAGE_API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY || process.env.ALPHA_VANTAGE_API_KEY || "demo";

export async function fetchStockPrice(symbol: string) {
  try {
    const response = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data["Error Message"]) {
      throw new Error(data["Error Message"]);
    }
    
    if (data["Note"]) {
      // API call frequency limit reached
      throw new Error("API call frequency limit reached");
    }
    
    const quote = data["Global Quote"];
    if (!quote) {
      throw new Error("No quote data available");
    }
    
    return {
      symbol: quote["01. symbol"],
      price: parseFloat(quote["05. price"]),
      change: parseFloat(quote["09. change"]),
      changePercent: parseFloat(quote["10. change percent"].replace("%", ""))
    };
  } catch (error) {
    console.error(`Failed to fetch stock price for ${symbol}:`, error);
    // Return null to indicate failure, let the caller handle it
    return null;
  }
}

export async function fetchMultipleStockPrices(symbols: string[]) {
  const promises = symbols.map(symbol => fetchStockPrice(symbol));
  const results = await Promise.allSettled(promises);
  
  return results
    .map((result, index) => ({
      symbol: symbols[index],
      data: result.status === 'fulfilled' ? result.value : null,
      error: result.status === 'rejected' ? result.reason : null
    }))
    .filter(result => result.data !== null);
}
