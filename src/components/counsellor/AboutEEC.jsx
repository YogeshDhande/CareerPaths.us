import Isotope from "isotope-layout";
import { useEffect, useRef } from "react";
import EECInteraction from "../../assets/images/eec-interaction.webp";
import DECVideoOne from "../../assets/videos/dec-video1.mp4";
import DECVideoTwo from "../../assets/videos/dec-video2.mp4";
import EasyReq from "../../assets/images/easy-req.webp";
import YourPath from "../../assets/images/your-path.webp";
import SectionHeading from "../utils/SectionHeading";
import { BRAND_NAME } from "../utils/constants";
const AboutEEC = () => {
  const isotopeContainer = useRef(null);

  useEffect(() => {
    // Initialize Isotope once component mounts
    new Isotope(isotopeContainer.current, {
      itemSelector: ".grid-item",
      layoutMode: "masonry",
    });
  }, []);
  return (
    <>
      <SectionHeading
        HeadingName={`Become a ${BRAND_NAME} Counsellor (SBC)`}
      />
      <section className="position-relative pt-0">
        <div className="container">
          <div
            className="row g-4 filter-container overflow-hidden"
            ref={isotopeContainer}
          >
            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card bg-transparent">
                <div className="overflow-hidden rounded-3 mb-4">
                  <img
                    src={EECInteraction}
                    className="card-img"
                    alt="course image"
                    style={{
                      height: "400px",
                      width: "100%",
                      objectFit: "cover",
                      objectPosition: "top left",
                    }}
                  />
                </div>

                {/* Card body */}
                <div className="card-body px-3 bg-light rounded-3">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">Imagine This</a>
                  </h2>
                  <p className="text-truncate-2">
                    - You’re the go-to expert in your community, guiding
                    students using our AI-powered {BRAND_NAME}.
                  </p>
                  <p>
                    - You build a flexible business that fits your lifestyle
                    with unlimited earning potential.
                  </p>
                  <p>
                    - You impact students every day, helping them unlock talents
                    and achieve dreams.
                  </p>
                </div>
              </div>
            </div>
            {/* Card item END */}

            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card bg-light p-3">
                <div className="card-body">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">Why Choose {BRAND_NAME}?</a>
                  </h2>
                  <p>
                    1. Make a Real Impact: Transform lives with a proven
                    program.
                  </p>
                  <p>2. Be Your Own Boss: Enjoy freedom and flexibility.</p>
                  <p>
                    3. Unlimited Earning Potential: Performance-based income
                    that scales.
                  </p>
                  <p>
                    4. Cutting-Edge Technology: AI-driven Scan Report +
                    Vedic-modern methodology.
                  </p>
                  <p>
                    5. Comprehensive Support: Training, ongoing support, and
                    marketing resources.
                  </p>
                </div>
              </div>
            </div>
            {/* Card item END */}

            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card h-100 bg-transparent">
                {/* Card image */}
                <div className="card-img-top rounded-3 overflow-hidden position-relative hover-overlay-top mb-4">
                  <div className="ratio ratio-16x9" style={{ width: "100%" }}>
                    <video
                      src={DECVideoOne}
                      autoPlay
                      muted
                      loop
                      playsInline
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        border: "none",
                        display: "block",
                      }}
                    />
                  </div>
                </div>
                {/* Card body */}
                <div className="card-body bg-light rounded-3 px-3">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">What You'll Do</a>
                  </h2>
                  <p className="text-truncate-2">
                    - Connect with students & families through schools, events,
                    and online channels.
                  </p>
                  <p>
                    - Provide personalized counselling sessions interpreting
                    Scan Reports.
                  </p>
                  <p>
                    - Manage leads, track progress, and grow your business using
                    our CRM.
                  </p>
                </div>
              </div>
            </div>
            {/* Card item END */}

            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card bg-transparent">
                <div className="card-img-top rounded-3 overflow-hidden position-relative hover-overlay-top mb-4">
                  <div className="ratio ratio-16x9" style={{ width: "100%" }}>
                    <video
                      src={DECVideoTwo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        border: "none",
                        display: "block",
                      }}
                    />
                  </div>
                </div>

                {/* Card body */}
                <div className="card-body bg-light rounded-3 px-3">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">Who We’re Looking For</a>
                  </h2>
                  <p>- Passionate about education and empowering students.</p>
                  <p>
                    - Excellent communicators with relationship-building skills.
                  </p>
                  <p>
                    - Self-motivated, driven to succeed, and ethically
                    committed.
                  </p>
                </div>
              </div>
            </div>
            {/* Card item END */}

            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card h-100 bg-transparent">
                {/* Card image */}
                <div className="overflow-hidden rounded-3 mb-4">
                  <img
                    src={EasyReq}
                    className="card-img"
                    alt="course image"
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                </div>
                {/* Card Body */}
                <div className="card-body bg-light rounded-3 px-3">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">Easy Requirements to Get Started</a>
                  </h2>
                  <p>- Bachelor's degree (any field). Master's preferred.</p>
                  <p>- Strong communication skills.</p>
                  <p>- Basic digital literacy.</p>
                </div>
              </div>
            </div>
            {/* Card item END */}

            {/* Card item START */}
            <div className="col-sm-6 col-lg-6 grid-item">
              <div className="card bg-transparent">
                <div
                  className="overflow-hidden rounded-3 mb-4"
                  style={{ height: "250px", objectFit: "cover" }}
                >
                  <img src={YourPath} className="card-img" alt="course image" />
                </div>

                {/* Card body */}
                <div className="card-body bg-light rounded-3 px-3">
                  {/* Title */}
                  <h2 className="card-title">
                    <a href="#">Your Path to Success</a>
                  </h2>
                  <p>1. Apply Online: Submit your application today.</p>
                  <p>2. Interview: Show your passion and skills.</p>
                  <p>
                    3. Get Trained: Become a certified {BRAND_NAME} SBC.
                  </p>
                  <p>
                    4. Launch Your Business: Transform lives and earn income.
                  </p>
                </div>
              </div>
            </div>
            {/* Card item END */}
          </div>{" "}
          {/* Row end */}
        </div>
      </section>
    </>
  );
};

export default AboutEEC;
