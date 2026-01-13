import { useLocation, useNavigate } from "react-router-dom";

const PricingSection = () => {
  const { state } = useLocation() || {};
  const {
    email = "",
    firstName = "",
    lastName = "",
    phone = "",
    role = "",
    loginId = "",
  } = state || {};
  const navigate = useNavigate();
  const handleGetStarted = (planName, amount) => {
    // package all details
    navigate("/checkout", {
      state: {
        firstName,
        lastName,
        email,
        phone,
        role,
        loginId,
        planName,
        amount,
      },
    });
  };
  return (
    <section className="py-5 price-wrap">
      <div className="container">
        <div className="row g-4 position-relative mb-4">
          {/* SVG decoration */}
          <figure className="position-absolute top-0 start-0 d-none d-sm-block">
            <svg width="22px" height="22px" viewBox="0 0 22 22">
              <polygon
                className="fill-purple"
                points="22,8.3 13.7,8.3 13.7,0 8.3,0 8.3,8.3 0,8.3 0,13.7 8.3,13.7 8.3,22 13.7,22 13.7,13.7 22,13.7 "
              ></polygon>
            </svg>
          </figure>

          {/* Title and Search */}
          <div className="col-lg-10 mx-auto text-center position-relative">
            {/* SVG decoration */}
            <figure className="position-absolute top-50 end-0 translate-middle-y d-none d-md-block">
              <svg width="27px" height="27px">
                <path
                  className="fill-orange"
                  d="M13.122,5.946 L17.679,-0.001 L17.404,7.528 L24.661,5.946 L19.683,11.533 L26.244,15.056 L18.891,16.089 L21.686,23.068 L15.400,19.062 L13.122,26.232 L10.843,19.062 L4.557,23.068 L7.352,16.089 L-0.000,15.056 L6.561,11.533 L1.582,5.946 L8.839,7.528 L8.565,-0.001 L13.122,5.946 Z"
                ></path>
              </svg>
            </figure>
            {/* Title */}
            <h1>Affordable Pricing Packages</h1>
            <p className="mb-4 pb-1">
              Perceived end knowledge certainly day sweetness why cordially
            </p>
          </div>
        </div>

        {/* Pricing START */}
        <div className="row g-4">
          {/* Pricing item START */}
          <div className="col-md-6 col-xl-4">
            <div className="card border rounded-3 p-2 p-sm-4 h-100">
              <div className="card-header p-0">
                <div className="d-flex justify-content-between align-items-center p-3 bg-light rounded-2">
                  <div>
                    <h5 className="mb-0">Basic</h5>
                    <div className="badge text-bg-dark mb-0 rounded-pill">
                      Most popular
                    </div>
                  </div>
                  <div>
                    <h4
                      className="text-success mb-0 plan-price"
                      data-monthly-price="$20"
                      data-annual-price="$570"
                    >
                      ₹ 7,000/-
                    </h4>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="position-relative my-3 text-center">
                <hr />
                <p className="small position-absolute top-50 start-50 translate-middle bg-body px-3">
                  All plans included
                </p>
              </div>

              <div className="card-body pt-0">
                <ul className="list-unstyled mt-2 mb-0">
                  <li className="mb-3 h6 fw-light">
                    <i className="bi bi-patch-check-fill text-success me-2"></i>
                    Official DEC Certification (Career Counsellor Certified)
                  </li>
                  <li className="mb-3 h6 fw-light">
                    <i className="bi bi-patch-check-fill text-success me-2"></i>
                    Business-in-a-Box Setup (Branding + Tools + Training)
                  </li>
                  <li className="mb-3 h6 fw-light">
                    <i className="bi bi-patch-check-fill text-success me-2"></i>
                    CRM Dashboard to Manage Students & Counselling Sessions
                  </li>
                </ul>
              </div>

              <div className="card-footer text-center d-grid pb-0">
                <button
                  type="button"
                  onClick={() => handleGetStarted("Basic", 7000)}
                  className="btn btn-light mb-0"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
          {/* Pricing item END */}
        </div>
        {/* Pricing END */}
      </div>
    </section>
  );
};

export default PricingSection;
