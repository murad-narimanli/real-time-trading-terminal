"use client";

import { createChart, type CandlestickData, type IChartApi, type UTCTimestamp } from "lightweight-charts";
import { useEffect, useRef } from "react";
import { candles } from "@/lib/mock-data";

export function TradingChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const chart: IChartApi = createChart(containerRef.current, {
      height: 430,
      layout: {
        background: { color: "#111827" },
        textColor: "#8da0bd"
      },
      grid: {
        horzLines: { color: "#22304a" },
        vertLines: { color: "#22304a" }
      },
      rightPriceScale: {
        borderColor: "#293448"
      },
      timeScale: {
        borderColor: "#293448"
      }
    });

    const series = chart.addCandlestickSeries({
      downColor: "#ef5350",
      borderDownColor: "#ef5350",
      borderUpColor: "#19b37a",
      upColor: "#19b37a",
      wickDownColor: "#ef5350",
      wickUpColor: "#19b37a"
    });

    const startedAt = Date.UTC(2026, 6, 25, 9, 30) / 1000;
    const data: CandlestickData[] = candles.map((candle, index) => ({
      time: (startedAt + index * 1800) as UTCTimestamp,
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close
    }));

    series.setData(data);
    chart.timeScale().fitContent();

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth });
      }
    });
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, []);

  return (
    <section className="panel chart">
      <div className="panel-header">
        <h2>BTCUSDT Chart</h2>
        <span className="price-up">Live demo feed</span>
      </div>
      <div ref={containerRef} className="chart-canvas" />
    </section>
  );
}
