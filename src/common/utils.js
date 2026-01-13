//  New handler to move backward on Backspace - OTP Section
export const handleKeyDown = (e, index, otp, setOtp) => {
  if (e.key === "Backspace") {
    if (otp[index]) {
      // current input has a value → clear it
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
    } else if (index > 0) {
      // current input empty → move back to previous input
      const prevInput = e.target.previousElementSibling;
      if (prevInput) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        prevInput.focus();
      }
    }

    e.preventDefault(); // stops flicker or double delete
  }
};