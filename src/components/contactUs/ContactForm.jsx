import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ContactImg from "../../assets/images/contact.svg";
import { eecSubmitContactForm } from "../../apis/api";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [showPopup, setShowPopup] = useState(false);

  // Auto‑close popup after a few seconds
  useEffect(() => {
    if (status.message) {
      setShowPopup(true);
      const timer = setTimeout(() => setShowPopup(false), 9000);
      return () => clearTimeout(timer); // cleanup on unmount or next message
    }
  }, [status]);

  const handleManualClose = () => setShowPopup(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    try {
      const res = await eecSubmitContactForm(
        formData.name,
        formData.email,
        formData.message
      );
      setStatus({ type: "success", message: res.message });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      const errMsg =
        error.response?.data?.message || "Failed to submit message.";
      setStatus({ type: "error", message: errMsg });
    }
  };
  return (
    <section>
      <div className="container">
        <div className="row g-4 g-lg-0 align-items-center">
          <div className="col-md-6 align-items-center text-center">
            {/* Image */}
            <img src={ContactImg} className="h-400px" alt="contact" />

            {/* Social media button */}
            <div className="d-sm-flex align-items-center justify-content-center mt-2 mt-sm-4">
              <h5 className="mb-0">Follow us on:</h5>
              <ul className="list-inline mb-0 ms-sm-2">
                <li className="list-inline-item">
                  <Link
                    to={
                      "https://www.facebook.com"
                    }
                    target="_blank"
                    className="fs-5 me-1 text-facebook"
                  >
                    <i className="fab fa-fw fa-facebook-square"></i>
                  </Link>
                </li>
                <li className="list-inline-item">
                  <Link
                    to={"https://www.instagram.com"}
                    target="_blank"
                    className="fs-5 me-1 text-instagram"
                  >
                    <i className="fab fa-fw fa-instagram"></i>
                  </Link>
                </li>
                <li className="list-inline-item">
                  <Link
                    to={"https://www.linkedin.com"}
                    className="fs-5 me-1 text-linkedin"
                    target="_blank"
                  >
                    <i className="fab fa-fw fa-linkedin-in"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact form START */}
          <div className="col-md-6">
            {/* Title */}
            <h2 className="mt-4 mt-md-0">Let's talk</h2>
            <p>
              To request a quote or want to meet up for coffee, contact us
              directly or fill out the form and we will get back to you promptly
            </p>
            <form>
              {/* Name */}
              <div className="mb-4 bg-light-input">
                <label htmlFor="name" className="form-label">
                  Your name *
                </label>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              {/* Email */}
              <div className="mb-4 bg-light-input">
                <label htmlFor="email" className="form-label">
                  Email address *
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              {/* Message */}
              <div className="mb-4 bg-light-input">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              {/* Button */}
              <div className="d-grid">
                <button
                  onClick={handleSubmit}
                  className="btn btn-lg btn-primary mb-0"
                  type="button"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
          {showPopup && (
            <div
              className={`alert alert-dismissible position-fixed top-0 end-0 m-3 shadow ${
                status.type === "success" ? "alert-success" : "alert-danger"
              }`}
              style={{ zIndex: 1055, minWidth: "280px" }}
              role="alert"
            >
              <strong>
                {status.type === "success" ? "✅ Success!" : "⚠️ Oops!"}
              </strong>{" "}
              {status.message}
              <button
                type="button"
                className="btn-close ms-2"
                aria-label="Close"
                onClick={handleManualClose}
              ></button>
            </div>
          )}
          {/* Contact form END */}
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
