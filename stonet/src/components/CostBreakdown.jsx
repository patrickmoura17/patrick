import { money } from "../data.js";

// Line-by-line delivered cost: supplier price + freight + duties + fees + truck.
export default function CostBreakdown({ result, title = "Delivered cost estimate" }) {
  return (
    <div className="breakdown">
      <table>
        <caption>{title}</caption>
        <tbody>
          {result.lines.map((l) => (
            <tr key={l.label}>
              <th>{l.label}<span>{l.note}</span></th>
              <td>{money(l.amount)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>Total delivered</th>
            <td>{money(result.total)}</td>
          </tr>
          <tr className="per">
            <th>{result.sqft.toLocaleString()} sq ft · ≈ {result.days} days door to door</th>
            <td>{money(result.perSqft, true)}/sq ft</td>
          </tr>
        </tfoot>
      </table>
      <p className="muted small">
        Estimate only. Freight, duty and trucking rates are placeholders you can change under <a href="#/settings">Cost assumptions</a>; a real quote comes from the forwarder and customs broker before you pay. Typical local-distributor price for the same material: ≈ {money(result.distributorEstimate)}.
      </p>
    </div>
  );
}
