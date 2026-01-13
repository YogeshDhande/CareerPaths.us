import { Link, useNavigate } from "react-router-dom";

const SuccessMessage = ({ setShowModal }) => {
    const navigate = useNavigate();
    const handleCloseModal = () => {
		setShowModal(false);
		navigate("/"); // redirect to homepage
	};
  return (
    <div
      className="modal fade show "
      style={{ display: "block", backgroundColor: "#fff", marginTop: 0,  }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-success shadow-lg">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">🎉 Registration Successful</h5>
          </div>
          <div className="modal-body text-center">
            <p>{"Your registration and payment were successful!"}</p>
            <p>Your login credentials have been sent to your registered email address.</p>
            <p className="text-success fw-semibold mb-0">Welcome aboard 🚀</p>
          </div>
          <div className="modal-footer justify-content-center gap-3">
            <button className="btn  buttonSecondary" onClick={handleCloseModal}>
              Back to Home
            </button>
            <Link to={'https://accounts.successblueprint.in/'} target="_Blank" className="btn buttonPrimary">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessMessage;
