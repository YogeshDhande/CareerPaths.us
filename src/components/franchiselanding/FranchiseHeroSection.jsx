import FranchiseHero from "../../assets/images/franchise-hero.webp";
import { BRAND_NAME } from "../utils/constants";

const FranchiseHeroSection = () => {
  return (
    <section
      className="pt-0 position-relative overflow-hidden h-700px h-sm-600px h-lg-700px rounded-4 mx-2 mx-md-4"
      style={{
        backgroundImage: `url(${FranchiseHero})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className="bg-overlay bg-dark opacity-5"></div>



      <div className="container z-index-9 position-relative">
        {/* SVG decoration */}
        <figure className="position-absolute bottom-0 end-0 z-index-9 ms-5 mb-5">
          <svg width="23px" height="23px">
            <path
              className="fill-primary"
              d="M23.003,11.501 C23.003,17.854 17.853,23.003 11.501,23.003 C5.149,23.003 -0.001,17.854 -0.001,11.501 C-0.001,5.149 5.149,-0.000 11.501,-0.000 C17.853,-0.000 23.003,5.149 23.003,11.501 Z"
            ></path>
          </svg>
        </figure>

        <div className="row py-0 py-md-5 align-items-center text-center text-sm-start">
          <div className="col-sm-10 col-lg-8 col-xl-6 all-text-white my-5 mt-md-0">
            <div className="py-0 pt-md-5 mt-8">
              {/* Title */}
              <h1 className="text-white display-5" style={{fontSize: "60px"}}>
               Franchisee Model Summary
              </h1>
            </div>
            <div className="d-sm-flex align-items-center ">
            {/* Button */}
            <p className="text-white">The {BRAND_NAME} franchising model is built on three distinct levels of authority and investment...</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FranchiseHeroSection;
