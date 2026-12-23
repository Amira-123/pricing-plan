import BillingTab from "../../components/Pricing/BillingTabs/billingTab";
import { usePricingBuilder } from "../../hooks/buildingPrice";
import "./index.css";
const PricingSection = () => {
  const { cycle, setCycle } = usePricingBuilder();
  return (
    <>
      <section className="builder">
        <header className="builder__header">
          <h1 className="builder__title">Choose your plan</h1>
          <p className="builder__subtitle">
            Compare plans, select add-ons, and review your yearly subscription.
          </p>
        </header>

        <BillingTab
          tab={cycle}
          onClick={setCycle}
        />
      </section>
    </>
  );
};
export default PricingSection;
