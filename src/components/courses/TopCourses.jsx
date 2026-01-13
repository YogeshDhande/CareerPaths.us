import React from 'react'
import { useEffect } from 'react';

const TopCourses = () => {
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
                    1200: { items: 4 },
                    992: { items: 3 },
                    768: { items: 2 },
                    0: { items: 1 },
                },
            });
        }
    }, []);
    return (
        <section className="pb-5 pt-0 pt-lg-5">
            <div className="container">
                {/* Title */}
                <div className="row mb-4">
                    <div className="col-lg-8 mx-auto text-center">
                        <h2 className="fs-1">Our Trending Courses</h2>
                        <p className="mb-0">Check out most 🔥 courses in the market</p>
                    </div>
                </div>
                <div className="row">
                    {/* Slider START */}
                    <div className="tiny-slider arrow-round arrow-blur arrow-hover">
                        <div className="tiny-slider-inner pb-1">

                            {/* Card item START */}
                            <div>
                                <div className="card action-trigger-hover border bg-transparent">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/14.webp" className="card-img-top" alt="course image" />
                                    {/* Ribbon */}
                                    <div className="ribbon mt-3"><span>Free</span></div>
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="hstack gap-2">
                                                <a href="#" className="badge bg-primary bg-opacity-10 text-primary">Design</a>
                                                <a href="#" className="badge text-bg-dark">Beginner</a>
                                            </span>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-bookmark"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title"><a href="#">The complete Digital Marketing Course - 8 Course in 1</a></h5>
                                        {/* Rating */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <div className="hstack gap-2">
                                                <p className="text-warning m-0">4.5<i className="fas fa-star text-warning ms-1"></i></p>
                                                <span className="small">(6500)</span>
                                            </div>
                                            <div className="hstack gap-2">
                                                <p className="h6 fw-light mb-0 m-0">6500</p>
                                                <span className="small">(Student)</span>
                                            </div>
                                        </div>
                                        {/* Time */}
                                        <div className="hstack gap-3">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>6h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>82 lectures</span>
                                        </div>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 bg-transparent">
                                        <hr />
                                        {/* Avatar and Price */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            {/* Avatar */}
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-sm">
                                                    <img className="avatar-img rounded-1" src="assets/images/avatar/10.webp" alt="avatar" />
                                                </div>
                                                <p className="mb-0 ms-2"><a href="#" className="h6 fw-light mb-0">Larry Lawson</a></p>
                                            </div>
                                            {/* Price */}
                                            <div>
                                                <h4 className="text-success mb-0 item-show">Free</h4>
                                                <a href="#" className="btn btn-sm btn-success-soft item-show-hover"><i className="fas fa-shopping-cart me-2"></i>Add to cart</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                            {/* Card item START */}
                            <div>
                                <div className="card action-trigger-hover border bg-transparent">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/15.webp" className="card-img-top" alt="course image" />
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="hstack gap-2">
                                                <a href="#" className="badge bg-primary bg-opacity-10 text-primary">Development</a>
                                                <a href="#" className="badge text-bg-dark">All level</a>
                                            </span>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-bookmark"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title"><a href="#">Angular – The Complete Guide (2021 Edition)</a></h5>
                                        {/* Rating */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <div className="hstack gap-2">
                                                <p className="text-warning m-0">4.0<i className="fas fa-star text-warning ms-1"></i></p>
                                                <span className="small">(3500)</span>
                                            </div>
                                            <div className="hstack gap-2">
                                                <p className="h6 fw-light mb-0 m-0">4500</p>
                                                <span className="small">(Student)</span>
                                            </div>
                                        </div>
                                        {/* Time */}
                                        <div className="hstack gap-3">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>12h 45m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>65 lectures</span>
                                        </div>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 bg-transparent">
                                        <hr />
                                        {/* Avatar and Price */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            {/* Avatar */}
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-sm">
                                                    <img className="avatar-img rounded-1" src="assets/images/avatar/04.webp" alt="avatar" />
                                                </div>
                                                <p className="mb-0 ms-2"><a href="#" className="h6 fw-light mb-0">Billy Vasquez</a></p>
                                            </div>
                                            {/* Price */}
                                            <div>
                                                <h4 className="text-success mb-0 item-show">$255</h4>
                                                <a href="#" className="btn btn-sm btn-success-soft item-show-hover"><i className="fas fa-shopping-cart me-2"></i>Add to cart</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                            {/* Card item START */}
                            <div>
                                <div className="card action-trigger-hover border bg-transparent">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/17.webp" className="card-img-top" alt="course image" />
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="hstack gap-2">
                                                <a href="#" className="badge bg-primary bg-opacity-10 text-primary">Design</a>
                                                <a href="#" className="badge text-bg-dark">Beginner</a>
                                            </span>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-bookmark"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title"><a href="#">Time Management Mastery: Do More, Stress Less</a></h5>
                                        {/* Rating */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <div className="hstack gap-2">
                                                <p className="text-warning m-0">4.5<i className="fas fa-star text-warning ms-1"></i></p>
                                                <span className="small">(2000)</span>
                                            </div>
                                            <div className="hstack gap-2">
                                                <p className="h6 fw-light mb-0 m-0">8000</p>
                                                <span className="small">(Student)</span>
                                            </div>
                                        </div>
                                        {/* Time */}
                                        <div className="hstack gap-3">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>24h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>55 lectures</span>
                                        </div>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 bg-transparent">
                                        <hr />
                                        {/* Avatar and Price */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            {/* Avatar */}
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-sm">
                                                    <img className="avatar-img rounded-1" src="assets/images/avatar/09.webp" alt="avatar" />
                                                </div>
                                                <p className="mb-0 ms-2"><a href="#" className="h6 fw-light mb-0">Lori Stevens</a></p>
                                            </div>
                                            {/* Price */}
                                            <div>
                                                <h4 className="text-success mb-0 item-show">$500</h4>
                                                <a href="#" className="btn btn-sm btn-success-soft item-show-hover"><i className="fas fa-shopping-cart me-2"></i>Add to cart</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                            {/* Card item START */}
                            <div>
                                <div className="card action-trigger-hover border bg-transparent">
                                    {/* Image */}
                                    <img src="assets/images/courses/4by3/16.webp" className="card-img-top" alt="course image" />
                                    {/* Card body */}
                                    <div className="card-body pb-0">
                                        {/* Badge and favorite */}
                                        <div className="d-flex justify-content-between mb-3">
                                            <span className="hstack gap-2">
                                                <a href="#" className="badge bg-primary bg-opacity-10 text-primary">Design</a>
                                                <a href="#" className="badge text-bg-dark">Beginner</a>
                                            </span>
                                            <a href="#" className="h6 fw-light mb-0"><i className="far fa-bookmark"></i></a>
                                        </div>
                                        {/* Title */}
                                        <h5 className="card-title"><a href="#">Time Management Mastery: Do More, Stress Less</a></h5>
                                        {/* Rating */}
                                        <div className="d-flex justify-content-between mb-2">
                                            <div className="hstack gap-2">
                                                <p className="text-warning m-0">4.0<i className="fas fa-star text-warning ms-1"></i></p>
                                                <span className="small">(2000)</span>
                                            </div>
                                            <div className="hstack gap-2">
                                                <p className="h6 fw-light mb-0 m-0">1200</p>
                                                <span className="small">(Student)</span>
                                            </div>
                                        </div>
                                        {/* Time */}
                                        <div className="hstack gap-3">
                                            <span className="h6 fw-light mb-0"><i className="far fa-clock text-danger me-2"></i>09h 56m</span>
                                            <span className="h6 fw-light mb-0"><i className="fas fa-table text-orange me-2"></i>21 lectures</span>
                                        </div>
                                    </div>
                                    {/* Card footer */}
                                    <div className="card-footer pt-0 bg-transparent">
                                        <hr />
                                        {/* Avatar and Price */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            {/* Avatar */}
                                            <div className="d-flex align-items-center">
                                                <div className="avatar avatar-sm">
                                                    <img className="avatar-img rounded-1" src="assets/images/avatar/01.webp" alt="avatar" />
                                                </div>
                                                <p className="mb-0 ms-2"><a href="#" className="h6 fw-light mb-0">Frances Guerrero</a></p>
                                            </div>
                                            {/* Price */}
                                            <div>
                                                <h4 className="text-success mb-0 item-show">$200</h4>
                                                <a href="#" className="btn btn-sm btn-success-soft item-show-hover"><i className="fas fa-shopping-cart me-2"></i>Add to cart</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Card item END */}

                        </div>
                    </div>
                    {/* Slider END */}
                </div>
            </div>
        </section>
    )
}

export default TopCourses