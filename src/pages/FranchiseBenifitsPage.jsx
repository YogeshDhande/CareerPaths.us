import React from "react";
import FranchiseHeroSection from "../components/franchiselanding/FranchiseHeroSection";
import { Helmet } from "react-helmet-async";
import FranchisePage from "./FranchisePage";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const FranchiseBenifitsPage = () => {
  return (
    <div className="mb-6">
      {/* ✅ SEO Metadata */}
      <Helmet>
        <title>Franchise - Partner with  {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Join the ${BRAND_NAME} Franchise Program and empower your community with top-notch education solutions. Low investment, high impact!`}
        />
        <meta
          name="keywords"
          content={`education franchise, ${BRAND_NAME}, start franchise, career counselling, edtech franchise, low investment business, education business opportunity`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/franchise`} 
        />

        {/* Open Graph Meta Tags (for sharing) */}
        <meta
          property="og:title"
          content={`Start Your Own Education Franchise with ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content="Shape the future of education. Join our franchise program to become a leader in career counselling and learning solutions."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/franchise`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/franchise-hero.webp`}
        />
      </Helmet>
      <FranchiseHeroSection />
      <FranchisePage />
    </div>
  );
};

export default FranchiseBenifitsPage;
