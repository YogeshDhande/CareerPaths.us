import React from "react";
import OurVision from "../../assets/images/our-vision.webp";
import { BRAND_NAME } from "../utils/constants";
const AboutDEMSection = () => {
  return (
    <>
      <section className="pt-0 ">
        <div className="container">
          {/* Title */}
          <div className="row mb-4">
            <div className="col-lg-10 ">
              <h3 className="">🚸 Why We Exist</h3>
              <p className="">
                In today’s world, many students are nudged into careers they
                didn’t choose, leading to stress, wasted years and eroded
                self-belief. Parents often invest heavily in coaching without
                truly knowing if it’s the right fit.
              </p>
              <p className="">
                We exist to change that. By decoding each child’s unique design,
                we help families move from confusion to clarity. Every decision
                about learning, skills and career becomes rooted in insight and
                confidence.
              </p>

              <h3 className=" mt-3 mb-2 ">
                🔬 Our Approach: The {BRAND_NAME} Method
              </h3>
              <p className="">
                We’ve developed a proprietary approach that bridges ancient
                wisdom with modern science. Our methodology combines:
              </p>
              <ul className=" ms-4 mb-3">
                <li className="mb-1">
                  Vedic principles to reveal innate tendencies
                </li>
                <li className="mb-1">
                  AI & neuroscience analytics to decode cognitive and emotional
                  patterns
                </li>
                <li className="mb-1">
                  Behavioral psychology to foster growth, resilience, and
                  self-belief
                </li>
              </ul>
              <p className="">
                This fusion helps us create a holistic view of a child’s
                intellectual, emotional, and spiritual potential and not just
                their academic performance.
              </p>

              <h3 className=" mt-3 mb-2">
                📘 Our Flagship Product: The {BRAND_NAME}
              </h3>
              <p className="">
                The {BRAND_NAME} is not just a report, it’s a personalized
                life map. It reveals:
              </p>
              <ul className=" ms-4 mb-2">
                <li className="mb-1">
                  A child’s natural strengths, challenges and learning style
                </li>
                <li className="mb-1">
                  Ideal career clusters aligned with their abilities and
                  personality
                </li>
                <li className="mb-1">
                  A practical roadmap for developing the right skills and
                  mindset
                </li>
              </ul>
              <p className="">
                It’s a scientifically designed, deeply personal guide that helps
                families make decisions with confidence, from school to career
                and beyond.
              </p>

              <h3 className=" mt-3 mb-2">🌱 Our Impact</h3>
              <ul className=" ms-4 mb-3">
                <li className="mb-1">
                  10,000+ families guided toward clarity and alignment
                </li>
                <li className="mb-1">
                  92% parents reported improved focus and motivation in their
                  children
                </li>
                <li className="mb-1">
                  Built on principles of neuroscience, cognitive psychology and
                  Dr. Bruce Lipton’s <em>Biology of Belief</em>
                </li>
              </ul>
              <p className="">
                We’re proud to play a role in transformations that go beyond
                marks, nurturing direction, confidence, and inner strength.
              </p>
            </div>
          </div>

          
        </div>
      </section>
    </>
  );
};

export default AboutDEMSection;
