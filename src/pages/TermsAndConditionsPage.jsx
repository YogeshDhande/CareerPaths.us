import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const TermsAndConditions = lazy(() =>
  import("../components/policySection/TermsAndConditions")
);
const TermsAndConditionsPage = () => {
  return (
    <div className="mb-6">
      {/* SEO META TAGS */}
      <Helmet>
        <title>Terms & Conditions | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Read the Terms & Conditions for using ${BRAND_NAME} website and services. Understand your rights and responsibilities while engaging with us.`}
        />
        <meta
          name="keywords"
          content={`Terms and Conditions, ${BRAND_NAME}, website terms, user agreement, policy`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/terms-and-conditions`}
        />

        {/* Open Graph (Facebook/LinkedIn) */}
        <meta
          property="og:title"
          content={`Terms & Conditions | ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Read the Terms & Conditions for using ${BRAND_NAME} website and services. Understand your rights and responsibilities while engaging with us.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/terms-and-conditions`}
        />
      </Helmet>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <TermsAndConditions />
      </Suspense>
    </div>
  );
};

export default TermsAndConditionsPage;
