"use client";
import { useState } from "react";

const money = (n: number) => (Number.isFinite(n) ? n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) : "$0");
const num = (n: number, d = 1) => (Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d }) : "0");

/** SEO ROI calculator. Every number is a visitor input; nothing is assumed about their results. */
export function RoiCalculator() {
  const [v, setV] = useState({ visits: 1000, conv: 3, close: 25, value: 1000, margin: 50, cost: 1500 });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: Math.max(0, Number(e.target.value) || 0) });
  const leads = v.visits * (v.conv / 100);
  const customers = leads * (v.close / 100);
  const revenue = customers * v.value;
  const profit = revenue * (v.margin / 100);
  const roi = v.cost > 0 ? ((profit - v.cost) / v.cost) * 100 : 0;
  const breakEven = v.value * (v.margin / 100) > 0 ? v.cost / (v.value * (v.margin / 100)) : 0;
  const field = (k: keyof typeof v, label: string, step = 1) => (
    <label>
      {label}
      <input type="number" inputMode="decimal" min={0} step={step} value={v[k]} onChange={set(k)} />
    </label>
  );
  return (
    <div className="calc">
      <div className="calc-in">
        {field("visits", "Monthly organic visits from SEO")}
        {field("conv", "Visit to lead conversion rate (%)", 0.1)}
        {field("close", "Lead to customer close rate (%)", 1)}
        {field("value", "Average revenue per customer ($)", 50)}
        {field("margin", "Gross margin (%)", 1)}
        {field("cost", "Monthly SEO cost ($)", 100)}
      </div>
      <div className="calc-out" aria-live="polite">
        <span className="label">Your monthly SEO ROI</span>
        <div className={`calc-big ${roi >= 0 ? "ok" : "warn"}`}>{num(roi, 0)}%</div>
        <dl>
          <div><dt>Leads per month</dt><dd>{num(leads)}</dd></div>
          <div><dt>New customers per month</dt><dd>{num(customers)}</dd></div>
          <div><dt>Revenue per month</dt><dd>{money(revenue)}</dd></div>
          <div><dt>Gross profit per month</dt><dd>{money(profit)}</dd></div>
          <div><dt>Profit after SEO cost</dt><dd>{money(profit - v.cost)}</dd></div>
          <div><dt>Customers needed to break even</dt><dd>{num(breakEven)}</dd></div>
        </dl>
        <p className="calc-note">The starting numbers are an example, not a forecast. Replace them with your own figures from Google Analytics and your sales records.</p>
      </div>
    </div>
  );
}
