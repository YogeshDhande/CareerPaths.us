import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SuccessBlueprintLogoHeader } from "../assets/assestExport";
import { BRAND_NAME, BRAND_NAME_LOWER } from "./utils/constants";

const Header = () => {
  const location = useLocation();

  // ✅ Close navbar on link click
  const handleLinkClick = () => {
    const navbar = document.getElementById("navbarCollapse");
    if (navbar && navbar.classList.contains("show")) {
      const bsCollapse = window.bootstrap.Collapse.getInstance(navbar);
      bsCollapse?.hide();
    }
  };

  // ✅ Function to check active route
  const isActive = (path) => location.pathname === path;
  useEffect(() => {
    let lastScrollTop = 0;
    const navbar = document.getElementById("mainNavbar");

    const onScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop) {
        // Scrolling down
        navbar.classList.remove("sticky-show");
        navbar.classList.add("sticky-hide");
      } else {
        // Scrolling up
        navbar.classList.remove("sticky-hide");
        navbar.classList.add("sticky-show");
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <header
      id="mainNavbar"
      className="navbar-light navbar-sticky header-static"
    >
      {/* Nav START */}
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid px-3 px-xl-5 py-2 d-flex justify-content-between">
          {/* Logo START */}
          <Link to={"/"} className="responsive-logo">
            <img
              className="light-mode-item navbar-brand-item h-100"
              src={SuccessBlueprintLogoHeader}
              alt={`${BRAND_NAME} Logo`}
              style={{ objectFit: "contain" }}
            />
          </Link>
          {/* Logo END */}

          {/* Responsive navbar toggler */}
          <button
            className="navbar-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
            aria-controls="navbarCollapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-animation">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Main navbar START */}
          <div className="navbar-collapse w-100 collapse" id="navbarCollapse">
            {/* Nav Main menu START */}
            <ul className="navbar-nav navbar-nav-scroll ms-auto">
              {/* Nav item 1 Home */}
              <li className="nav-item">
                <Link to={"/"} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/") ? "active text-primary fw-semibold" : ""}`} >
                  Home
                </Link>
              </li>
              {/* Nav item 2 About */}
              <li className="nav-item">
                <Link to={"/about"} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/about") ? "active text-primary fw-semibold" : ""}`}>
                  About
                </Link>
              </li>
              
              {/* Nav item 3 success */}
              <li className="nav-item">
                <Link to={"/your-careerpath"} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/your-careerpath") ? "active text-primary fw-semibold" : ""}`}>
                Your CareerPath
                </Link>
              {/* <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="pagesMenu"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Success Blueprint
                </a> */}
                {/* <ul className="dropdown-menu" aria-labelledby="pagesMenu">
                  <li className="dropdown-submenu dropend">
                    <div>
                      <Link to={"/success-blueprint"} className="dropdown-item">
                        About Success Blueprint
                      </Link>
                    </div>
                    <div>
                      <Link to={"/career-insight"} className="dropdown-item">
                        Career Insight
                      </Link>
                    </div>
                    <div>
                      <Link
                        to={"/student-testimonials"}
                        className="dropdown-item"
                      >
                        Student Testimonials
                      </Link>
                    </div>
                    <div>
                      <Link to={"/plans"} className="dropdown-item">
                        Plans
                      </Link>
                    </div>
                    <div>
                      <Link to={'/student-register'} className="dropdown-item">
                        Student Register
                      </Link>
                    </div>
                  </li>
                </ul> */}
              </li>

              {/* Nav item 2 counsellor */}
              {/* <li className="nav-item">
                <Link
                  to={"/dolphin_edtech_counsellor"}
                  onClick={handleLinkClick}
                  className={`nav-link ${
                    isActive("/dolphin_edtech_counsellor")
                      ? "active text-primary fw-semibold"
                      : ""
                  }`}
                >
                  Become Success Blueprint Counsellor
                </Link>
              </li> */}

              {/* Nav item 5 franchise */}
              <li className="nav-item ">
                 <Link to={"/franchise-benfits"} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/franchise-benfits") ? "active text-primary fw-semibold" : ""}`}>
                       Franchise
                      </Link>
                {/* <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="pagesMenu"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Franchise
                </a> */}
                {/* <ul className="dropdown-menu" aria-labelledby="pagesMenu">
                  <li className="dropdown-submenu dropend">
                    <div>
                      <Link to={"/franchise-benfits"} className="dropdown-item">
                        Franchise Module Benifits
                      </Link>
                    </div>
                  </li>
                </ul> */}
              </li>

              {/* Nav item 6 resource */}
              {/* <li className="nav-item">
                <Link to={'/resource-center'} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/") ? "active text-primary fw-semibold" : ""}`}>
                  Resource Center
                </Link>
              </li> */}
              {/* Nav item 7 contact */}
              <li className="nav-item">
                <Link to={"/contact"} onClick={handleLinkClick}
                  className={`nav-link ${isActive("/contact") ? "active text-primary fw-semibold" : ""}`}>
                  Contact
                </Link>
              </li>
            </ul>
            <Link
              to={`https://accounts.${BRAND_NAME_LOWER}.us`}
              target="_blank"
              className="p-2 rounded-2 buttonPrimary d-flex align-items-center justify-content-center"
            >
              Login
            </Link>

            {/* Nav Main menu END */}
          </div>
          {/* Main navbar END */}
        </div>
      </nav>
      {/* Nav END */}
    </header>
  );
};

export default Header;
