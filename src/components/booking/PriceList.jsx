import { useNavigate } from "react-router-dom";

// Klickbare Preisstufen-Liste – jede Stufe leitet zur Buchung (/buchen) weiter.
export default function PriceList({ pricing }) {
  const navigate = useNavigate();
  if (!Array.isArray(pricing) || pricing.length === 0) return null;
  return (
    <div className="divide-y divide-border">
      {pricing.map((tier) => (
        <button
          key={tier.label}
          type="button"
          onClick={() => navigate("/buchen")}
          className="group flex w-full items-center justify-between py-2 text-left transition-colors hover:text-primary"
        >
          <span className="text-sm text-muted-foreground transition-colors group-hover:text-primary">
            {tier.label}
          </span>
          <span className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
            {tier.price}
          </span>
        </button>
      ))}
    </div>
  );
}