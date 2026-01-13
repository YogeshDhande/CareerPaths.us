import { useState } from "react";
import NilKesari from "../../assets/images/nil-kesari.webp";
import Founder2Img from "../../assets/images/nishit-bhadra.webp";
import Founder3Img from "../../assets/images/parag-sankhe.webp";
import SectionHeading from "../utils/SectionHeading";
import { BRAND_NAME } from "../utils/constants";

const FounderDetail = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const foundersData = [
    {
      name: "Mr. Nilkath Kesari",
      role: "Visionary Founder",
      image: NilKesari,
      description: (
        <>
          <p>
            The originator of the core idea and the driving force behind Suceess Blueprint's philosophy. Mr. Kesari defined the foundational why — the urgent need for genuine career direction that truly matches a child’s potential and passion.
          </p>

          {/* <h5 className="mt-4 mb-2">Professional Background</h5>
          <ul className="list-unstyled">
            <li>
              <i className="fas fa-graduation-cap text-primary me-2"></i>
              <strong>EdTech & Career Guidance Expert</strong> – 30+ years of
              innovation in combining education and technology.
            </li>
            <li>
              <i className="fas fa-rocket text-success me-2"></i>
              <strong>Entrepreneurial Leadership</strong> – Founded and scaled
              {BRAND_NAME} nationally.
            </li>
            <li>
              <i className="fas fa-users text-warning me-2"></i>
              <strong>Community Builder</strong> – Works closely with educators
              to help every learner find the right path.
            </li>
          </ul>

          <h5 className="mt-4 mb-2">Vision & Philosophy</h5>
          <p>
            He believes every student is unique and deserves personalized
            guidance. His philosophy is{" "}
            <strong>empowerment through education</strong>, where technology
            becomes a catalyst for <em>self‑discovery and growth</em>.
          </p> */}
        </>
      ),
    },
    {
      name: "Mr. Nishit Bhadra",
      role: "Strategy & Execution Lead",
      image: Founder2Img,
      description: (
        <p>
          A young leader who deeply understands the problem from the ground up. Mr. Bhadra translates Suceess Blueprint's vision into actionable strategies, ensuring every operational challenge is met with clarity and efficiency.
        </p>
      ),
    },
    {
      name: "Mr. Parag Sankhe",
      role: "Chief Technology Architect",
      image: Founder3Img,
      description: (
        <p>
         The technical backbone of {BRAND_NAME}. Mr. Sankhe leads the development and maintenance of the proprietary technology that powers the complex, personalized {BRAND_NAME} Report generation process.
        </p>
      ),
    },
  ];

  return (
    <section style={{ paddingTop: "0px", paddingBottom: "0px" }}>
      {/* Title */}
      <SectionHeading HeadingName={`💼 The Team Behind ${BRAND_NAME}`} />
      <p className="w-100 text-center mb-6">
        Together, they bring vision, strategy, and technology together building
        a platform that truly transforms how families make education and career
        decisions.
      </p>

      <div className="container-fluid px-3 px-md-5">
        {/* Founders Grid */}
        <div className="row justify-content-center text-center g-3 mb-5">
          {foundersData.map((founder, index) => (
            <div
              key={index}
              className={`col-12 col-sm-6 col-md-3 p-2 ${
                selectedIndex === index ? "border border-primary rounded-3" : ""
              }`}
              role="button"
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={founder.image}
                alt={founder.name}
                className="img-fluid rounded shadow-sm"
                style={{ height: "300px", width: "100%", objectFit: "cover" }}
              />
              <h4 className="mt-2 mb-0" style={{ color: "#2FBF71" }}>
                {founder.name}
              </h4>
              <h6 className="">{founder.role}</h6>
            </div>
          ))}
        </div>

        {/* Show details only after user clicks */}
        {selectedIndex !== null && (
          <div className="row align-items-start g-4">
            <div className="col-md-8 offset-md-2 text-center text-md-start">
              <h2>{foundersData[selectedIndex].name}</h2>
              <h6 className="text-primary mb-3">
                {foundersData[selectedIndex].role}
              </h6>
              {foundersData[selectedIndex].description}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default FounderDetail;
