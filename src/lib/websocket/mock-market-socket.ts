export interface MarketTick {
  changePercent: number;
  price: number;
  timestamp: number;
}

type TickHandler = (tick: MarketTick) => void;

export class MockMarketSocket {
  private intervalId?: number;
  private price = 43520.24;
  private handlers = new Set<TickHandler>();

  connect() {
    this.intervalId = window.setInterval(() => {
      const delta = (Math.random() - 0.48) * 42;
      this.price = Math.max(42000, this.price + delta);
      this.handlers.forEach((handler) =>
        handler({
          changePercent: ((this.price - 42316) / 42316) * 100,
          price: this.price,
          timestamp: Date.now()
        })
      );
    }, 1200);
  }

  subscribe(handler: TickHandler) {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }

  close() {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }
  }
}

