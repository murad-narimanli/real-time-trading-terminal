import type { Candle, OrderBookLevel, PortfolioAsset, Position } from "./types";

export const candles: Candle[] = [
  { time: "09:30", open: 42620, high: 42780, low: 42480, close: 42720 },
  { time: "10:00", open: 42720, high: 42940, low: 42610, close: 42890 },
  { time: "10:30", open: 42890, high: 43020, low: 42780, close: 42960 },
  { time: "11:00", open: 42960, high: 43140, low: 42840, close: 43080 },
  { time: "11:30", open: 43080, high: 43220, low: 42920, close: 43110 },
  { time: "12:00", open: 43110, high: 43320, low: 43020, close: 43280 },
  { time: "12:30", open: 43280, high: 43440, low: 43120, close: 43310 },
  { time: "13:00", open: 43310, high: 43580, low: 43270, close: 43520 }
];

export const asks: OrderBookLevel[] = [
  { price: 43580.5, size: 0.42, total: 0.42 },
  { price: 43572.1, size: 0.86, total: 1.28 },
  { price: 43560.4, size: 1.12, total: 2.4 },
  { price: 43552.9, size: 0.73, total: 3.13 },
  { price: 43540.2, size: 1.64, total: 4.77 }
];

export const bids: OrderBookLevel[] = [
  { price: 43518.7, size: 1.32, total: 1.32 },
  { price: 43508.2, size: 0.94, total: 2.26 },
  { price: 43496.8, size: 2.21, total: 4.47 },
  { price: 43484.5, size: 1.48, total: 5.95 },
  { price: 43472.6, size: 0.68, total: 6.63 }
];

export const positions: Position[] = [
  {
    id: "pos_btc_long",
    symbol: "BTCUSDT",
    side: "buy",
    quantity: 0.65,
    entryPrice: 42120,
    markPrice: 43520
  },
  {
    id: "pos_eth_short",
    symbol: "ETHUSDT",
    side: "sell",
    quantity: 3.2,
    entryPrice: 2380,
    markPrice: 2338
  }
];

export const portfolioAssets: PortfolioAsset[] = [
  { symbol: "BTC", value: 28288, allocation: 56 },
  { symbol: "ETH", value: 7482, allocation: 15 },
  { symbol: "USDT", value: 14560, allocation: 29 }
];

