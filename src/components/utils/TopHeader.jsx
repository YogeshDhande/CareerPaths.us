import React from "react";

const TopHeader = () => {
  return (
    <div className="navbar-top navbar-dark bg-light d-none d-xl-block py-2 mx-2 mx-md-4 rounded-bottom-4">
      <div className="container">
        <div className="d-lg-flex justify-content-lg-between align-items-center">
          {/* Navbar top Left */}
          {/* Top info */}
          <ul className="nav align-items-center justify-content-center">
            <li className="nav-item">
              <a className="nav-link" href="#">
                <i className="fas fa-headset me-2"></i>Call us now: +91 99 7796 7796
              </a>
            </li>
          </ul>

          {/* Navbar top Right */}
          <div className="nav d-flex align-items-center justify-content-center">

            {/* Top social */}
            <ul className="list-unstyled d-flex mb-0">
              <li>
                <a className="px-2 nav-link" href="#">
                  <i className="fab fa-facebook"></i>
                </a>
              </li>
              <li>
                <a className="px-2 nav-link" href="#">
                  <i className="fab fa-instagram"></i>
                </a>
              </li>
              <li>
                <a className="px-2 nav-link" href="#">
                  <i className="fa-brands fa-x-twitter"></i>
                </a>
              </li>
              <li>
                <a className="ps-2 nav-link" href="#">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopHeader;
