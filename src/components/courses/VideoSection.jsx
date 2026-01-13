import React from 'react'

const VideoSection = () => {
    return (
        <section className="pb-0 py-sm-0 mt-n8">
            <div className="container">
                <div className="row">
                    <div className="col-md-8 text-center mx-auto">
                        <div className="card card-body shadow p-2">
                            <div className="position-relative">
                                {/* Image */}
                                <img src="assets/images/about/12.webp" className="card-img rounded-2" alt="..." />
                                <div className="card-img-overlay">
                                    {/* Video link */}
                                    <div className="position-absolute top-50 start-50 translate-middle">
                                        <a
                                            href="https://www.youtube.com/embed/tXHviS-4ygo"
                                            className="btn btn-lg text-danger btn-round btn-white-shadow mb-0"
                                            data-glightbox=""
                                            data-gallery="video-tour"
                                        >
                                            <i className="fas fa-play"></i>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default VideoSection