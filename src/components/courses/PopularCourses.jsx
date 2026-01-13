import React from 'react'

const PopularCourses = () => {
    return (
        <section>
            <div className="container">
                {/* Title */}
                <div className="row mb-4">
                    <div className="col-lg-8 mx-auto text-center">
                        <h2 className="fs-1">Most Popular Courses</h2>
                        <p className="mb-0">Choose from hundreds of courses from specialist organizations</p>
                    </div>
                </div>

                {/* Tabs START */}
                <ul className="nav nav-pills nav-pills-bg-soft justify-content-sm-center mb-4 px-3" id="course-pills-tab" role="tablist">
                    {/* Tab item */}
                    <li className="nav-item me-2 me-sm-5">
                        <button className="nav-link mb-2 mb-md-0 active" id="course-pills-tab-1" data-bs-toggle="pill" data-bs-target="#course-pills-tabs-1" type="button" role="tab" aria-controls="course-pills-tabs-1" aria-selected="false">Web Design</button>
                    </li>
                    {/* Tab item */}
                    <li className="nav-item me-2 me-sm-5">
                        <button className="nav-link mb-2 mb-md-0" id="course-pills-tab-2" data-bs-toggle="pill" data-bs-target="#course-pills-tabs-2" type="button" role="tab" aria-controls="course-pills-tabs-2" aria-selected="false">Development</button>
                    </li>
                    {/* Tab item */}
                    <li className="nav-item me-2 me-sm-5">
                        <button className="nav-link mb-2 mb-md-0" id="course-pills-tab-3" data-bs-toggle="pill" data-bs-target="#course-pills-tabs-3" type="button" role="tab" aria-controls="course-pills-tabs-3" aria-selected="false">Graphic Design</button>
                    </li>
                    {/* Tab item */}
                    <li className="nav-item me-2 me-sm-5">
                        <button className="nav-link mb-2 mb-md-0" id="course-pills-tab-4" data-bs-toggle="pill" data-bs-target="#course-pills-tabs-4" type="button" role="tab" aria-controls="course-pills-tabs-4" aria-selected="false">Marketing</button>
                    </li>
                    {/* Tab item */}
                    <li className="nav-item me-2 me-sm-5">
                        <button className="nav-link mb-2 mb-md-0" id="course-pills-tab-5" data-bs-toggle="pill" data-bs-target="#course-pills-tabs-5" type="button" role="tab" aria-controls="course-pills-tabs-5" aria-selected="false">Finance</button>
                    </li>
                </ul>
                {/* Tabs END */}

                {/* Tabs content START */}
                <div className="tab-content" id="course-pills-tabContent">

                    {/* Content START (Web Design Active) */}
                    <div className="tab-pane fade show active" id="course-pills-tabs-1" role="tabpanel" aria-labelledby="course-pills-tab-1">
                        <div className="row g-4">
                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/08.webp" className="card-img-top" alt="course image" />
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-purple bg-opacity-10 text-purple">All level</a>
                                            <a href="#" className="h6 mb-0"><i className="far fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Sketch from A to Z: for app designer</a></h5>
                                        <p className="mb-2 text-truncate-2">Proposal indulged no do sociable he throwing settling.</p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="far fa-star text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.0/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>12h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>15 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/02.webp" className="card-img-top" alt="course image" />
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-success bg-opacity-10 text-success">Beginner</a>
                                            <a href="#" className="text-danger"><i className="fas fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Graphic Design Masterclass</a></h5>
                                        <p className="mb-2 text-truncate-2">
                                            Rooms oh fully taken by worse do Points afraid but may end Rooms Points afraid but may end Rooms
                                        </p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star-half-alt text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.5/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between ">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>9h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>65 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/03.webp" className="card-img-top" alt="course image" />
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-success bg-opacity-10 text-success">Beginner</a>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Create a Design System in Figma</a></h5>
                                        <p className="mb-2 text-truncate-2">
                                            Rooms oh fully taken by worse do. Points afraid but may end afraid but may end.
                                        </p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star-half-alt text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.5/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>5h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>32 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}
                        </div> {/* Row END */}
                    </div>
                    {/* Content END */}

                    {/* Content START (Development) */}
                    <div className="tab-pane fade" id="course-pills-tabs-2" role="tabpanel" aria-labelledby="course-pills-tab-2">
                        <div className="row g-4">
                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/03.webp" className="card-img-top" alt="course image" />
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-success bg-opacity-10 text-success">Beginner</a>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Create a Design System in Figma</a></h5>
                                        <p className="mb-2 text-truncate-2">
                                            Rooms oh fully taken by worse do. Points afraid but may end afraid but may end.
                                        </p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star-half-alt text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.5/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>5h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>32 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}
                        </div>
                    </div>
                    {/* Content END */}

                    {/* Content START (Graphic Design) */}
                    <div className="tab-pane fade" id="course-pills-tabs-3" role="tabpanel" aria-labelledby="course-pills-tab-3">
                        <div className="row g-4">
                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/02.webp" className="card-img-top" alt="course image" />
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-success bg-opacity-10 text-success">Beginner</a>
                                            <a href="#" className="text-danger"><i className="fas fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Graphic Design Masterclass</a></h5>
                                        <p className="mb-2 text-truncate-2">
                                            Rooms oh fully taken by worse do Points afraid but may end Rooms Points afraid but may end Rooms
                                        </p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star-half-alt text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.5/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between ">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>9h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>65 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}
                        </div>
                    </div>
                    {/* Content END */}

                    {/* Content START (Marketing) */}
                    <div className="tab-pane fade" id="course-pills-tabs-4" role="tabpanel" aria-labelledby="course-pills-tab-4">
                        <div className="row g-4">
                            {/* Card item START */}
                            <div className="col-sm-6 col-lg-4 col-xl-3">
                                <div className="card shadow h-100">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/08.webp" className="card-img-top" alt="course image" />
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <a href="#" className="badge bg-purple bg-opacity-10 text-purple">All level</a>
                                            <a href="#" className="h6 mb-0"><i className="far fa-heart"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title fw-normal"><a href="#">Sketch from A to Z: for app designer</a></h5>
                                        <p className="mb-2 text-truncate-2">Proposal indulged no do sociable he throwing settling.</p>
                                        {/* Rating star */}
                                        <ul className="list-inline mb-0">
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="fas fa-star text-warning"></i></li>
                                            <li className="list-inline-item me-0 small"><i className="far fa-star text-warning"></i></li>
                                            <li className="list-inline-item ms-2 h6 fw-light mb-0">4.0/5.0</li>
                                        </ul>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 pb-3">
                                        <hr />
                                        <div className="d-flex justify-content-between">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>12h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>15 lectures</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}
                        </div>
                    </div>
                    {/* Content END */}

                    {/* Content START (Finance) */}
                    <div className="tab-pane fade" id="course-pills-tabs-5" role="tabpanel" aria-labelledby="course-pills-tab-5">
                        <div className="row g-4">
                            {/* Card items here with same modifications */}
                        </div>
                    </div>
                    {/* Content END */}

                </div>
                {/* Tabs content END */}
            </div>
        </section>
    )
}

export default PopularCourses