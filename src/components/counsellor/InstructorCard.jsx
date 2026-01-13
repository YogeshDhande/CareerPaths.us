
const InstructorCard = ({ image, name, role, students, courses, rating, bgColor }) => {
  return (
    <div className="card bg-transparent">
      <div
        className="position-relative"
        style={{
          backgroundColor: `${bgColor}`,
          borderRadius: "0.5rem",
          overflow: "hidden",
        }}
      >
        {/* Image */}
        <img
          src={image}
          // className="card-img"
          alt={name}
          style={{
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "contain",
          }}
        />

        {/* Overlay */}
        <div className="card-img-overlay d-flex flex-column p-3">
          <div className="w-100 mt-auto text-end">
            <a href="#" className="badge text-bg-info rounded-1">
              <i className="fas fa-user-graduate me-2"></i>
              {students}
            </a>
            <a href="#" className="badge text-bg-orange rounded-1">
              <i className="fas fa-clipboard-list me-2"></i>
              {courses}
            </a>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="card-body text-center">
        <h5 className="card-title">
          <a href="#">{name}</a>
        </h5>
        <p className="mb-2">{role}</p>

        {/* Rating (hardcoded here, could also be dynamic) */}
        <ul className="list-inline hstack justify-content-center">
          <li className="list-inline-item ms-2 h6 fw-light mb-0">
            {rating}/5.0
          </li>
          <li className="list-inline-item me-0 small">
            <i className="fas fa-star text-warning"></i>
          </li>
          <li className="list-inline-item me-0 small">
            <i className="fas fa-star text-warning"></i>
          </li>
          <li className="list-inline-item me-0 small">
            <i className="fas fa-star text-warning"></i>
          </li>
          <li className="list-inline-item me-0 small">
            <i className="fas fa-star text-warning"></i>
          </li>
          <li className="list-inline-item me-0 small">
            <i className="fas fa-star-half-alt text-warning"></i>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default InstructorCard;
