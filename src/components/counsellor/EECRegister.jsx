import { useState } from "react";
import { Link } from "react-router-dom";
import { eecRegisterUser } from "../../apis/api";
import MainLoader from "../loaderAndSkeletons/MainLoader";
import OtpSection from "../utils/OTPSection";
import SectionHeading from "../utils/SectionHeading";
import { BRAND_NAME } from "../utils/constants";

const EECRegister = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loginId, setLoginId] = useState("");
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [error, setError] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEECRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !phone || !firstName || !lastName) {
      setError("All fields are required!");
      setLoading(false);
      return;
    }
    if (!agreeTerms) {
      setError("you must agree the terms and condition.");
      setLoading(false);
      return;
    }
    try {
      const data = await eecRegisterUser(
        firstName,
        lastName,
        phone,
        email,
        "dec"
      );
      setLoading(false);
      setShowOtpSection(true);
      setLoginId(data.loginId);
      console.log(data, "Data!@!@");
    } catch (error) {
      setError(
        error.message || "Registration failed. Please try again later..."
      );
      setLoading(false);
    }
  };
  return (
    <>
      <section id="targetSection">
        <SectionHeading
          HeadingName={`${BRAND_NAME} Counsellor Registration`}
        />
        <div className="container ">
          <div className="row justify-content-center">
            {/* Left Content START */}
            <div
              className="col-lg-5 position-relative mt-xl-0"
              id="fill-instructor-form"
            >
              <div className="card card-body shadow p-4">
                {/* Title */}
                {/* <h3>Please fill this form</h3> */}
                {error && (
                  <div className="alert alert-danger py-2" role="alert">
                    {error}
                  </div>
                )}
                {/* Form START */}
                <div className="row g-3 mt-2 position-relative z-index-9">
                  {/*First Name */}
                  <div className="col-lg-6">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="form-control"
                      aria-label="First name"
                    />
                  </div>
                  {/* Last Name */}
                  <div className="col-lg-6">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => SetLastName(e.target.value)}
                      className="form-control"
                      aria-label="First name"
                    />
                  </div>
                  {/* Email */}
                  <div className="col-lg-12">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  {/* Number */}
                  <div className="col-lg-12">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  {/* Agree Terms Condition  */}
                  <div className="mb-4">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="checkbox-1"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                      />
                      <label className="form-check-label" htmlFor="checkbox-1">
                        By signing up, you agree to the{" "}
                        <Link to={"/termsAndConditions"}>terms of service</Link>
                      </label>
                    </div>
                  </div>
                  {/* Button */}
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-primary mb-0"
                      onClick={handleEECRegister}
                    >
                      Submit form
                    </button>
                  </div>
                </div>
                {/* Form END */}
              </div>
            </div>
            {/* Left Content END */}

            {/* Tabs START */}
            {/* <div className="col-lg-7 z-index-9 mt-5 mt-xl-0">
              <h3>How to become an Counsellor?</h3>
              <ul
                className="nav nav-pills nav-pill-soft my-4"
                id="course-pills-tab"
                role="tablist"
              >
                <li className="nav-item me-2 me-lg-4" role="presentation">
                  <button
                    className="nav-link mb-2 mb-xl-0 active"
                    id="course-pills-tab-1"
                    data-bs-toggle="pill"
                    data-bs-target="#course-pills-1"
                    type="button"
                    role="tab"
                    aria-controls="course-pills-1"
                    aria-selected="true"
                  >
                    Become an Counsellor
                  </button>
                </li>
                <li className="nav-item me-2 me-lg-4" role="presentation">
                  <button
                    className="nav-link mb-2 mb-xl-0"
                    id="course-pills-tab-2"
                    data-bs-toggle="pill"
                    data-bs-target="#course-pills-2"
                    type="button"
                    role="tab"
                    aria-controls="course-pills-2"
                    aria-selected="false"
                  >
                    Counsellor Role
                  </button>
                </li>
                <li className="nav-item me-2 me-lg-4" role="presentation">
                  <button
                    className="nav-link mb-2 mb-xl-0"
                    id="course-pills-tab-3"
                    data-bs-toggle="pill"
                    data-bs-target="#course-pills-3"
                    type="button"
                    role="tab"
                    aria-controls="course-pills-3"
                    aria-selected="false"
                  >
                    Start with Course
                  </button>
                </li>
              </ul>
              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active"
                  id="course-pills-1"
                  role="tabpanel"
                  aria-labelledby="course-pills-tab-1"
                >
                  <h6>Become an Counsellor</h6>
                  <p>
                    As it so contrasted oh estimating instrument. Size like body
                    someone had...
                  </p>
                  <p>
                    Size like body someone had. Are conduct viewing boy minutes
                    warrant...
                  </p>
                  <p>
                    Are conduct viewing boy minutes warrant the expense?
                    Tolerably behavior...
                  </p>
                </div>
                <div
                  className="tab-pane fade"
                  id="course-pills-2"
                  role="tabpanel"
                  aria-labelledby="course-pills-tab-2"
                >
                  <h6>Role of Instructor</h6>
                  <p>
                    satisfied conveying a dependent contented he gentleman
                    agreeable do be...
                  </p>

                  <ul className="list-group list-group-borderless mb-3">
                    <li className="list-group-item">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      The copy warned the Little blind text
                    </li>
                    <li className="list-group-item d-flex">
                      <i className="fas fa-check-circle text-success me-2 mt-1"></i>
                      Thar where it came from it would have been rewritten a
                      thousand times...
                    </li>
                    <li className="list-group-item">
                      <i className="fas fa-check-circle text-success me-2"></i>
                      Return to it's own,safe country
                    </li>
                  </ul>
                </div>

                <div
                  className="tab-pane fade"
                  id="course-pills-3"
                  role="tabpanel"
                  aria-labelledby="course-pills-tab-3"
                >
                  <h6>Start with a Courses</h6>
                  <p>
                    Large above be to means. Dashwood does provide stronger is.
                    Warrant private blushes removed an in equally totally if.
                    Delivered dejection necessary objection do Mr prevailed. Mr
                    feeling does chiefly cordial in do.
                    <img
                      src="assets/images/element/instructor-course.svg"
                      className="rounded float-start me-3 h-200px my-3"
                      alt="..."
                    />
                    But discretion frequently sir she instruments unaffected
                    admiration everything...
                    <u>
                      But discretion frequently sir she instruments unaffected
                      admiration everything.
                    </u>{" "}
                    Meant balls it if up doubt small purse. Required his you put
                    the outlived answered position...
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
      {!loading && showOtpSection && (
        <OtpSection
          email={email}
          phone={phone}
          role={"dec"}
          firstName={firstName}
          lastName={lastName}
          loginId={loginId}
        />
      )}
      {loading && <MainLoader />}
    </>
  );
};

export default EECRegister;
