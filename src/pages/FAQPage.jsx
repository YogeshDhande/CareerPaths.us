import React from "react";
import CounsellorFAQ from "../components/counsellor/CounsellorFAQ";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const FAQPage = () => {
  return (
    <div className="mb-6">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>{BRAND_NAME} - Counsellor Program FAQ</title>
        <meta
          name="description"
          content={`Get answers to frequently asked questions about the ${BRAND_NAME} Certified Counsellor Program. Learn how to become a certified career counsellor, earn from home, and guide students successfully.`}
        />
        <meta
          name="keywords"
          content={`career counselling FAQ, ${BRAND_NAME} counsellor program, become a counsellor, educational counselling, teacher side income`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/counsellor-faq`}
        />

        {/* Open Graph Meta Tags for Social Sharing */}
        <meta
          property="og:title"
          content={`${BRAND_NAME} - Counsellor Program FAQ`}
        />
        <meta
          property="og:description"
          content={`Learn how ${BRAND_NAME} empowers educators to become certified counsellors and earn through student guidance.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/counsellor-faq`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/faq-og.webp`}
        />
      </Helmet>

      <CounsellorFAQ />
    </div>
  );
};

export default FAQPage;
