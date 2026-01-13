import { Helmet } from "react-helmet-async";
import { lazy, Suspense } from "react";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const ActionBarTestimonial = lazy(() => import("../components/suceesPlan/ActionBarTestimonial"));
const StudentTestimonials = lazy(() => import("../components/suceesPlan/StudentTestimonials"));

const StudentTestimonialsPage = () => {
  return (
    <div className="mb-6">
      {/* ✅ SEO META TAGS */}
      <Helmet>
        <title>Student Testimonials | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Hear real student success stories from ${BRAND_NAME}. Discover how our unique career guidance solutions helped students achieve clarity, confidence, and success.`}
        />
        <meta
          name="keywords"
          content={`Student testimonials, success stories, ${BRAND_NAME} reviews, education experience, career guidance, student feedback`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/student-testimonials`}
        />

        {/* Open Graph (For Facebook/LinkedIn/etc.) */}
        <meta
          property="og:title"
          content={`Student Testimonials | ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Discover real student experiences and success journeys with ${BRAND_NAME}'s career discovery programs.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/student-testimonials`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/assets/images/og-image-students.webp`}
        />
      </Helmet>

      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
      <StudentTestimonials />
      <ActionBarTestimonial />
      </Suspense>
    </div>
  );
};

export default StudentTestimonialsPage;
