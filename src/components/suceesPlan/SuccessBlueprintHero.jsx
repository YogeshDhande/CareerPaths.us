import SuccessHero from "../../assets/images/success-bluepreint.webp";

import { Link } from "react-router-dom";
import { BRAND_NAME } from "../utils/constants";

const SuccessBlueprintHero = () => {
  return (
    <section className="pt-0 pt-lg-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          {/* Left side START */}
          <div className="col-lg-6">
            {/* Title */}
            <h2 className="h1 mb-4">{BRAND_NAME} </h2>
            <p className="mb-4">
             In a world of generic advice and one-size-fits-all education, your child is more than just a statistic. They are a unique constellation of talents, abilities, and potential. The '{BRAND_NAME}' is the key to decoding that potential. We don't just provide answers; we ignite a journey of self-discovery and unparalleled achievement. 
            </p>
            <p>Our report is available in three powerful tiers; each designed to meet your needs and exceed your expectations. </p>


            {/* Button */}
            <Link to={'/student-register'} style={{ background: "#800000", color: "#fff" }} className="btn mb-0">
              Discover Potential
            </Link>
          </div>
          {/* Left side END */}

          {/* Right side START */}
          <div className="col-lg-6 position-relative">
            {/* Image */}
            <img
              src={SuccessHero}
              className="rounded-2"
              alt="about section"
            />
          </div>
          {/* Right side END */}
        </div>
      </div>
    </section>
  );
};

export default SuccessBlueprintHero;
