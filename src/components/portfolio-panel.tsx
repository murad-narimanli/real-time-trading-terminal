import { formatCurrency } from "@/lib/calculations";
import { portfolioAssets } from "@/lib/mock-data";

export function PortfolioPanel() {
  const total = portfolioAssets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Portfolio</h2>
        <span>{formatCurrency(total)}</span>
      </div>
      <div className="portfolio-grid">
        {portfolioAssets.map((asset) => (
          <div className="allocation" key={asset.symbol}>
            <div className="row">
              <span>{asset.symbol}</span>
              <strong>{formatCurrency(asset.value)}</strong>
            </div>
            <div className="allocation-track">
              <div className="allocation-fill" style={{ width: `${asset.allocation}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

