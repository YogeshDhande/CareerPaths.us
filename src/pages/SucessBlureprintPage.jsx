import { Helmet } from "react-helmet-async";
import { lazy, Suspense } from "react";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";
const OurPhilosophySection = lazy(() =>
  import("../components/aboutUs/OurPhilosophySection")
);
const ActionBarTestimonial = lazy(() =>
  import("../components/suceesPlan/ActionBarTestimonial")
);
const KeyzMethodologies = lazy(() =>
  import("../components/aboutUs/KeyzMethodologies")
);
const OurMethodology = lazy(() =>
  import("../components/aboutUs/OurMethodology")
);
const WhatScanReportProvide = lazy(() =>
  import("../components/aboutUs/WhatScanReportProvide")
);
const EECActionBox = lazy(() => import("../components/aboutUs/EECActionBox"));
const FAQSection = lazy(() => import("../components/suceesPlan/FAQSection"));
const AboutSuccesBlueAndHowitWorks = lazy(() =>
  import("../components/suceesPlan/AboutSuccesBlueAndHowitWorks")
);
const SuccessBluePrintHeroTwo = lazy(() =>
  import("../components/suceesPlan/SuccessBluePrintHeroTwo")
);
const PlansPage = lazy(() => import("./PlansPage"));

const SucessBlureprintPage = () => {
  return (
    <div className="mb-6">
      {/* SEO META TAGS */}
      <Helmet>
        <title>The {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Unlock your child's unique potential with ${BRAND_NAME}. Tailored reports designed to guide self-discovery and achievement.`}
        />
        <meta
          name="keywords"
          content={`${BRAND_NAME}, student success, career guidance, education, personalized learning`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/success-blueprint`}
        />

        {/* Open Graph for Facebook/LinkedIn */}
        <meta
          property="og:title"
          content={`${BRAND_NAME}: The ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Unlock your child's unique potential with ${BRAND_NAME}. Tailored reports designed to guide self-discovery and achievement.`}
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/success-blueprint`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/assets/images/about-four.webp`}
        />
      </Helmet>

      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <SuccessBluePrintHeroTwo />
      </Suspense>
      {/* <SuccessBlueprintHero/> */}
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <AboutSuccesBlueAndHowitWorks />
      </Suspense>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <OurPhilosophySection />
        <OurMethodology />
        <KeyzMethodologies />
      </Suspense>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <ActionBarTestimonial />
        <WhatScanReportProvide />
        <EECActionBox />
      </Suspense>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <PlansPage />
      </Suspense>
      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <FAQSection />
      </Suspense>
    </div>
  );
};

export default SucessBlureprintPage;
