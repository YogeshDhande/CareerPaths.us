import { Helmet } from "react-helmet-async";
import EECHeroSection from "../components/counsellor/EECHeroSection";
import GuideSection from "../components/counsellor/GuideSection";
import CounsellorCourseSection from "../components/counsellor/CounsellorCourseSection";
import AboutEEC from "../components/counsellor/AboutEEC";
import CounsellorFAQ from "../components/counsellor/CounsellorFAQ";
import EECRegister from "../components/counsellor/EECRegister";
import { BRAND_NAME } from "../components/utils/constants";

const EECLandingPage = () => {
  return (
    <div className="mb-8">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>
          Become {BRAND_NAME} Counsellor | {BRAND_NAME}
        </title>
        <meta
          name="description"
          content={`${BRAND_NAME} DEC platform delivers advanced energy efficiency insights to help organizations improve sustainability and reduce costs.`}
        />
        <meta
          name="keywords"
          content={`energy efficiency, sustainability, smart energy, ${BRAND_NAME}, DEC platform, green technology`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/dolphin_edtech_counsellor`}
        />
        <meta
          property="og:title"
          content={`DEC Landing | Smart Energy & Efficiency Solutions by ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Explore ${BRAND_NAME}'s EEC platform — intelligent, data-driven tools promoting sustainability and energy performance.`}
        />
        <meta
          property="og:image"
          content={`https://${BRAND_NAME_LOWER}.in/images/eec-preview.webp`}
        />
        <meta property="og:site_name" content={`${BRAND_NAME}`} />
      </Helmet>

      <EECHeroSection />
      <GuideSection />
      <AboutEEC />
      <CounsellorCourseSection />
      <EECRegister />
      <CounsellorFAQ />
    </div>
  );
};

export default EECLandingPage;
