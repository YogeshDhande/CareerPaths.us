import { Helmet } from "react-helmet-async";
import EECRegister from "../components/counsellor/EECRegister";
import { BRAND_NAME } from "../components/utils/constants";

const EECRegisterPage = () => {
  return (
    <div className="mb-5">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>
          DEC Registration | Become a Career Counsellor with {BRAND_NAME}
        </title>
        <meta
          name="description"
          content={`Register now to become a certified Educational Excellence Counsellor (EEC) with ${BRAND_NAME}. Start your flexible and rewarding counselling career today.`}
        />
        <meta
          name="keywords"
          content={`DEC registration, educational excellence counsellor, career counselling, ${BRAND_NAME}, become a counsellor, online registration`}
        />
        <meta name="author" content={`${BRAND_NAME}`} />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="canonical"
          href={`https://www.${BRAND_NAME_LOWER}.in/dec-register`}
        />
      </Helmet>
      <EECRegister />
    </div>
  );
};

export default EECRegisterPage;
