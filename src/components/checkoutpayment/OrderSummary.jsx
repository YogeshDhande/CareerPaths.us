import { useState } from "react";
import { toast } from "react-toastify";
import {
  applyPromoCode,
  createOrderId,
  paymentSuccess,
  sendInvoice,
  verifyPayment,
} from "../../apis/api";
import ChakraLoader from "../loaderAndSkeletons/ChakraLoader";
import SuccessMessage from "../utils/SuccessMessage";
import { BRAND_NAME } from "../utils/constants";

const OrderSummary = ({ userData }) => {
  const [showModal, setShowModal] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");
  const [finalAmount, setFinalAmount] = useState(userData.amount);
  const [loading, setLoading] = useState(false);
  const [processingInvoice, setProcessingInvoice] = useState(false);

  const handleApplyPromo = async () => {
    try {
      console.log("userData", userData);
      setPromoMessage(""); // reset any prior message

      const data = await applyPromoCode(
        userData.loginId,
        userData.amount,
        userData.planName,
        promoCode.trim()
      );
      console.log("Promo response:", data);

      if (data?.statusCode === 200) {
        if (data?.data?.discountApplied) {
          setFinalAmount(data?.data?.finalPrice);
          setDiscountAmount(data?.data?.discountAmount);
          setDiscountApplied(true);
          setPromoMessage("✅ Promo applied successfully!");
          if (data?.data?.promoCode == "FREEDEMO") {
            
            try {
              setProcessingInvoice(true);
              // Step 2: Mark payment success in DB
              try {
                await paymentSuccess(userData.loginId);
              } catch (err) {
                console.error("⚠️ Failed to mark payment success:", err);
                toast.error(
                  "Payment was verified, but marking success failed. Please contact support if needed."
                );
              }

              // Step 3: Send invoice
              try {
                await sendInvoice(
                  userData.firstName,
                  userData.lastName,
                  userData.phone,
                  userData.email,
                  userData.role,
                  userData.loginId
                );
              } catch (err) {
                console.error("⚠️ Invoice sending failed:", err);
                toast.error(
                  "Payment successful, but we couldn’t send your invoice right now. You’ll receive it by email soon."
                );
              }

              // Step 4: Show success modal regardless
              setShowModal(true);
              // toast.success("🎉 Payment successful!");
            } catch (err) {
              console.error("❌ Payment flow error:", err);
              toast.error("❌ Payment failed. Please try again or contact support.");
            } finally {
              setProcessingInvoice(false);
            }
          }
          // toast.success("Promo applied successfully!");
        } else {
          // Promo not applied even though API responded 200
          setPromoMessage(data?.message || "Promo code not valid");
          toast.error(data?.message || "Promo code not valid");
        }
      } else {
        // Non-200 status code → backend returned an error
        toast.error(
          data?.message || "Something went wrong while applying promo"
        );
      }
    } catch (err) {
      console.error("Promo apply failed:", err);
      // setPromoMessage(err.message || "Invalid promo code ❌");
      toast.error(err.message || "Network error — please try again later.");
    }
  };
  const handlePay = async () => {
    try {
      setLoading(true);
      const { orderId, amount, currency } = await createOrderId(
        userData.loginId,
        userData.planName,
        discountApplied,
        promoCode.trim()
        // userData.password
      );
      const options = {
        key: import.meta.env.VITE_RAZOR_KEY_ID, // Razorpay key
        amount,
        currency,
        name: `${BRAND_NAME}`,
        description: `${userData.planName} Plan Purchase`,
        order_id: orderId,
        prefill: {
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          contact: userData.phone,
        },
        handler: async function (response) {
          // try {
          //   setProcessingInvoice(true);
          //   await verifyPayment(
          //     response.razorpay_order_id,
          //     response.razorpay_payment_id,
          //     response.razorpay_signature,
          //     userData.email
          //   );
          //   await paymentSuccess(userData.email);
          //   await sendInvoice(invoiceId, userData.email);
          //   setShowModal(true);
          // } finally {
          //   setProcessingInvoice(false);
          //   setLoading(false);
          // }
          try {
            setProcessingInvoice(true);

            // Step 1: Verify payment
            const verifyRes = await verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature,
              userData.email
            );
            console.log("verify", verifyRes);

            // Step 2: Mark payment success in DB
            try {
              await paymentSuccess(userData.loginId);
            } catch (err) {
              console.error("⚠️ Failed to mark payment success:", err);
              toast.error(
                "Payment was verified, but marking success failed. Please contact support if needed."
              );
            }

            // Step 3: Send invoice
            try {
              await sendInvoice(
                userData.firstName,
                userData.lastName,
                userData.phone,
                userData.email,
                userData.role,
                userData.loginId
              );
            } catch (err) {
              console.error("⚠️ Invoice sending failed:", err);
              toast.error(
                "Payment successful, but we couldn’t send your invoice right now. You’ll receive it by email soon."
              );
            }

            // Step 4: Show success modal regardless
            setShowModal(true);
            toast.success("🎉 Payment successful!");
          } catch (err) {
            console.error("❌ Payment flow error:", err);
            toast.error("❌ Payment failed. Please try again or contact support.");
          } finally {
            setProcessingInvoice(false);
          }
        },
      };
      const rzp = new window.Razorpay(options);
      setLoading(false);
      rzp.on("payment.failed", (res) => alert(res.error.reason));
      rzp.open();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Failed to initiate payment.");
      setLoading(false);
    }
  };
  return (
    <div className="col-xl-4">
      <div className="row mb-0">
        <div className="col-md-6 col-xl-12">
          {/* Order summary START */}
          <div className="card card-body shadow p-4 mb-4">
            {/* Title */}
            <h4 className="mb-4">Order Summary</h4>

            {/* Coupon START */}

            <div className="mb-3">
              <div className="input-group mt-2">
                <input
                  className="form-control"
                  placeholder="COUPON CODE"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  disabled={discountApplied} // prevent editing once applied
                />

                {!discountApplied ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleApplyPromo}
                  >
                    Apply
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => {
                      setPromoCode("");
                      setDiscountApplied(false);
                      setDiscountAmount(0);
                      setFinalAmount(userData.amount);
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>

              {discountApplied && (
                <small className="text-success mt-2 d-block">
                  🎉 Coupon applied successfully! You’ve unlocked your discount.
                </small>
              )}
            </div>
            <hr />
            {/* Coupon END */}

            {/* Course item START */}
            <div className="row g-3">
              {/* Info */}
              <div className="col-sm-12 border border-1 p-3 rounded-3">
                <div className="">
                  <div className="badge text-bg-dark mb-0 rounded-pill mb-2">
                    Most popular
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <span>Plan Name</span>
                    <p className="mb-0 h6 fw-light text-success">
                      {userData.planName}
                    </p>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span>Orignal Price:</span>
                    <p className="mb-0 h6 fw-light">${userData.amount}</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Course item END */}
            <hr />

            {/* Price and detail */}
            <ul className="list-group list-group-borderless mb-2">
              <li className="list-group-item px-0 d-flex justify-content-between">
                <span className="h6 fw-light mb-0">Original Price</span>
                <span className="h6 fw-light mb-0 fw-bold">
                  ${userData.amount}
                </span>
              </li>
              <li className="list-group-item px-0 d-flex justify-content-between">
                <span className="h6 fw-light mb-0">Coupon Discount</span>
                <span className="text-danger">-${discountAmount}</span>
              </li>
              <li className="list-group-item px-0 d-flex justify-content-between">
                <span className="h5 mb-0">Total</span>
                <span className="h5 mb-0">${finalAmount}</span>
              </li>
            </ul>

            {/* Button */}
            <div className="d-grid">
              <button onClick={handlePay} className="btn btn-lg btn-success">
                Pay Now
              </button>
            </div>

            {/* Content */}
            <p className="small mb-0 mt-2 text-center">
              By completing your purchase, you agree to these{" "}
              <a href="#">
                <strong>Terms of Service</strong>
              </a>
            </p>
          </div>
          {/* Order summary END */}
        </div>
      </div>
      {showModal && <SuccessMessage setShowModal={setShowModal} />}
      {(loading || processingInvoice) && <ChakraLoader />}
    </div>
  );
};

export default OrderSummary;
