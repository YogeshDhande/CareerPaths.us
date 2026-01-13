import React from 'react'
import { BRAND_NAME } from '../utils/constants'

const OurMethodology = () => {
    return (
        <section className="position-relative">

            {/* Svg image decoration */}
            <div className="position-absolute bottom-0 end-0">
                <img src="assets/images/element/30.svg" className="h-300px" alt="" />
            </div>

            <div className="container">
                <div className="row g-4">

                    {/* Title */}
                    <div className="col-sm-6 col-lg-4">
                        <h2>Our Methodology: A Blend of Ancient Wisdom and Modern Science</h2>
                        <p className="mb-0">
                        The {BRAND_NAME} utilizes a unique methodology that integrates:
                        </p>
                    </div>

                    {/* Feature item */}
                    <div className="col-sm-6 col-lg-4">
                        <div className="card card-body bg-light p-4 h-100">
                            {/* Svg image decoration */}
                            <i className="fa-solid fa-book fa-3x text-primary mb-3"></i>
                            <h5>Ancient Vedic Knowledge</h5>
                            <p className="mb-0">
                            Drawing upon timeless Indian scriptures to understand human potential and purpose.
                            </p>
                        </div>
                    </div>

                    {/* Feature item */}
                    <div className="col-sm-6 col-lg-4">
                        <div className="card card-body bg-light p-4 h-100">
                            {/* Svg icon */}
                            <i className="fa-solid fa-microscope fa-3x mb-3 text-info"></i>
                            <h5>Modern Scientific Approaches</h5>
                            <p className="mb-0">
                            Incorporating advancements in neuroscience, psychology, and educational research.
                            </p>
                        </div>
                    </div>

                    {/* Feature item */}
                    <div className="col-sm-6 col-lg-4">
                        <div className="card card-body bg-light p-4 h-100">
                            <i className="fa-solid fa-brain fa-3x text-success mb-3"></i>
                            <h5>AI-Driven Technology</h5>
                            <p className="mb-0">
                            Leveraging artificial intelligence to analyze data, identify patterns, and generate personalized insights.
                            </p>
                        </div>
                    </div>

                    {/* Feature item */}
                    <div className="col-sm-6 col-lg-4">
                        <div className="card card-body bg-light p-4 h-100">
                            <i className="fa-regular fa-file-lines fa-3x text-danger mb-3"></i>
                            <h5>Individualized Assessment</h5>
                            <p className="mb-0">Gathering comprehensive information about each student through a thoughtfully crafted questionnaire.</p>
                        </div>
                    </div>

                    {/* Feature item */}
                    <div className="col-sm-6 col-lg-4">
                        <div className="card card-body bg-light p-4 h-100">
                           <i className="fa-solid fa-landmark-dome fa-3x text-purple mb-3"></i>
                            <h5>231 Factors across 33 Domains</h5>
                            <p className="mb-0">Evaluating genealogical, physical, psychological, cognitive, and spiritual aspects of human personality.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default OurMethodology