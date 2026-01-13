import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { selectUserPlan, OtpValidation, resendOtp } from "../../apis/api";
import { handleKeyDown } from "../../common/utils";

const OtpSection = ({
  email,
  phone,
  role,
  firstName,
  lastName,
  loginId,
  selectedPlan,
}) => {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [showEECPlans, setEECPlans] = useState(false);
  const [resendTimer, setResendTimer] = useState(60); // 60s timer cooldown
  const [isResending, setIsResending] = useState(false);
  const navigate = useNavigate();
    const lastFour = phone ? phone.slice(-4) : "****";
  useEffect(() => {
    // Disable scroll when component mounts
    document.body.style.overflow = "hidden";

    // Re-enable scroll when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    // 🟢 Countdown for resend button
    let timer;
    if (resendTimer > 0) {
      timer = setInterval(() => setResendTimer((t) => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [resendTimer]);

  // After OTP verified: decide next route
  useEffect(() => {
    if (showEECPlans) {
      // plan‑first flow: selectedPlan available
      if (selectedPlan) {
        (async () => {
          try {
            // store the selected plan on backend
            await selectUserPlan(loginId, selectedPlan.plan);
            // jump straight to checkout
            navigate("/checkout", {
              state: {
                email,
                phone,
                firstName,
                lastName,
                role,
                loginId,
                planName: selectedPlan.name,
                planKey: selectedPlan.plan,
                amount: selectedPlan.price,
              },
            });
          } catch (error) {
            console.error("Plan auto‑apply failed:", error.message);
            navigate("/student-plans-list", {
              state: { email, phone, firstName, lastName, role,loginId },
            });
          }
        })();
        return;
      }

      // normal flow: go to plans list as before
      const destination =
        role === "student" ? "/student-plans-list" : "/dec-plans-list";

      navigate(destination, {
        state: { email, phone, firstName, lastName, role,loginId },
      });
    }
  }, [
    showEECPlans,
    selectedPlan,
    role,
    email,
    phone,
    loginId,
    firstName,
    lastName,
    navigate,
  ]);

  const handleChange = (element, index) => {
    if (/^[0-9]$/.test(element.value) || element.value === "") {
      const newOtp = [...otp];
      newOtp[index] = element.value;
      setOtp(newOtp);

      // auto-focus next input if digit is entered
      if (element.value && element.nextSibling) {
        element.nextSibling.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const otpValue = otp.join("");
      console.log("otpValueeeeee", otpValue);
      const data = await OtpValidation(loginId, phone, otpValue);
      setEECPlans(true);
      console.log("OTP verified:", data.message);
    } catch (err) {
      console.log(err.data?.message || "OTP verification failed.");
      toast.error(err.data?.message)
    }
  };

  // new resend handler
  const handleResend = async () => {
    if (resendTimer > 0) return; // Prevent spamming
    setIsResending(true);
    try {
      const data = await resendOtp(email, phone, role, firstName, lastName,loginId);
      console.log("Resend success:", data.message);
    toast.success("A new OTP has been sent!");
      setResendTimer(60); // restart cooldown
    } catch (err) {
      console.error(err.data?.message || "Failed to resend OTP");
      alert("Failed to resend OTP. Please try again later.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        style={{ zIndex: 98 }}
      ></div>

      {/* OTP Modal */}
      <div
        className="alert alert-light fade show position-fixed top-50 start-50 translate-middle shadow p-4 col-11 col-md-7 col-lg-5 col-xxl-4"
        role="alert"
        style={{ zIndex: 99 }}
      >
        <div>
          <h3 className="text-dark">Account Verification</h3>
          <p className="m-0 pe-3 mb-3">
           We have just sent the code to your phone number XXX-XXX-{lastFour}
          </p>
          <p className="m-0 pe-3">
            Please enter the 6-digit OTP below.
          </p>

          <div className="d-flex justify-content-center mt-3">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                className="form-control text-center mx-1"
                maxLength="1"
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index, otp, setOtp)}
                onFocus={(e) => e.target.select()}
                style={{ width: "50px" }}
              />
            ))}
          </div>
        </div>

        <div className="d-flex justify-content-center gap-4 mt-4">
          <button
            type="button"
            className="btn btn-success btn-sm mb-0"
            onClick={handleSubmit}
          >
            Submit OTP
          </button>
          {/*  Resend OTP button */}
          <button
            type="button"
            className="btn btn-outline-primary btn-sm mb-0"
            onClick={handleResend}
            disabled={resendTimer > 0 || isResending}
          >
            {isResending
              ? "Resending..."
              : resendTimer > 0
              ? `Resend in ${resendTimer}s`
              : "Resend OTP"}
          </button>
        </div>
      </div>
    </>
  );
};

export default OtpSection;