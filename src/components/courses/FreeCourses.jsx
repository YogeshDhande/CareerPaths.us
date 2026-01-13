import React from 'react'
import { useEffect } from 'react';

const FreeCourses = () => {
    useEffect(() => {
        // ensure tiny-slider is there
        if (window.tns) {
            window.tns({
                container: ".tiny-slider-inner",
                items: 4,
                gutter: 20,
                autoplay: true,
                autoplayButtonOutput: false,
                nav: false,
                controls: true,
                controlsText: [
                    '<i className="fas fa-arrow-left"></i>',
                    '<i className="fas fa-arrow-right"></i>'
                ],
                responsive: {
                    1200: { items: 2 },
                    992: { items: 2 },
                    768: { items: 2 },
                    0: { items: 1 },
                },
            });
        }
    }, []);
    return (
        <section className="bg-light position-relative">

            {/* SVG decoration */}
            <figure className="position-absolute top-50 start-0 translate-middle-y ms-5 d-none d-xxl-block">
                <svg width="29px" height="29px">
                    <path className="fill-orange" d="M29.004,14.502 C29.004,22.512 22.511,29.004 14.502,29.004 C6.492,29.004 -0.001,22.512 -0.001,14.502 C-0.001,6.492 6.492,-0.001 14.502,-0.001 C22.511,-0.001 29.004,6.492 29.004,14.502 Z"></path>
                </svg>
            </figure>

            {/* SVG decoration */}
            <figure className="position-absolute bottom-0 start-50 translate-middle-x">
                <svg width="23px" height="23px">
                    <path className="fill-primary" d="M23.003,11.501 C23.003,17.854 17.853,23.003 11.501,23.003 C5.149,23.003 -0.001,17.854 -0.001,11.501 C-0.001,5.149 5.149,-0.000 11.501,-0.000 C17.853,-0.000 23.003,5.149 23.003,11.501 Z"></path>
                </svg>
            </figure>

            {/* SVG decoration */}
            <figure className="position-absolute top-50 end-0 translate-middle-y ms-5">
                <svg width="22px" height="22px">
                    <path className="fill-warning" d="M22.003,11.001 C22.003,17.078 17.077,22.003 11.001,22.003 C4.925,22.003 -0.001,17.078 -0.001,11.001 C-0.001,4.925 4.925,-0.000 11.001,-0.000 C17.077,-0.000 22.003,4.925 22.003,11.001 Z"></path>
                </svg>
            </figure>

            <div className="container">
                {/* Live course START */}
                <div className="row g-4 align-items-center justify-content-between">
                    {/* Content */}
                    <div className="col-md-6 col-xl-4">
                        <h2 className="fs-1">Today's Top Free Live Courses</h2>
                        <p>How promotion excellent curiosity yet attempted happiness prosperous impression had conviction For every delay death ask to style Me mean able my by in they Extremity now strangers contained.</p>
                        <a href="#" className="btn btn-orange mb-0">Get premium courses</a>
                    </div>

                    {/* Course video START */}
                    <div className="col-md-6 col-xl-8">
                        <div className="row">
                            {/* Slider START */}
                            <div className="tiny-slider arrow-round arrow-blur">
                                <div className="tiny-slider-inner">

                                    {/* Card START */}
                                    <div>
                                        <div className="card p-2">
                                            <div className="position-relative">
                                                {/* Image */}
                                                <img src="assets/images/courses/4by3/18.webp" className="card-img rounded-2" alt="Card image" />
                                                <div className="card-img-overlay">
                                                    <div className="position-absolute top-50 start-50 translate-middle">
                                                        {/* Video link */}
                                                        <a href="https://www.youtube.com/embed/tXHviS-4ygo" className="btn btn-lg text-danger btn-round btn-white-shadow mb-0" data-glightbox="" data-gallery="video-tour">
                                                            <i className="fas fa-play"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Card body */}
                                            <div className="card-body">
                                                {/* Title */}
                                                <h5><a href="#">Learn the French Language: Complete Course</a></h5>
                                                {/* Avatar group and button */}
                                                <div className="d-sm-flex justify-content-sm-between align-items-center mt-3">
                                                    {/* Avatar Group */}
                                                    <div>
                                                        <h6 className="mb-1 fw-normal"><i className="fas fa-circle fw-bold text-success small me-2"></i>Live Students</h6>
                                                        <ul className="avatar-group mb-2 mb-sm-0">
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/01.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/02.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/03.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/06.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs">
                                                                <div className="avatar-img rounded-circle bg-primary">
                                                                    <span className="text-white position-absolute top-50 start-50 translate-middle small">1K+</span>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    {/* Button */}
                                                    <button className="btn btn-sm btn-success mb-0">Join now</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Card END */}

                                    {/* Card START */}
                                    <div>
                                        <div className="card p-2">
                                            <div className="position-relative">
                                                {/* Image */}
                                                <img src="assets/images/courses/4by3/22.webp" className="card-img rounded-2" alt="Card image" />
                                                <div className="card-img-overlay">
                                                    <div className="position-absolute top-50 start-50 translate-middle">
                                                        <a href="https://www.youtube.com/embed/tXHviS-4ygo" className="btn btn-lg text-danger btn-round btn-white-shadow mb-0" data-glightbox="" data-gallery="video-tour">
                                                            <i className="fas fa-play"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Card body */}
                                            <div className="card-body">
                                                <h5><a href="#">Time Management Mastery: Do More, Stress Less</a></h5>
                                                <div className="d-sm-flex justify-content-sm-between align-items-center mt-3">
                                                    <div>
                                                        <h6 className="mb-1 fw-normal"><i className="fas fa-circle fw-bold text-success small me-2"></i>Live Students</h6>
                                                        <ul className="avatar-group mb-2 mb-sm-0">
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/01.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/02.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/03.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/06.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs">
                                                                <div className="avatar-img rounded-circle bg-primary">
                                                                    <span className="text-white position-absolute top-50 start-50 translate-middle small">1K+</span>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <button className="btn btn-sm btn-success mb-0">Join now</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Card END */}

                                    {/* Card START */}
                                    <div>
                                        <div className="card p-2">
                                            <div className="position-relative">
                                                <img src="assets/images/courses/4by3/21.webp" className="card-img rounded-2" alt="Card image" />
                                                <div className="card-img-overlay">
                                                    <div className="position-absolute top-50 start-50 translate-middle">
                                                        <a href="https://www.youtube.com/embed/tXHviS-4ygo" className="btn btn-lg text-danger btn-round btn-white-shadow mb-0" data-glightbox="" data-gallery="video-tour">
                                                            <i className="fas fa-play"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="card-body">
                                                <h5><a href="#">English for Beginners: Intensive Spoken English Course</a></h5>
                                                <div className="d-sm-flex justify-content-sm-between align-items-center mt-3">
                                                    <div>
                                                        <h6 className="mb-1 fw-normal"><i className="fas fa-circle fw-bold text-success small me-2"></i>Live Students</h6>
                                                        <ul className="avatar-group mb-2 mb-sm-0">
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/01.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/02.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/03.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs"><img className="avatar-img rounded-circle" src="assets/images/avatar/06.webp" alt="avatar" /></li>
                                                            <li className="avatar avatar-xs">
                                                                <div className="avatar-img rounded-circle bg-primary">
                                                                    <span className="text-white position-absolute top-50 start-50 translate-middle small">1K+</span>
                                                                </div>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <button className="btn btn-sm btn-success mb-0">Join now</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Card END */}

                                </div>
                            </div>
                            {/* Slider END */}
                        </div>
                    </div>
                    {/* Course video END */}
                </div>
                {/* Live course END */}
            </div>
        </section>
    )
}

export default FreeCourses