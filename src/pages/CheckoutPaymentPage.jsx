import { useLocation } from "react-router-dom";
import CheckoutHeading from "../components/checkoutpayment/CheckoutHeading";
import CheckoutPersonalDetails from "../components/checkoutpayment/CheckoutPersonalDetails";
import OrderSummary from "../components/checkoutpayment/OrderSummary";
import { useState } from "react";

const CheckoutPaymentPage = () => {
   const { state } = useLocation();
  const userData = {
    firstName: state?.firstName || "",
    lastName: state?.lastName || "",
    email: state?.email || "",
    phone: state?.phone || "",
    role: state?.role || "",
    loginId:state?.loginId || "",
    planName: state?.planName || "",
    amount: state?.amount || 0,
  }
  return (
    <div>
      <CheckoutHeading />
      <section className="pt-5">
        <div className="container">
          <div className="row g-4 g-sm-5">
            <div className="col-xl-8 mb-4 mb-sm-0">
              {/* <!-- Personal info START --> */}
              <CheckoutPersonalDetails userData={userData} />
              {/* <!-- Personal info END --> */}
            </div>
            {/* <!-- Right sidebar START --> */}
            <OrderSummary userData={userData} />
            {/* <!-- Right sidebar END --> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CheckoutPaymentPage;
