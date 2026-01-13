import SectionHeading from "../utils/SectionHeading";

const CancellationAndRefundPolicy = () => {
  return (
    <div className="container">
      <SectionHeading HeadingName={"Cancellation & Refund Policy"} />
      <small className="d-block w-100 text-end mb-5">
        Last updated on Sep 23 2025
      </small>
      <div className="mb-6">

        <p>
          <strong>CareerPaths LLP</strong> we value our customers and strive to ensure a smooth and transparent experience.
           Our cancellation policy is designed to be fair and customer-friendly.
        </p>

        <ul className="ps-3">
          <li className="mb-2">
           Order Cancellations: Cancellation requests will be considered only if made within 
           the applicable time frame after placing the order. However, if the order has already been processed,
            activated, or communicated to our partners, cancellation may not be possible.
          </li>

          <li className="mb-2">
            Digital Products and Services: As our offerings include digital courses,
             subscriptions, and learning materials, cancellations or refunds are generally not permitted once access has been granted. Exceptions
            may apply in special cases, such as duplicate payments or technical issues, subject to review.
          </li>

          <li className="mb-2">
          Defective or Incomplete Access: If you face issues accessing the purchased content or receive an
           incomplete service, please contact our Customer Service team within the applicable time frame.
           Once verified, we will provide a suitable resolution—such as replacement access or refund.
          </li>

          <li className="mb-2">
          Product or Service Mismatch: If you believe that the service received is significantly 
          different from what was described on our website, 
          please notify our Customer Service team promptly. After reviewing your concern, we will
           take appropriate action.
          </li>

          <li className="mb-2">
           Refund Processing: Once a refund is approved by <strong>CareerPaths LLP</strong>,
            it will be processed within the applicable time frame and credited to your original payment method.
          </li>

          {/* <li>
            In case of any refunds approved by <strong>CareerPaths LLP</strong>, it will
            take <strong>Not Applicable</strong>
            for the refund to be processed to the end customer.
          </li> */}
        </ul>
      </div>
    </div>
  );
};

export default CancellationAndRefundPolicy;
