import AboutTopSection from "../components/aboutUs/AboutTopSection";
import AboutDEMSection from "../components/aboutUs/AboutDEMSection";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const AboutPage = () => {
  return (
    <div className="mb-8">
      <Helmet>
        <title>About Us | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Learn about ${BRAND_NAME} — an innovative education technology company helping students unlock their true potential through modern assessment and guidance tools.`}
        />
        <meta
          name="keywords"
          content={`${BRAND_NAME}, student assessments, education technology, career guidance, ${BRAND_NAME}`}
        />
        <meta property="og:title" content={`About ${BRAND_NAME}`} />
        <meta
          property="og:description"
          content="Empowering students, schools, and parents through smart education technology and personalized learning insights."
        />

        <meta property="og:type" content={`https://${BRAND_NAME_LOWER}.in/`} />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/about`}
        />
      </Helmet>
      <AboutTopSection />
      <AboutDEMSection />
      {/* <FounderDetail /> */}
      {/* <AboutRoadmap/> */}
    </div>
  );
};

export default AboutPage;
