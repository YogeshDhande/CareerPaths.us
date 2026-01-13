import { useLocation, useNavigate } from "react-router-dom";
import { selectUserPlan } from "../../apis/api";

const PricingPlansCard = ({ plan, index, isDisabled }) => {
  const navigate = useNavigate();
  const { state } = useLocation();
  console.log("state", state); // carries user data from /student-plan-list
  const email = state?.email || "";
  const phone = state?.phone || "";
  const firstName = state?.firstName || "";
  const lastName = state?.lastName || "";
  const loginId = state?.loginId || "";
  const role = state?.role || "student";
  const isMiddle = index === 3; // required for styling middle card

  const handleSelect = async () => {
    try {
      if (!email) {
        // New plan-first flow: user not registered yet
        navigate("/student-register", {
          state: { selectedPlan: plan, role: "student" },
        });
        return;
      }

      const data = await selectUserPlan(loginId, plan.plan);

      console.log("✅ Plan selected:", data.message);

      //  Navigate to checkout carrying the user context + plan info
      navigate("/checkout", {
        state: {
          email,
          phone,
          firstName,
          lastName,
          role,
          loginId,
          planName: plan.name,
          planKey: plan.plan,
          amount: plan.price,
        },
      });
    } catch (err) {
      console.error("❌ Plan selection failed:", err.message || err);
      alert(err.message || "Failed to select plan.");
    }
  };
  return (
    <div
      className={`card h-100 p-3 p-sm-4 rounded-3 border ${
        isMiddle
          ? "border-primary border-widthManual shadow-lg" // blue border + strong shadow
          : "border-success shadow-md" // normal cards
      }`}
      style={{
        transition: "transform 0.2s ease",
        transform: isMiddle ? "scale(0.95)" : "none",
        backgroundColor: "#fff",
      }}
    >
      {isMiddle && (
        <div
          className="badge bg-primary position-absolute top-0 start-50 translate-middle-x mt-n3 px-3 py-2 rounded-pill shadow-sm"
          style={{ zIndex: 10, pointerEvents: "none" }}
        >
          Coming Soon
        </div>
      )}
      {/* Plan Header section (Moved below the button) */}
      <div className="card-header p-0 mt-auto">
        <div className="d-flex justify-content-center align-items-center p-3 bg-light rounded-2 mt-3">
          <div>
            <h5 className="mb-0">{plan.name}</h5>
          </div>
        </div>
        <p className="mb-0 text-muted mt-2">{plan.description}</p>
      </div>
      {/* Features Section */}
      <div className="card-body pt-0">
        <div className="position-relative my-3 text-center">
          <hr />
          <p className="small position-absolute top-50 start-50 translate-middle bg-body px-3">
            All plans included
          </p>
        </div>

        <ul className="list-unstyled mt-2 mb-0">
          {Object.entries(plan.features).map(([key, feature], idx) => (
            <li className="d-flex align-items-start mb-3 h6 fw-light" key={idx}>
              {feature.available ? (
                <>
                  <i className="fa-solid fa-circle-check text-success me-2"></i>
                  <span>
                    <strong className="me-1">
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </strong>
                    {feature.label && (
                      <span className="fw-normal">({feature.label})</span>
                    )}
                  </span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-circle-xmark text-muted me-2"></i>
                  <span className="text-muted">
                    <del>
                      {key
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </del>
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      {/* Plan Header section (Moved below the button) */}
      <div className="card-header p-0 mt-auto position-relative">
        <div class="star-badge d-flex flex-column align-items-center justify-content-center">
          <span class="fw-bold fs-6">40% OFF</span>
          <small class="fs-7">Launch Offer</small>
        </div>
        <div
          className="d-flex flex-column justify-content-center align-items-center p-4 rounded-3"
          style={{ backgroundColor: "#343a40" }}
        >
          <div className="text-center">
            {/* Original Price */}
            <h5
              style={{
                fontSize: "1.2rem",
                color: "#ff4d4f",
                textDecoration: "line-through",
                marginBottom: "0.5rem",
              }}
            >
              ${plan.totalValue.toLocaleString()}/-
            </h5>

            {/* Discounted Price */}
            <h4
              style={{
                fontSize: "2rem",
                color: "#ffd633",
                fontWeight: "700",
                marginBottom: "0.5rem",
              }}
            >
              ${plan.price.toLocaleString()}/-
            </h4>

            {/* You Save */}
            <small
              style={{
                fontSize: "1rem",
                color: "#ffffff",
                fontStyle: "italic",
              }}
            >
              You save ${plan.youSave.toLocaleString()}
            </small>
          </div>
        </div>
      </div>
      {/* Unlock Button (Now at the top visually) */}
      <div className="card-footer text-center d-grid pb-0 border-0">
        <button
          onClick={handleSelect}
          className={`btn ${
            isMiddle ? "btn-outline-dark" : "btn-primary text-white"
          } w-100`}
        >
          {plan.planCTA}
        </button>
      </div>
    </div>
  );
};

export default PricingPlansCard;
