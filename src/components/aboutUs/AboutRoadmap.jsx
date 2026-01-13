import BgImg from "../../assets/images/strategic.webp";
import { BRAND_NAME } from "../utils/constants";

export const AboutRoadmap = () => {
  return (
    <section className="pt-0 pt-md-5">
      <div className="container">
        <div className="row g-4">
          {/* Title and button */}
          {/* <div className="col-lg-6 col-xl-5">
            <h2 className="fs-1">Strategic Roadmap: Goals & Focus</h2>
            <p className="mb-0">
              Our overarching goal is to reach every caring parent and student
              seeking to unlock their child's self-potential. Our time-bound
              milestones guide our journey:
            </p>
          </div> */}
          <div
            className="col-lg-6 col-xl-5 text-white d-flex flex-column  p-4"
            style={{
              backgroundImage: `url(${BgImg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              borderRadius: "0.5rem",
            }}
          >
            {/* Overlay effect for readability */}
            <h2 className="fs-1 text-black mt-6">
              Strategic Roadmap: Goals &amp; Focus
            </h2>
            <p className="mb-0 text-black">
              Our overarching goal is to reach every caring parent and student
              seeking to unlock their child's self‑potential. Our time‑bound
              milestones guide our journey:
            </p>
          </div>

          <div className="col-lg-6 ms-xl-auto">
            {/* Accordion START */}
            <div
              className="accordion accordion-icon accordion-bg-light"
              id="accordionFaq"
            >
              {/* Accordion item */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                  <button
                    className="accordion-button h6 rounded"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    3-Month Goals: Foundation and Validation
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  aria-labelledby="headingOne"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    <div className="card-body">
                      <h6 className="card-title text-primary mb-3">🎯 Goal</h6>
                      <p className=" mb-4">
                        Secure strong initial market adoption and product
                        validation among core target demographics.
                      </p>

                      <h6 className="card-title text-success mb-3">
                        ⚡ Immediate Focus Points
                      </h6>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item">
                          <strong>Product Refinement:</strong> Optimize the user
                          experience of the {BRAND_NAME} Report and its
                          delivery mechanism.
                        </li>
                        <li className="list-group-item">
                          <strong>Pilot Launch &amp; Feedback:</strong>{" "}
                          Successfully deploy the DEC Program pilot with a
                          specific cohort of educators and gather comprehensive
                          feedback.
                        </li>
                        <li className="list-group-item">
                          <strong>Content &amp; Outreach:</strong> Develop
                          compelling marketing materials targeting the emotional
                          need of caring parents and start focused, localized
                          outreach campaigns.
                        </li>
                        <li className="list-group-item">
                          <strong>System Setup:</strong> Finalize the scalable
                          infrastructure for report generation{" "}
                          <em>(Mr. Sanke&apos;s priority)</em>.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion item */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                  <button
                    className="accordion-button h6 rounded collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    6-Month Goals: Growth and Expansion
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingTwo"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    <div className="card-body">
                      <h6 className="card-title text-primary mb-2">🎯 Goal</h6>
                      <p className="mb-4">
                        Achieve a 10x increase in paid users and scale the DEC
                        program to three new regions.
                      </p>

                      <h6 className="card-title text-success mb-3">
                        ⚡ Key Focus Areas
                      </h6>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item">
                          <strong>Strategic Partnerships:</strong> Establish key
                          partnerships with educational institutions.
                        </li>
                        <li className="list-group-item">
                          <strong>Automation:</strong> Automate core customer
                          acquisition processes.
                        </li>
                        <li className="list-group-item">
                          <strong>Program Optimization:</strong> Optimize the
                          teacher enrollment and income model for the DEC
                          Program.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion item */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                  <button
                    className="accordion-button h6 rounded collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseThree"
                  >
                    12-Month Goals: Market Leadership
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingThree"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    <div className="card-body">
                      <h6 className="card-title text-primary mb-2">🎯 Goal</h6>
                      <p className="mb-4">
                        Become the recognized leader in personalized edtech
                        career guidance in the national market and achieve
                        sustained, profitable growth.
                      </p>

                      <h6 className="card-title text-success mb-3">
                        ⚡ Key Focus Areas
                      </h6>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item">
                          <strong>Network Expansion:</strong> Significantly
                          expand the teacher network to provide nationwide
                          coverage.
                        </li>
                        <li className="list-group-item">
                          <strong>Innovation:</strong> Invest in R&amp;D to
                          launch the next version of the {BRAND_NAME}
                          Report.
                        </li>
                        <li className="list-group-item">
                          <strong>Impact Measurement:</strong> Establish
                          measurable impact data showing improved student
                          outcomes based on our guidance.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Accordion END */}
          </div>
        </div>
      </div>
    </section>
  );
};
