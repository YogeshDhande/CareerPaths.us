import { Link } from "react-router-dom";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";
import { useEffect } from "react"; 
import bg28 from '../../assets/images/bg28.webp'
import { SFeedOne, SFeedTwo, StudOne, StudTwo } from "../../assets/assestExport";

const TopCounsellorCourse = () => {
  useEffect(() => {
    const lightbox = GLightbox({
      selector: ".glightbox",
      touchNavigation: true,
      loop: true,
      autoplayVideos: true,
    });

    return () => {
      lightbox.destroy();
    };
  }, []);

  return (
      <section className="py-5">
      <div className="container">
        <div className="row g-4 g-md-5 d-flex align-items-center">
          
          {/* Left side START */}
          <div className="col-lg-8">
            <h1 className='mb-3'>Ready to Write Your Success Story?</h1>
            <h5 className='mb-3'>Build a ₹21k–₹25k/month Passive Income Stream</h5> 
            <p className="mb-0">
              Launch your certified counseling practice instantly — we provide everything: certification, branding, 100 students, and all tools for just ₹7,000.
            </p>
          </div>
          {/* Left side END */}

          {/* Right side START */}
          <div className="col-lg-4">
            <div className="card card-body bg-light p-4 text-center shadow-sm border-0 rounded-4">
              <h5 className="fw-normal">One-Time Payment</h5>
              {/* Original price */}
              <p className="text-muted mb-1" style={{ textDecoration: 'line-through', fontSize: '1rem' }}>
                ₹ 10,000/-
              </p>

              {/* Discounted price */}
              <h2 className="text-dark fw-bold">
                ₹ 7,000/- <small className="text-success fs-5">(30% OFF)</small>
              </h2>

              <Link to={'/dec-register'} className="btn btn-blue mb-2">Enroll now</Link>

              {/* Avatar group */}
              <ul className="avatar-group mb-2 justify-content-center list-unstyled d-flex">
                <li className="avatar avatar-sm mx-1">
                  <img className="avatar-img rounded-circle" src={SFeedOne} alt="Student 1" width="45" height="45" />
                </li>
                <li className="avatar avatar-sm mx-1">
                  <img className="avatar-img rounded-circle" src={SFeedTwo} alt="Student 2" width="45" height="45" />
                </li>
                <li className="avatar avatar-sm mx-1">
                  <img className="avatar-img rounded-circle" src={StudOne} alt="Student 3" width="45" height="45" />
                </li>
                <li className="avatar avatar-sm mx-1">
                  <img className="avatar-img rounded-circle" src={StudTwo} alt="Student 4" width="45" height="45" />
                </li>
              </ul>

              <p className="mb-0 small">Join hundreds of students.</p>
            </div>
          </div>
          {/* Right side END */}

          {/* Video Section START */}
              {/* Video section START */}
        <div className="col-md-12 text-center mx-auto mt-5">
          <div
            className="card card-body shadow p-2 h-200px h-sm-400px position-relative overflow-hidden rounded-4"
            style={{
              backgroundImage: `url(${bg28})`, 
              backgroundPosition: "center left",
              backgroundSize: "cover",
            }}
          >
            <div className="bg-overlay bg-dark opacity-6"></div>
            <div className="card-img-overlay">
              <div className="position-absolute top-50 start-50 translate-middle">
                {/* <a
                  href=""
                  className="glightbox btn btn-lg text-danger btn-round btn-white-shadow mb-0"
                  data-type="video"
                  data-source="youtube"
                  data-autoplay="true"
                  data-gallery="video-tour"
                >
                  <i className="fas fa-play"></i>
                </a> */}
              </div>
            </div>
          </div>
        </div>
          {/* Video Section END */}
        </div>
      </div>
    </section>
  );
}

export default TopCounsellorCourse;
