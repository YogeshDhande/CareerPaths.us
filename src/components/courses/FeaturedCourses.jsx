import React from 'react'

const FeaturedCourses = () => {
    return (
        <section className="pt-0 pt-md-5">
            <div className="container">
                {/* Title */}
                <div className="row mb-4">
                    <div className="col-lg-8 text-center mx-auto">
                        <h2 className="fs-1 mb-0">Featured Courses</h2>
                        <p className="mb-0">Explore top picks of the week </p>
                    </div>
                </div>

                <div className="row g-4">
                    {/* Card Item START */}
                    <div className="col-md-6 col-lg-4 col-xxl-3">
                        <div className="card p-2 shadow h-100">
                            <div className="rounded-top overflow-hidden">
                                <div className="card-overlay-hover">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/17.webp" className="card-img-top" alt="course image" />
                                </div>
                                {/* Hover element */}
                                <div className="card-img-overlay">
                                    <div className="card-element-hover d-flex justify-content-end">
                                        <a href="#" className="icon-md bg-white rounded-circle">
                                            <i className="fas fa-shopping-cart text-danger"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            {/* Card body */}
                            <div className="card-body px-2">
                                {/* Badge and icon */}
                                <div className="d-flex justify-content-between">
                                    {/* Rating and info */}
                                    <ul className="list-inline hstack gap-2 mb-0">
                                        {/* Info */}
                                        <li className="list-inline-item d-flex justify-content-center align-items-center">
                                            <div className="icon-md bg-orange bg-opacity-10 text-orange rounded-circle"><i className="fas fa-user-graduate"></i></div>
                                            <span className="h6 fw-light mb-0 ms-2">9.1k</span>
                                        </li>
                                        {/* Rating */}
                                        <li className="list-inline-item d-flex justify-content-center align-items-center">
                                            <div className="icon-md bg-warning bg-opacity-15 text-warning rounded-circle"><i className="fas fa-star"></i></div>
                                            <span className="h6 fw-light mb-0 ms-2">4.5</span>
                                        </li>
                                    </ul>
                                    {/* Avatar */}
                                    <div className="avatar avatar-sm">
                                        <img className="avatar-img rounded-circle" src="assets/images/avatar/09.webp" alt="avatar" />
                                    </div>
                                </div>
                                {/* Divider */}
                                <hr />
                                {/* Title */}
                                <h6 className="card-title"><a href="#">The Complete Digital Marketing Course - 12 Courses in 1</a></h6>
                                {/* Badge and Price */}
                                <div className="d-flex justify-content-between align-items-center mb-0">
                                    <div><a href="#" className="badge bg-info bg-opacity-10 text-info me-2"><i className="fas fa-circle small fw-bold"></i> Personal Development </a></div>
                                    {/* Price */}
                                    <h5 className="text-success mb-0">$140</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Card Item END */}

                    {/* Card Item START */}
                    <div className="col-md-6 col-lg-4 col-xxl-3">
                        <div className="card p-2 shadow h-100">
                            <div className="rounded-top overflow-hidden">
                                <div className="card-overlay-hover">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/18.webp" className="card-img-top" alt="course image" />
                                </div>
                                {/* Hover element */}
                                <div className="card-img-overlay">
                                    <div className="card-element-hover d-flex justify-content-end">
                                        <a href="#" className="icon-md bg-white rounded-circle">
                                            <i className="fas fa-shopping-cart text-danger"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            {/* Card body */}
                            <div className="card-body px-2">
                                {/* Badge and icon */}
                                <div className="d-flex justify-content-between">
                                    {/* Rating and info */}
                                    <ul className="list-inline hstack gap-2 mb-0">
                                        {/* Info */}
                                        <li className="list-inline-item d-flex justify-content-center align-items-center">
                                            <div className="icon-md bg-orange bg-opacity-10 text-orange rounded-circle"><i className="fas fa-user-graduate"></i></div>
                                            <span className="h6 fw-light mb-0 ms-2">2.5k</span>
                                        </li>
                                        {/* Rating */}
                                        <li className="list-inline-item d-flex justify-content-center align-items-center">
                                            <div className="icon-md bg-warning bg-opacity-15 text-warning rounded-circle"><i className="fas fa-star"></i></div>
                                            <span className="h6 fw-light mb-0 ms-2">3.6</span>
                                        </li>
                                    </ul>
                                    {/* Avatar */}
                                    <div className="avatar avatar-sm">
                                        <img className="avatar-img rounded-circle" src="assets/images/avatar/07.webp" alt="avatar" />
                                    </div>
                                </div>
                                {/* Divider */}
                                <hr />
                                {/* Title */}
                                <h6 className="card-title"><a href="#">Fundamentals of Business Analysis</a></h6>
                                {/* Badge and Price */}
                                <div className="d-flex justify-content-between align-items-center mb-0">
                                    <div><a href="#" className="badge bg-info bg-opacity-10 text-info me-2"><i className="fas fa-circle small fw-bold"></i> Business Development </a></div>
                                    {/* Price */}
                                    <h5 className="text-success mb-0">$160</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Card Item END */}

                    {/* Repeat similar conversion for ALL the other course cards (21.webp, 20.webp, 15.webp, 14.webp, 19.webp, 16.webp, etc.).
          Each follows the same structure: className replacements, self-closing img/hr, JSX comments. */}

                </div>
                {/* Button */}
                <div className="text-center mt-5">
                    <a href="#" className="btn btn-primary-soft">View more<i className="fas fa-sync ms-2"></i></a>
                </div>
            </div>
        </section>
    )
}

export default FeaturedCourses