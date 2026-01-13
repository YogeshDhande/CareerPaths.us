import { Link } from "react-router-dom";
import { BRAND_NAME } from "../utils/constants";
import { CFeedOne, CFeedThree, CFeedTwo, SFeedOne, SFeedTwo } from "../../assets/assestExport";

const StudentFeedback = () => {
  return (
    <>
      <div className="container">
        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-xl-7 order-2 order-xl-1">
            <div className="row mt-0 mt-xl-5">
              {/* Review */}
              <div className="col-md-7 position-relative mb-0 mt-0 mt-md-5">
                {/* SVG */}
                <figure className="fill-danger opacity-2 position-absolute top-0 start-0 translate-middle mb-3">
                  <svg width="211px" height="211px">
                    <path d="M210.030,105.011 C210.030,163.014 163.010,210.029 105.012,210.029 C47.013,210.029 -0.005,163.014 -0.005,105.011 C-0.005,47.015 47.013,-0.004 105.012,-0.004 C163.010,-0.004 210.030,47.015 210.030,105.011 Z" />
                  </svg>
                </figure>

                <div className="bg-body shadow text-center p-4 rounded-3 position-relative mb-5 mb-md-0">
                  {/* Avatar */}
                  <div className="avatar avatar-xl mb-3">
                    <img
                      className="avatar-img rounded-circle"
                      src={SFeedOne}
                      alt="avatar"
                    />
                  </div>
                  {/* Content */}
                  <blockquote>
                    <p>
                      <span className="me-1 small">
                        <i className="fas fa-quote-left"></i>
                      </span>
                      Thanks to the clear study tips and deep analysis from {BRAND_NAME}, I uncovered new strengths. The process confirmed that software engineering is the ideal career path for my skills.
                      <span className="ms-1 small">
                        <i className="fas fa-quote-right"></i>
                      </span>
                    </p>
                  </blockquote>
                  {/* Rating */}
                  <ul className="list-inline mb-2">
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star-half-alt text-warning"></i>
                    </li>
                  </ul>
                  {/* Info */}
                  <h6 className="mb-0">Harper Collins</h6>
                </div>
              </div>

              {/* Mentor list */}
              <div className="col-md-5 mt-5 mt-md-0 d-none d-md-block">
                <div className="bg-body shadow p-4 rounded-3 d-inline-block position-relative">
                  {/* Icon */}
                  <div className="icon-lg bg-warning rounded-circle position-absolute top-0 start-100 translate-middle">
                    <i className="bi bi-shield-fill-check text-dark"></i>
                  </div>
                  {/* Title */}
                  <h6 className="mb-3">100+ Verified Counsellor</h6>

                  {/* Mentor Item */}
                  <div className="d-flex align-items-center mb-3">
                    <div className="avatar avatar-sm">
                      <img
                        className="avatar-img rounded-1"
                        src={CFeedThree}
                        alt="avatar"
                      />
                    </div>
                    <div className="ms-2">
                      <h6 className="mb-0">Olivia Parker</h6>
                      <p className="mb-0 small">Counsellor</p>
                    </div>
                  </div>

                  {/* Mentor Item */}
                  <div className="d-flex align-items-center mb-3">
                    <div className="avatar avatar-sm">
                      <img
                        className="avatar-img rounded-1"
                        src={CFeedTwo}
                        alt="avatar"
                      />
                    </div>
                    <div className="ms-2">
                      <h6 className="mb-0">William Turner</h6>
                      <p className="mb-0 small">Counsellor</p>
                    </div>
                  </div>

                  {/* Mentor Item */}
                  <div className="d-flex align-items-center">
                    <div className="avatar avatar-sm">
                      <img
                        className="avatar-img rounded-1"
                        src={CFeedOne}
                        alt="avatar"
                      />
                    </div>
                    <div className="ms-2">
                      <h6 className="mb-0">Jacob Foster</h6>
                      <p className="mb-0 small">Counsellor</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Row END */}

            <div className="row mt-5 mt-xl-0">
              {/* Rating */}
              <div className="col-7 mt-0 mt-xl-5 text-end position-relative z-index-1 d-none d-md-block">
                {/* SVG */}
                <figure className="fill-danger position-absolute top-0 start-50 mt-n7 ms-6 ps-3 pt-2 z-index-n1 d-none d-lg-block">
                  <svg enableBackground="new 0 0 160.7 159.8" height="180px">
                    <path d="m153.2 114.5c1.2 0 2.1 1 2.1 2.2s-1 2.2-2.1 2.2c-1.2 0-2.1-1-2.1-2.2-0.1-1.2 0.9-2.2 2.1-2.2z" />
                    <path d="m116.4 114.5c1.2 0 2.1 1 2.1 2.2s-1 2.2-2.1 2.2c-1.2 0-2.1-1-2.1-2.2s0.9-2.2 2.1-2.2z" />
                    <path d="m134.8 114.5c1.2 0 2.1 1 2.1 2.2s-1 2.2-2.1 2.2c-1.2 0-2.1-1-2.1-2.2s0.9-2.2 2.1-2.2z" />
                    <path d="m135.1 96.9c1.2 0 2.1 1 2.1 2.2s-1 2.2-2.1 2.2c-1.2 0-2.1-1-2.1-2.2s0.9-2.2 2.1-2.2z" />
                    {/* ... (all remaining <path> and <ellipse> lines from your code remain unchanged, self-closed) */}
                  </svg>
                </figure>

                <div
                  className="p-3 d-inline-block rounded-4 shadow-lg text-center"
                  style={{
                    background:
                      "url(assets/images/pattern/02.webp) no-repeat center center",
                    backgroundSize: "cover",
                    backgroundColor: "#0B5ED7",
                  }}
                >
                  {/* Info */}
                  <h5 className="text-white mb-0">4.5/5.0</h5>
                  {/* Rating */}
                  <ul className="list-inline mb-2">
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star-half-alt text-warning"></i>
                    </li>
                  </ul>
                  <p className="text-white mb-0">Based on 3265 ratings</p>
                </div>
              </div>

              {/* Review */}
              <div className="col-md-5 mt-n6 mb-0 mb-md-5">
                <div className="bg-body shadow text-center p-4 rounded-3">
                  {/* Avatar */}
                  <div className="avatar avatar-xl mb-3">
                    <img
                      className="avatar-img rounded-circle"
                      src={SFeedTwo}
                      alt="avatar"
                    />
                  </div>
                  {/* Content */}
                  <blockquote>
                    <p>
                      <span className="me-1 small">
                        <i className="fas fa-quote-left"></i>
                      </span>
                     Thanks to the insights in this report, I’ve discovered my aptitude for design and entrepreneurship. It gave me the clarity I needed to boost my drive and sharpen my focus.
                      <span className="ms-1 small">
                        <i className="fas fa-quote-right"></i>
                      </span>
                    </p>
                  </blockquote>
                  {/* Rating */}
                  <ul className="list-inline mb-2">
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star text-warning"></i>
                    </li>
                    <li className="list-inline-item me-0 small">
                      <i className="fas fa-star-half-alt text-warning"></i>
                    </li>
                  </ul>
                  {/* Info */}
                  <h6 className="mb-0">Mason Reynolds</h6>
                </div>
              </div>
            </div>
            {/* Row END */}
          </div>

          <div className="col-xl-5 order-1 text-center text-xl-start">
            {/* Title */}
            <h2 className="fs-1">Some valuable feedback from our students</h2>
            <p>
              Before the {BRAND_NAME}, I felt my career had plateaued. The
              program provided an incredibly clear roadmap and practical steps I
              could immediately implement. Within months, I secured a promotion
              I'd been aiming for, directly thanks to the strategies I learned.
              It truly gave me the edge I needed.
            </p>
            <Link
              to={"/student-testimonials"}
              className="btn mb-0"
              style={{ backgroundColor: "#0B5ED7", color: "#FFFFFF" }}
            >
              View Reviews
            </Link>
          </div>
        </div>
        {/* Row END */}
      </div>
    </>
  );
};

export default StudentFeedback;
