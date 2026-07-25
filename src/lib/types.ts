export type OrderSide = "buy" | "sell";
export type OrderType = "market" | "limit";

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface OrderBookLevel {
  price: number;
  size: number;
  total: number;
}

export interface Position {
  id: string;
  symbol: string;
  side: OrderSide;
  quantity: number;
  entryPrice: number;
  markPrice: number;
}

export interface PortfolioAsset {
  symbol: string;
  value: number;
  allocation: number;
}

