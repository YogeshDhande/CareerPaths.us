import React from "react";
import { Link } from "react-router-dom";
import { BRAND_NAME } from "../utils/constants";

const FAQSection = () => {
  return (
    <section className="pt-0 pt-md-5">
      <div className="container">
        <div className="row g-4">
          {/* Left Title Section */}
          <div className="col-lg-6 col-xl-5">
            <h2 className="fs-1">Frequently Asked Questions</h2>
            <p className="mb-0">
              We are answering the most frequent questions. No worries if you do
              not find the exact one. You can find out more by searching or
              continuing by clicking the button below or directly{" "}
              <Link to={"/contact"} className="text-decoration-underline">
                Contact our supports
              </Link>
            </p>
          </div>

          {/* Accordion Section */}
          <div className="col-lg-6 ms-xl-auto">
            <div
              className="accordion accordion-icon accordion-bg-light"
              id="accordionFaq"
            >
              {/* Accordion item 1 */}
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
                    What is the {BRAND_NAME}?
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  aria-labelledby="headingOne"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    It is a personalised guidance report that helps families
                    understand their child’s natural strengths, learning style,
                    and best-fit career paths. It is powered by neuroscience,
                    AI, and ancient wisdom.
                  </div>
                </div>
              </div>

              {/* Accordion item 2 */}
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
                    Who is it for?
                  </button>
                </h2>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingTwo"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    The {BRAND_NAME} is designed for students and parents
                    who want clarity about learning, skills, and future
                    direction.
                  </div>
                </div>
              </div>

              {/* Accordion item 3 */}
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
                    How is it different from other tests?
                  </button>
                </h2>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingThree"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    Unlike aptitude or personality tests, the {BRAND_NAME}
                    analyses 231 parameters across 35 career paths. It offers
                    real depth, context, and emotional understanding.{" "}
                  </div>
                </div>
              </div>

              {/* Accordion item 4 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                  <button
                    className="accordion-button h6 rounded collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFour"
                    aria-expanded="false"
                    aria-controls="collapseFour"
                  >
                    How long does it take to receive the report?
                  </button>
                </h2>
                <div
                  id="collapseFour"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingFour"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    Once the details and payment are submitted, you will receive
                    the report digitally within a defined timeframe.
                  </div>
                </div>
              </div>

              {/* Accordion item 5 */}
              <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                  <button
                    className="accordion-button h6 rounded collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFive"
                    aria-expanded="false"
                    aria-controls="collapseFive"
                  >
                    What happens after purchase?
                  </button>
                </h2>
                <div
                  id="collapseFive"
                  className="accordion-collapse collapse"
                  aria-labelledby="headingFive"
                  data-bs-parent="#accordionFaq"
                >
                  <div className="accordion-body">
                    You will get your child’s complete report. If you have
                    chosen the Premium plan, you will also receive a one-on-one
                    session to interpret the results and create a personalised
                    action plan.{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
