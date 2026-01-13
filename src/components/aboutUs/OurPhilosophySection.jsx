import React from 'react'
import { BRAND_NAME } from '../utils/constants'

const OurPhilosophySection = () => {
    return (
        <section className="pt-0 pt-lg-5">
            <div className="container">
                <div className="row g-4">

                    {/* Left side START */}
                    <div className="col-lg-6">
                        {/* Title */}
                        <h2 className="h1 mb-4">Our Philosophy: Uncovering Innate Potential</h2>
                        <p className="mb-4">
                        At {BRAND_NAME}, we believe that true success arises when individual efforts align with natural talents. The {BRAND_NAME} aims to:
                        </p>
                    </div>
                    {/* Left side END */}

                    {/* Right side START */}
                    <div className="col-lg-6 position-relative">
                        {/* List */}
                        <ul className="list-inline vstack gap-4 flex-wrap mb-4">
                            {/* Item */}
                            <li className="list-inline-item d-sm-flex">
                                <div className="icon-md text-white bg-success rounded flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div className="ms-0 ms-sm-3 mt-2 mt-sm-0">
                                    <h5 className="mb-0">Identify Hidden Talents</h5>
                                    <p className="mb-0">Pinpoint natural strengths that might otherwise go unnoticed.</p>
                                </div>
                            </li>
                            {/* Item */}
                            <li className="list-inline-item d-sm-flex">
                                <div className="icon-md text-white bg-success rounded flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div className="ms-0 ms-sm-3 mt-2 mt-sm-0">
                                    <h5 className="mb-0">Guide Educational Choices</h5>
                                    <p className="mb-0">Recommend academic paths and learning methods best suited to your child's unique abilities.</p>
                                </div>
                            </li>
                            {/* Item */}
                            <li className="list-inline-item d-sm-flex">
                                <div className="icon-md text-white bg-success rounded flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div className="ms-0 ms-sm-3 mt-2 mt-sm-0">
                                    <h5 className="mb-0">Facilitate Career Exploration</h5>
                                    <p className="mb-0">Suggest potential career fields where your child is most likely to excel and find satisfaction.</p>
                                </div>
                            </li>
                            <li className="list-inline-item d-sm-flex">
                                <div className="icon-md text-white bg-success rounded flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div className="ms-0 ms-sm-3 mt-2 mt-sm-0">
                                    <h5 className="mb-0">Foster Holistic Development</h5>
                                    <p className="mb-0">Understand emotional, social, and spiritual predispositions to support balanced growth.</p>
                                </div>
                            </li>
                            <li className="list-inline-item d-sm-flex">
                                <div className="icon-md text-white bg-success rounded flex-shrink-0">
                                    <i className="fas fa-check"></i>
                                </div>
                                <div className="ms-0 ms-sm-3 mt-2 mt-sm-0">
                                    <h5 className="mb-0">Prepare for Life's Challenges</h5>
                                    <p className="mb-0">Equip students to face academic, competitive exam, and life challenges with enhanced memory, sharp focus, and a continuous goal-chasing attitude.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    {/* Right side END */}

                </div>
            </div>
        </section>
    )
}

export default OurPhilosophySection