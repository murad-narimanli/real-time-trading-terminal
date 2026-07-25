import type { OrderSide, Position } from "./types";

export function formatCurrency(value: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2
  }).format(value);
}

export function calculateNotional(quantity: number, price: number) {
  return quantity * price;
}

export function calculatePositionPnl(position: Position) {
  const direction = position.side === "buy" ? 1 : -1;
  return (position.markPrice - position.entryPrice) * position.quantity * direction;
}

export function estimateFee(notional: number) {
  return notional * 0.0006;
}

export function labelForSide(side: OrderSide) {
  return side === "buy" ? "Buy" : "Sell";
}

