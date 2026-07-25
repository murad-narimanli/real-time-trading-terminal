import { MarketHeader } from "@/components/market-header";
import { OrderBook } from "@/components/order-book";
import { OrderTicket } from "@/components/order-ticket";
import { PortfolioPanel } from "@/components/portfolio-panel";
import { PositionsTable } from "@/components/positions-table";
import { ThemeToggle } from "@/components/theme-toggle";
import { TradingChart } from "@/components/trading-chart";
import { DemoAuthGate } from "@/features/auth/demo-auth-gate";

export default function TradingTerminalPage() {
  return (
    <DemoAuthGate>
      <main className="terminal-shell">
        <div className="terminal-actions">
          <ThemeToggle />
        </div>
        <MarketHeader />
        <section className="terminal-grid">
          <div className="chart-area">
            <TradingChart />
          </div>
          <aside className="side-stack">
            <OrderTicket />
            <OrderBook />
          </aside>
        </section>
        <section className="bottom-grid">
          <PortfolioPanel />
          <PositionsTable />
        </section>
      </main>
    </DemoAuthGate>
  );
}
