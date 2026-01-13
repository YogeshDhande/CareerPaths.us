import { useEffect } from "react";
import { tns } from "tiny-slider";
import { BRAND_NAME } from "../utils/constants";
import {
  ParentFour,
  ParentOne,
  ParentThree,
  ParentTwo,
} from "../../assets/assestExport";

const ParentTestimonials = () => {
  useEffect(() => {
    tns({
      container: ".my-slider",
      items: 1,
      gutter: 15,
      slideBy: 1,
      mouseDrag: true,
      autoplay: true,
      autoplayTimeout: 6000,
      autoplayButtonOutput: false,
      speed: 600,
      loop: true, // do NOT use rewind
      controls: false,
      nav: false,
      responsive: {
        576: { items: 1 },
        768: { items: 2 },
        992: { items: 3 },
        1200: { items: 3 },
      },
    });
  }, []);
  return (
    <section className="bg-light position-relative py-5">
      <div className="container text-center">
        <div className="row mb-4">
          <div className="col-lg-8 mx-auto">
            <h2 className="fw-bold">What Our Parents Say</h2>
            <p>
              We let our results speak for themselves. Hear directly from
              parents who transformed their children's academic journeys.
            </p>
          </div>
        </div>

        {/* Tiny Slider Container */}
        <div className="my-slider">
          {/* Slide 2 */}
          <div className="slide bg-white p-4 rounded-3 shadow-sm mx-2 flex-shrink-0">
            <img
              src={ParentThree}
              loading="lazy"
              className="rounded-circle mb-3"
              alt="Parent Two"
              style={{ width: "100px", height: "100px" }}
            />
            <h6>
              Sarah Jenkins <span>(Mother), Seattle (Chloe, 12th Grade).</span>
            </h6>
            <p>
              The {BRAND_NAME} Program really took the guesswork out of the
              college search. Instead of pressure, we got a clear roadmap based
              on Chloe’s actual strengths. It helped us get on the same page and
              made talking about her future way less stressful.{" "}
            </p>
          </div>

          {/* Slide 3 */}
          <div className="slide bg-white p-4 rounded-3 shadow-sm mx-2 flex-shrink-0">
            <img
              src={ParentFour}
              loading="lazy"
              className="rounded-circle mb-3"
              alt="Parent Three"
              style={{ width: "100px", height: "100px" }}
            />
            <h6>
              Dr. Michael Stevens
              <span>(Father), Boston (Emily, 9th Grade).</span>
            </h6>
            <p>
              We were impressed by how precise and actionable the results were.
              The counselor’s guidance, backed by {BRAND_NAME}, helped our
              daughter rebuild her confidence, and we’ve seen a significant
              improvement in her practice test scores.{" "}
            </p>
          </div>

          {/* Slide 4 */}
          <div className="slide bg-white p-4 rounded-3 shadow-sm mx-2 flex-shrink-0">
            <img
              src={ParentOne}
              loading="lazy"
              className="rounded-circle mb-3 "
              alt="Parent Four"
              style={{ width: "100px", height: "100px" }}
            />
            <h6>
              Chris Anderson <span>(Father), Atlanta (Maya, Sophomore).</span>
            </h6>
            <p>
              This program literally translated all that complicated data into
              easy things we could do at the house. It’s been a huge
              relief—homework is finally productive now, and the stress level
              has gone down for everyone.
            </p>
          </div>

          {/* Slide 5 */}
          <div className="slide bg-white p-4 rounded-3 shadow-sm mx-2 flex-shrink-0">
            <img
              src={ParentTwo}
              loading="lazy"
              className="rounded-circle mb-3"
              alt="Parent Five"
              style={{ width: "100px", height: "100px" }}
            />
            <h6>
              Michelle Rodriguez <span>(Mother), Miami (Lucas, Junior).</span>
            </h6>
            <p>
              I love that this program is so hands-on. {BRAND_NAME} went beyond
              just listing strengths and gave us strategies we could actually
              use. Now, his study habits are consistent, focused, and totally
              results-driven.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentTestimonials;
