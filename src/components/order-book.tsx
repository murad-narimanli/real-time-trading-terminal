import { asks, bids } from "@/lib/mock-data";

export function OrderBook() {
  const maxTotal = Math.max(...asks.concat(bids).map((level) => level.total));

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Order Book</h2>
        <span>Spread 21.50</span>
      </div>
      <div className="book">
        {[...asks].reverse().map((level) => (
          <div className="book-row ask" key={level.price}>
            <div className="depth" style={{ width: `${(level.total / maxTotal) * 100}%` }} />
            <span className="price-down">{level.price.toLocaleString()}</span>
            <span>{level.size}</span>
            <span>{level.total}</span>
          </div>
        ))}
        <div className="book-row">
          <strong className="price-up">43,520.24</strong>
          <span>Mark</span>
          <span>Index</span>
        </div>
        {bids.map((level) => (
          <div className="book-row bid" key={level.price}>
            <div className="depth" style={{ width: `${(level.total / maxTotal) * 100}%` }} />
            <span className="price-up">{level.price.toLocaleString()}</span>
            <span>{level.size}</span>
            <span>{level.total}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

