import { Helmet } from "react-helmet-async";
import StudentRegister from "../components/suceesPlan/StudentRegister";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const StudentRegisterPage = () => {
  return (
    <div className="mb-6">
      {/* SEO META TAGS */}
      <Helmet>
        <title>Student Registration | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Register as a student at ${BRAND_NAME} to begin your personalized learning journey. Join now and get access to exclusive courses and resources.`}
        />
        <meta
          name="keywords"
          content={`Student registration, ${BRAND_NAME}, online courses, student signup, education platform`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/student-register`}
        />

        {/* Open Graph Meta (for Facebook, LinkedIn, etc.) */}
        <meta
          property="og:title"
          content={`Student Registration | ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Join ${BRAND_NAME} as a student and access expert-led courses designed to boost your learning outcomes.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/student-register`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/student-register-og.webp`}
        />
      </Helmet>
      <StudentRegister />
    </div>
  );
};

export default StudentRegisterPage;
