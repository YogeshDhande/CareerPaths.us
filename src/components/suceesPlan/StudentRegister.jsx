import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { eecRegisterUser } from "../../apis/api";
import MainLoader from "../loaderAndSkeletons/MainLoader";
import SectionHeading from "../utils/SectionHeading";
import OtpSection from "../utils/OTPSection";

const StudentRegister = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loginId, setLoginId] = useState("");
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [error, setError] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const { state } = useLocation();
  const selectedPlan = state?.selectedPlan || null;
  const role = state?.role || "student";

  const handleStudentRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !phone || !firstName || !lastName) {
      console.log("Email or password cannot be empty!!!");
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
        "student"
      );
      setLoading(false);
      setShowOtpSection(true);
       setLoginId(data.loginId)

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
        <SectionHeading HeadingName={"Get Started With Registration"} />

        <div className="container">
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
                    <label className="form-label">Candidate's First Name *</label>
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
                    <label className="form-label"> Candidate's Last Name *</label>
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
                      onClick={handleStudentRegister}
                    >
                      Submit form
                    </button>
                  </div>
                </div>
                {/* Form END */}
              </div>
            </div>
            {/* Left Content END */}
          </div>
        </div>
      </section>
      { !loading && showOtpSection && (
        <OtpSection
          email={email}
          phone={phone}
          role={"student"}
          firstName={firstName}
          lastName={lastName}
          selectedPlan={selectedPlan}
          loginId={loginId}
        />
      )}
      {loading && <MainLoader/>}
    </>
  );
};

export default StudentRegister;
