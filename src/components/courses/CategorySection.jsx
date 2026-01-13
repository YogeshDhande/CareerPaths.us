import React from 'react'

const CategorySection = () => {
    return (
        <section>
            <div className="container">
                <div className="row g-4">

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-purple bg-opacity-10 rounded-circle text-purple"><i className="fas fa-tools"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Math &amp; Logic</a></h5>
                                    <span>89 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-danger bg-opacity-10 rounded-circle text-danger"><i className="fas fa-heartbeat"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Health &amp; Fitness</a></h5>
                                    <span>95 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-blue bg-opacity-10 rounded-circle text-blue"><i className="fas fa-photo-video"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Photography</a></h5>
                                    <span>38 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-success bg-opacity-10 rounded-circle text-success"><i className="fas fa-laptop-code"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Development</a></h5>
                                    <span>105 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-orange bg-opacity-10 rounded-circle text-orange"><i className="fas fa-crop-alt"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Design</a></h5>
                                    <span>72 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-primary bg-opacity-10 rounded-circle text-primary"><i className="fas fa-business-time"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Business</a></h5>
                                    <span>68 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-info bg-opacity-10 rounded-circle text-info"><i className="fas fa-music"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Music</a></h5>
                                    <span>51 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Category item */}
                    <div className="col-sm-6 col-lg-4 col-xl-3">
                        <div className="card card-body shadow rounded-3">
                            <div className="d-flex align-items-center">
                                {/* Icon */}
                                <div className="icon-lg bg-warning bg-opacity-15 rounded-circle text-warning"><i className="fas fa-palette"></i></div>
                                <div className="ms-3">
                                    <h5 className="mb-0"><a href="#" className="stretched-link">Painting</a></h5>
                                    <span>69 Courses</span>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CategorySection