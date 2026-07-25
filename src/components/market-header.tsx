"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { formatCurrency } from "@/lib/calculations";
import { fetchMarketSnapshot } from "@/lib/api/market";
import { MockMarketSocket } from "@/lib/websocket/mock-market-socket";

const metrics = [
  ["24h High", "$43,580.50", ""],
  ["24h Low", "$42,480.00", ""],
  ["Volume", "18.42K BTC", ""],
  ["Funding", "0.012%", "price-up"],
  ["Latency", "24 ms", ""]
];

export function MarketHeader() {
  const [price, setPrice] = useState(43520.24);
  const [change, setChange] = useState(2.84);
  const { data } = useQuery({
    queryKey: ["market-snapshot", "BTCUSDT"],
    queryFn: fetchMarketSnapshot
  });

  useEffect(() => {
    const socket = new MockMarketSocket();
    const unsubscribe = socket.subscribe((tick) => {
      setPrice(tick.price);
      setChange(tick.changePercent);
    });
    socket.connect();

    return () => {
      unsubscribe();
      socket.close();
    };
  }, []);

  return (
    <header className="market-header">
      <div className="metric symbol-card">
        <div className="symbol-logo">BTC</div>
        <div>
          <span>BTCUSDT Perpetual</span>
          <strong>{formatCurrency(price)}</strong>
        </div>
      </div>
      <div className="metric">
        <span>24h Change</span>
        <strong className={change >= 0 ? "price-up" : "price-down"}>{change.toFixed(2)}%</strong>
      </div>
      {metrics.map(([label, value, className]) => (
        <div className="metric" key={label}>
          <span>{label}</span>
          <strong className={className}>{label === "Latency" && data ? `${data.latencyMs} ms` : value}</strong>
        </div>
      ))}
    </header>
  );
}
