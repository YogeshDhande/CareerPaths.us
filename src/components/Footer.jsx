import { Link } from "react-router-dom";
import { SuccessBlueprintLogo } from "../assets/assestExport";
import { BRAND_NAME } from "./utils/constants";

const Footer = () => {
  return (
    <footer
      className="pt-0 rounded-4 position-relative mx-2 mx-md-4 mb-3"
      style={{ backgroundColor: "#0B5ED7" }}
    >
      {/* SVG decoration for curve */}
      <figure className="mb-0">
        <svg
          className="fill-body rotate-180"
          width="100%"
          height="150"
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
        >
          <path d="M0,150 L0,40 Q250,150 500,40 L580,150 Z" />
        </svg>
      </figure>

      <div className="container">
        {/* Row START */}
        <div className="row g-4 d-flex justify-content-between text-white">
          {/* Widget 1 START */}
          <div className="col-lg-3">
            {/* logo */}
            <Link to={"/"} className="me-0">
              <img
                className="light-mode-item "
                src={SuccessBlueprintLogo}
                alt={`${BRAND_NAME} Logo`}
                style={{ width: "280px",height:'75px',padding: "10px", borderRadius: "10px", background: "#fff" }}
              />
            </Link>
            <p className="my-3">
              CareerPaths is a student-focused career discovery and planning platform helping learners explore career options, identify strengths, and make informed education and career decisions.
            </p>
            {/* Social media icon */}
            <ul className="list-inline mb-0 mt-3">
              <li className="list-inline-item">
                <Link
                  className="btn btn-white btn-sm shadow px-2 text-facebook"
                  to={
                    "https://www.facebook.com"
                  }
                  target="_blank"
                >
                  <i className="fab fa-fw fa-facebook-f"></i>
                </Link>
              </li>
              <li className="list-inline-item">
                <Link
                  className="btn btn-white btn-sm shadow px-2 text-instagram"
                  to={"https://www.instagram.com"}
                  target="_blank"
                >
                  <i className="fab fa-fw fa-instagram"></i>
                </Link>
              </li>
              <li className="list-inline-item">
                <Link
                  className="btn btn-white btn-sm shadow px-2 text-linkedin"
                  to={"https://www.linkedin.com"}
                  target="_blank"
                >
                  <i className="fab fa-fw fa-linkedin-in"></i>
                </Link>
              </li>
            </ul>
          </div>
          {/* Widget 1 END */}

          {/* Widget 2 START */}
          <div className="col-lg-5 ms-auto">
            <div className="row g-4">
              {/* Link block */}
              <div className="col-6 col-md-6">
                <h5 className="mb-2 mb-md-4"></h5>
                <ul className="nav flex-column">
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to={"/"}
                      style={{ color: "#fff" }}
                    >
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      className="nav-link"
                      to={"/about"}
                      style={{ color: "#fff" }}
                    >
                      About us
                    </Link>
                  </li>
                  {/* <li className="nav-item">
                    <Link
                      to={"/dolphin_edtech_counsellor"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Counsellor
                    </Link>
                  </li> */}
                  <li className="nav-item">
                    <Link
                      to={"/your-careerpath"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Your CareerPath
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      to={"/franchise-benfits"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Franchise
                    </Link>
                  </li>
                </ul>
              </div>
              {/* Link block */}
              <div className="col-6 col-md-6">
                <h5 className="mb-2 mb-md-4" style={{ color: "#fff" }}>
                  Quick Links
                </h5>
                <ul className="nav flex-column ">
                  {/* <li className="nav-item">
                    <Link
                      to={"/dec-register"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Become a Counsellor
                    </Link>
                  </li> */}
                  <li className="nav-item">
                    <Link
                      to={"/cancellationAndRefundPolicy"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Cancellation &amp; Refund Policy
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link
                      to={"/shippingAndDeliveryPolicy"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Shipping &amp; Delivery Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={"/faq"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Widget 2 END */}
        </div>
        {/* Row END */}

        {/* Divider */}
        <hr className="mt-4 mb-0" />

        {/* Bottom footer */}
        <div className="py-3">
          <div className="container px-0">
            <div className="d-lg-flex justify-content-between align-items-center py-3 text-center text-md-left">
              {/* copyright text */}
              <div style={{ color: "#fff" }}>
                Copyrights ©2026 {BRAND_NAME}. All rights reserved.
              </div>
              {/* copyright links */}
              <div className="justify-content-center mt-3 mt-lg-0">
                <ul className="nav list-inline justify-content-center mb-0">
                  <li className="list-inline-item">
                    {/* Language selector */}
                    <div className="dropup mt-0 text-center text-sm-end"></div>
                  </li>
                  <li className="list-inline-item">
                    <Link
                      to={"/termsAndConditions"}
                      className="nav-link"
                      style={{ color: "#fff" }}
                    >
                      Terms & Conditions
                    </Link>
                  </li>
                  <li className="list-inline-item">
                    <Link
                      to={"/privacy-policy"}
                      className="nav-link pe-0"
                      style={{ color: "#fff" }}
                    >
                      Privacy policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
