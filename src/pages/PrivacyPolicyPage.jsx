import PrivacyPolicy from "../components/policySection/PrivacyPolicy";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const PrivacyPolicyPage = () => {
  return (
    <div className="mb-6">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Privacy Policy – {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Read ${BRAND_NAME}'s privacy policy to understand how we collect, use, and protect your data when you interact with our website or services.`}
        />
        <meta
          name="keywords"
          content={`${BRAND_NAME} privacy policy, data protection, personal information usage, cookies, student data policy, privacy practices`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/privacy-policy`}
        />

        {/* Open Graph Meta Tags (for social sharing, excluding Twitter) */}
        <meta
          property="og:title"
          content={`Privacy Policy – ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Your privacy is important to us. Learn how ${BRAND_NAME} collects, stores, and uses your personal information.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/privacy-policy`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/og-privacy.webp`}
        />
      </Helmet>

      <PrivacyPolicy />
    </div>
  );
};

export default PrivacyPolicyPage;
