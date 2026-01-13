import { Link } from "react-router-dom";

const AssessmentSVG = () => (
  <svg width="86" height="86" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
    <circle cx="32" cy="32" r="31" fill="#ffffff" />
    <rect x="16" y="12" width="32" height="40" rx="3" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="24" y="8" width="16" height="6" rx="1.2" fill="currentColor" />
    <path d="M22 34l6 6 14-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const StrengthsSVG = () => (
  <svg width="86" height="86" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
    <circle cx="32" cy="32" r="31" fill="#ffffff" />
    <rect x="18" y="34" width="6" height="16" rx="1.2" fill="currentColor" />
    <rect x="28" y="28" width="6" height="22" rx="1.2" fill="currentColor" />
    <rect x="38" y="20" width="6" height="30" rx="1.2" fill="currentColor" />
  </svg>
);

const ExploreSVG = () => (
  <svg width="86" height="86" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
    <circle cx="32" cy="32" r="31" fill="#ffffff" />
    <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="3" />
    <polygon points="34,20 42,34 26,30" fill="currentColor" />
  </svg>
);

const PlanSVG = () => (
  <svg width="86" height="86" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img">
    <circle cx="32" cy="32" r="31" fill="#ffffff" />
    <path d="M14 20c8-6 18-6 26 0 8 6 10 18 6 26L34 44 20 48 14 20z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="36" cy="28" r="2.6" fill="currentColor" />
  </svg>
);

const steps = [
  {
    id: 1,
    title: "Take the Career Assessment",
    desc: "Complete a short assessment designed for students.",
    bgClass: "bg-danger bg-opacity-10 text-danger",
    Svg: AssessmentSVG,
  },
  {
    id: 2,
    title: "Discover Your Strengths",
    desc: "Receive insights into abilities, interests, and work preferences.",
    bgClass: "bg-primary bg-opacity-10 text-primary",
    Svg: StrengthsSVG,
  },
  {
    id: 3,
    title: "Explore Career Paths",
    desc: "View career options that match your profile and goals.",
    bgClass: "bg-success bg-opacity-10 text-success",
    Svg: ExploreSVG,
  },
  {
    id: 4,
    title: "Plan Your Next Steps",
    desc: "Get guidance on education, skills, and career planning.",
    bgClass: "bg-info bg-opacity-10 text-info",
    Svg: PlanSVG,
  },
];
const HowItWorksCP = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="bg-white rounded-3 p-5 position-relative mx-auto">
          <div className="text-center mb-4">
            <h2 className="fw-bold">How CareerPaths Works</h2>
          </div>

          {/* vertical timeline line visible on mobile only (Bootstrap classes only) */}
          <div className="d-md-none position-absolute top-0 bottom-0 start-0 ms-4 border-start border-2 border-secondary" aria-hidden="true" />

          <div className="row g-4 align-items-stretch">
            {steps.map((s, idx) => {
              const Svg = s.Svg;
              // for desktop: push even columns down to create an alternating up/down effect using Bootstrap spacing
              return (
                <div className={`col-12 col-md-3 d-flex`} key={s.id}>
                  {/* card uses only Bootstrap classes; layout flips between row (mobile) and column (md+) */}
                  <div className={`card flex-fill border-0 rounded-3 p-4 d-flex flex-row flex-md-column align-items-start align-items-md-center text-start text-md-center ${s.bgClass}`}>
                    {/* white circular background + SVG (SVG defines its own circle) */}
                    <div className="mb-0 me-3 mb-md-3 me-md-0">
                      <Svg />
                    </div>

                    <div className="card-body p-0 mt-0">
                      <h5 className="h6 fw-bold">{s.title}</h5>
                      <p className="text-black small mb-0">{s.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5">
            <Link to={'/your-careerpath'} className="btn buttonPrimary btn-lg px-5 py-2">
              Start Your Career Assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default HowItWorksCP;