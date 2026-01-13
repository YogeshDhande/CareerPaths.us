import axiosInstance from "../config/axiosInstance.js";
// import { saveLeadSource, getLeadSource } from "../utils/leadSource.js";

export const eecRegisterUser = async (
  firstName,
  lastName,
  phone,
  email,
  role
) => {
  // // 1️⃣ Ensure any UTM params in URL are saved once
  // saveLeadSource();

  // // 2️⃣ Get saved source & campaign (or defaults)
  // const { source, campaign } = getLeadSource();

  // 3️⃣ Send them along with the registration request
  const { data } = await axiosInstance.post(
    `/api/onboarding/register-basic?role=${role}`,
    {
      firstName,
      lastName,
      phone,
      email,
      // source, // ← new
      // campaign, // ← new
    }
  );
return data;
};

export const OtpValidation = async (loginId, phone, otp) => {
  const { data } = await axiosInstance.post("/api/onboarding/validate-otp", {
    loginId,
    phone,
    otp,
  });
  return data;
};

export const createOrderId = async (
  loginId,
  plan,
  discountApplied,
  promoCode
) => {
  const { data } = await axiosInstance.post("/api/payment/create-order", {
    loginId,
    plan,
    discountApplied,
    promoCode,
  });
  return data;
};

export const verifyPayment = async (
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  email
) => {
  const { data } = await axiosInstance.post("/api/payment/verify", {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    email,
  });
  return data;
};

// export const acceptTerms = async (email) => {
//   const { data } = await axiosInstance.post("/api/onboarding/accept-terms", {
//     email,
//   });
//   return data;
// };

export const paymentSuccess = async (loginId) => {
  const { data } = await axiosInstance.post("/api/onboarding/payment/success", {
    loginId,
  });
  return data;
};

export const eecSubmitContactForm = async (name, email, message) => {
  const { data } = await axiosInstance.post("/api/contact", {
    name,
    email,
    message,
  });

  return data;
};

export const resendOtp = async (
  email,
  phone,
  role,
  firstName,
  lastName,
  loginId
) => {
  // // 1️⃣ Ensure any UTM params in URL are saved once
  // saveLeadSource();

  // // 2️⃣ Get saved source & campaign (or defaults).

  // const { source, campaign } = getLeadSource();

  // 3️⃣ Send them along with the Resend OTP request
  const { data } = await axiosInstance.post("/api/onboarding/resend-otp", {
    email,
    phone,
    role,
    firstName,
    lastName,
    loginId,
    // source, // ← new
    // campaign, // ← new
  });
  return data;
};

export const applyPromoCode = async (loginId, amount,planName, promoCode) => {
  const { data } = await axiosInstance.post("/api/promo/apply", {
    loginId,
    amount,
    planName,
    promoCode,
  });
  return data;
};
export const selectUserPlan = async (loginId, plan) => {
  const { data } = await axiosInstance.post("/api/onboarding/select-plan", {
    loginId,
    plan,
  });
  return data;
};

export const sendInvoice = async (
  firstName,
  lastName,
  phone,
  email,
  role,
  loginId
) => {
  const { data } = await axiosInstance.post("/api/invoice/send", {
    firstName,
    lastName,
    phone,
    email,
    role,
    loginId,
  });
  return data;
};
