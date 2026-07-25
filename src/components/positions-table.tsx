import { calculatePositionPnl, formatCurrency } from "@/lib/calculations";
import { positions } from "@/lib/mock-data";

export function PositionsTable() {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Open Positions</h2>
        <button className="ghost-action">Export CSV</button>
      </div>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Side</th>
              <th>Quantity</th>
                  <th>Entry</th>
                  <th>Mark</th>
                  <th>Unrealized P/L</th>
                  <th>Realized P/L</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => {
              const pnl = calculatePositionPnl(position);

              return (
                <tr key={position.id}>
                  <td>{position.symbol}</td>
                  <td className={position.side === "buy" ? "price-up" : "price-down"}>{position.side}</td>
                  <td>{position.quantity}</td>
                  <td>{formatCurrency(position.entryPrice)}</td>
                  <td>{formatCurrency(position.markPrice)}</td>
                  <td className={pnl >= 0 ? "price-up" : "price-down"}>{formatCurrency(pnl)}</td>
                  <td className="price-up">{formatCurrency(position.quantity * 18)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
