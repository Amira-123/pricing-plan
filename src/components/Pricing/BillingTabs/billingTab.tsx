import "./billingTab.css";
import type { BillingCycle } from "../../../types";
import { getCycleLabel } from "../../../utils/pricing";

interface IProps {
  tab: BillingCycle;
  onClick: (cycle: BillingCycle) => void;
}
const BillingTab = ({ tab, onClick }: IProps) => {
  const tabs: BillingCycle[] = ["monthly", "yearly"];

  return (
    <>
      <div className="billing-toggle">
        {tabs.map((cycle) => {
          const isActive = cycle === tab;
          return (
            <button
              key={cycle}
              type="button"
              aria-pressed={isActive}
              className={`billing-toggle__option ${isActive ? "billing-toggle__option--active" : ""}`}
              onClick={() => onClick(cycle)}
            >
              {getCycleLabel(cycle)}
            </button>
          );
        })}
      </div>
      <div className="row">
        <div className="plan-section col-md-8">
          {/* <p>plan :{plan}</p> */}
          <div className="row g-3">{/* <Pricecard></Pricecard> */}</div>
        </div>

        <div className="col-md-4 bg-danger">
          <div> add cards</div>
        </div>
      </div>
    </>
  );
};
export default BillingTab;
