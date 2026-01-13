import CancellationAndRefundPolicy from "../components/policySection/CancellationAndRefundPolicy";

import { Helmet } from "react-helmet-async";
import { BRAND_NAME } from "../components/utils/constants";

const CancellationAndRefundPolicyPage = () => {
  return (
    <div className="mb-8">
      <Helmet>
        <title>Cancellation & Refund Policy | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Learn about the cancellation and refund policies for ${BRAND_NAME}. We are committed to providing a transparent and customer-friendly experience.`}
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>

      <CancellationAndRefundPolicy />
    </div>
  );
};

export default CancellationAndRefundPolicyPage;
