import ShippingDeliveryPolicy from "../components/policySection/ShippingDeliveryPolicy";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const ShippingDeliveryPolicyPage = () => {
  return (
    <div className="mb-8">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Shipping & Delivery Policy – {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Read our Shipping & Delivery Policy to understand delivery timelines, methods, and terms for both domestic and international orders at ${BRAND_NAME}.`}
        />
        <meta
          name="keywords"
          content={`Shipping policy, delivery policy, international shipping, domestic delivery, ${BRAND_NAME} shipping, courier timeline, speed post`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/shippingAndDeliveryPolicy`}
        />

        {/* Open Graph Meta Tags (Facebook, LinkedIn etc.) */}
        <meta
          property="og:title"
          content={`Shipping & Delivery Policy – ${BRAND_NAME}`}
        />
        <meta
          property="og:description"
          content={`Find detailed information on how ${BRAND_NAME} handles shipping and delivery for all orders, both domestic and international.`} 
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://www.${BRAND_NAME_LOWER}.in/shippingAndDeliveryPolicy`}
        />
        <meta
          property="og:image"
          content={`https://www.${BRAND_NAME_LOWER}.in/images/og-shipping-policy.webp`} // <-- Update if available
        />
      </Helmet>
      <ShippingDeliveryPolicy />
    </div>
  );
};

export default ShippingDeliveryPolicyPage;
