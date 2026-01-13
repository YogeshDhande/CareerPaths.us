import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const TopCounsellor = lazy(() => import("../components/counsellor/TopCounsellor"));
const TopCounsellorCourse = lazy(() => import("../components/counsellor/TopCounsellorCourse"));
const TopCounsellorPage = () => {
  return (
    <div>
      <Helmet>
        <title>Launch Your Counseling Practice | {BRAND_NAME}</title>
        <meta
          name="description"
          content="Start your certified counseling practice and build a ₹21k-₹25k/month passive income. Enroll now for a one-time payment of ₹7,000 and get certification, branding, and 100 students."
        />
        <meta
          name="keywords"
          content={`counseling certification, passive income, counseling practice, online course, ${BRAND_NAME}`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/top-counsellor-course`}
        />

        {/* Open Graph for Facebook/LinkedIn */}
        <meta
          property="og:title"
          content={`Launch Your Counseling Practice | ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content="Start your certified counseling practice and build a ₹21k-₹25k/month passive income. Enroll now for a one-time payment of ₹7,000."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/top-counsellor-course`}
        />
      </Helmet>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
      <TopCounsellorCourse />
      <TopCounsellor />
      </Suspense>
    </div>
  );
};

export default TopCounsellorPage;
