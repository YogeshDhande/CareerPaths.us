import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";
import { BRAND_NAME, BRAND_NAME_LOWER } from "../components/utils/constants";

const ContactTopSection = lazy(() =>
  import("../components/contactUs/ContactTopSection")
);
const ContactForm = lazy(() => import("../components/contactUs/ContactForm"));

const ContactPage = () => {
  return (
    <div className="mb-6">
      <Helmet>
        <title>Contact Us | {BRAND_NAME}</title>
        <meta
          name="description"
          content={`Get in touch with ${BRAND_NAME}. Visit our office in Mumbai or contact us via phone or email for support and inquiries.`}
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="keywords"
          content={`Contact ${BRAND_NAME}, Edtech Mumbai, customer support, ${BRAND_NAME} contact info`}
        />
        <link rel="canonical" href={`https://www.${BRAND_NAME_LOWER}.in/contact`} />
      </Helmet>

      <Suspense fallback={<div className="text-center py-5">Loading...</div>}>
        <ContactTopSection />
        <ContactForm />
      </Suspense>

      <section className="pt-0">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <iframe
                className="w-100 h-400px grayscale rounded"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34088152.13170595!2d-150.6176682627112!3d36.74682065570781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2sin!4v1768210964587!5m2!1sen!2sin"
                style={{ border: 0 }}
                aria-hidden="false"
                tabIndex="0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
