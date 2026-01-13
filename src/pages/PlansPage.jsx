import StudentTestimonials from "../components/suceesPlan/StudentTestimonials";
import StudPricePlan from "../components/suceesPlan/StudPricePlan";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const PlansPage = () => {
  return (
    <div className="mb-6">
      <Helmet>
        <title>{BRAND_NAME}</title>
        <meta
          name="description"
          content={`Explore affordable pricing for ${BRAND_NAME}'s Beginner, Achiever, and Master student reports. Empower your child’s future with detailed ${BRAND_NAME} and personal growth tools.`}
        />
        <meta
          name="keywords"
          content={`student report pricing ${BRAND_NAME} pricing, beginner report, achiever report, master report, student career planning`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/student-pricing`}
        />

        {/* Open Graph for social sharing (excluding Twitter) */}
        <meta
          property="og:title"
          content={`Student Report Packages – ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Choose from Beginner, Achiever, or Master Reports – each designed to guide students through self-awareness, skill-building, and career readiness.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/student-pricing`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/pricing-banner.webp`}
        />
      </Helmet>
      <StudPricePlan />
      <StudentTestimonials />
    </div>
  );
};

export default PlansPage;
