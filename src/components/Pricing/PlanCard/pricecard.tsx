import plans from "../../../data/data";
import heroImg from "../../../assets/icon.svg";
const PlanCard = () => {
  return (
    <>
      {plans.map((plan) => (
        <div
          className="col-md-4 price-card"
          key={plan.id}
        >
          <div className="card-price">
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <div>
              <h2>{plan.monthlyPrice}</h2>
              <span>/mo</span>
            </div>
            <p>Billed Annualy</p>
            <hr />
            {/* features */}
            <p>Includes Features</p>
            {plan.features.map((feat) => (
              <div key={feat}>
                <span>
                  <img
                    src={heroImg}
                    alt=""
                  />
                </span>
                <p>{feat}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default PlanCard;
