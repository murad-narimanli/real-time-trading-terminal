"use client";

import { useMemo } from "react";
import { calculateNotional, estimateFee, formatCurrency, labelForSide } from "@/lib/calculations";
import type { OrderSide, OrderType } from "@/lib/types";
import { useOrderStore } from "@/stores/order-store";

export function OrderTicket() {
  const { draft, updateDraft } = useOrderStore();
  const { price, quantity, side, type } = draft;

  const notional = useMemo(() => calculateNotional(quantity, price), [quantity, price]);
  const fee = estimateFee(notional);

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Order Ticket</h2>
        <span>{labelForSide(side)} BTCUSDT</span>
      </div>
      <div className="ticket-body">
        <div className="segmented">
          <button className={side === "buy" ? "active-buy" : ""} onClick={() => updateDraft({ side: "buy" })}>
            Buy
          </button>
          <button className={side === "sell" ? "active-sell" : ""} onClick={() => updateDraft({ side: "sell" })}>
            Sell
          </button>
        </div>
        <label className="field">
          <span className="label">Order type</span>
          <select value={type} onChange={(event) => updateDraft({ type: event.target.value as OrderType })}>
            <option value="market">Market</option>
            <option value="limit">Limit</option>
          </select>
        </label>
        <label className="field">
          <span className="label">Quantity BTC</span>
          <input
            min="0"
            step="0.01"
            type="number"
            value={quantity}
            onChange={(event) => updateDraft({ quantity: Number(event.target.value) })}
          />
        </label>
        <label className="field">
          <span className="label">Limit price</span>
          <input
            disabled={type === "market"}
            min="0"
            step="10"
            type="number"
            value={price}
            onChange={(event) => updateDraft({ price: Number(event.target.value) })}
          />
        </label>
        <div className="order-summary">
          <div className="row">
            <span>Notional</span>
            <strong>{formatCurrency(notional)}</strong>
          </div>
          <div className="row">
            <span>Estimated fee</span>
            <strong>{formatCurrency(fee)}</strong>
          </div>
          <div className="row">
            <span>Margin mode</span>
            <strong>Cross 5x</strong>
          </div>
        </div>
        <button className="primary-action">{side === "buy" ? "Place Buy Order" : "Place Sell Order"}</button>
      </div>
    </section>
  );
}
