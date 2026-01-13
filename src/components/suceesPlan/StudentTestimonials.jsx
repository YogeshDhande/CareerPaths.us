import { useEffect } from 'react';
import { BRAND_NAME } from '../utils/constants';
import { StudFour, StudOne, StudThree, StudTwo } from '../../assets/assestExport';

const StudentTestimonials = () => {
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
                    '<i class="fas fa-arrow-left"></i>',
                    '<i class="fas fa-arrow-right"></i>'
                ],
                responsive: {
                    1200: { items: 3 },
                    992: { items: 3 },
                    768: { items: 2 },
                    0: { items: 1 },
                },
            });
        }
    }, []);
    return (
        <section className="bg-light position-relative">
            {/* SVG Image */}
            <figure className="position-absolute start-0 bottom-0 mb-0">
                <img src="assets/images/element/10.svg" className="h-200px" alt="" />
            </figure>

            <div className="container">
                {/* Title */}
                <div className="row mb-4">
                    <div className="col-lg-8 mx-auto text-center">
                        <h2>What Our Student Say's</h2>
                        <p className="mb-0">Perceived end knowledge certainly day sweetness why cordially</p>
                    </div>
                </div>

                {/* Feedback START */}
                <div className="row">
                    {/* Slider START */}
                    <div className="tiny-slider arrow-round arrow-creative arrow-dark arrow-hover">
                        <div
                            className="tiny-slider-inner"
                        >
                            {/* Feedback item */}
                            <div>
                                <div className="bg-body text-center p-4 rounded-3 border border-1 position-relative">
                                    {/* Avatar */}
                                    <div className="avatar avatar-xxl mb-3">
                                        <img className="avatar-img rounded-circle" src={StudOne} alt="avatar" />
                                    </div>
                                    {/* Title */}
                                    <h6 className="mb-2">Emily Carter</h6>
                                    {/* Content */}
                                    <blockquote className="mt-1">
                                        <p>
                                            <span className="me-1 small"><i className="fas fa-quote-left"></i></span>
                                            Senior year had me totally stressed out—I was completely lost on what to do next. {BRAND_NAME} was a total game-changer. They helped me zero in on my actual strengths and pointed me toward medicine. That confidence boost was everything, and now I’m actually living out my dream career.
                                            <span className="ms-1 small"><i className="fas fa-quote-right"></i></span>
                                        </p>
                                    </blockquote>
                                </div>
                            </div>

                            {/* Feedback item */}
                            <div>
                                <div className="bg-body text-center p-4 rounded-3 border border-1 position-relative">
                                    {/* Avatar */}
                                    <div className="avatar avatar-xxl mb-3">
                                        <img className="avatar-img rounded-circle" src={StudTwo} alt="avatar" />
                                    </div>
                                    {/* Title */}
                                     <h6 className="mb-2">Sarah Bennett</h6>
                                    {/* Content */}
                                    <blockquote className="mt-1">
                                        <p>
                                            <span className="me-1 small"><i className="fas fa-quote-left"></i></span>
                                            I was totally drowning in exam prep and constantly second-guessing myself. {BRAND_NAME} was a lifesaver—their assessment really pinpointed my strengths. It cleared up all the confusion, lowered my stress levels, and connected my passion to a real career path. Now, I'm moving forward with total confidence.
                                            <span className="ms-1 small"><i className="fas fa-quote-right"></i></span>
                                        </p>
                                    </blockquote>
                                </div>
                            </div>

                            {/* Feedback item */}
                            <div>
                                <div className="bg-body text-center p-4 rounded-3 border border-1 position-relative">
                                    {/* Avatar */}
                                    <div className="avatar avatar-xxl mb-3">
                                        <img className="avatar-img rounded-circle" src={StudThree} alt="avatar" />
                                    </div>
                                    {/* Title */}
                                    <h6 className="mb-2">Jason Miller</h6>
                                    {/* Content */}
                                    <blockquote className="mt-1">
                                        <p>
                                            <span className="me-1 small"><i className="fas fa-quote-left"></i></span>
                                            I was completely lost senior year and feeling the pressure big time. {BRAND_NAME} helped me discover talents I didn't even know I had and found the perfect career fit. It totally shifted my mindset, got me focused, and put me on the right path.
                                            <span className="ms-1 small"><i className="fas fa-quote-right"></i></span>
                                        </p>
                                    </blockquote>
                                </div>
                            </div>

                            {/* Feedback item */}
                            <div>
                                <div className="bg-body text-center p-4 rounded-3 border border-1 position-relative">
                                    {/* Avatar */}
                                    <div className="avatar avatar-xxl mb-3">
                                        <img className="avatar-img rounded-circle" src={StudFour} alt="avatar" />
                                    </div>
                                    {/* Title */}
                                   <h6 className="mb-2">Ryan Thompson</h6>
                                    {/* Content */}
                                    <blockquote className="mt-1">
                                        <p>
                                            <span className="me-1 small"><i className="fas fa-quote-left"></i></span>
                                            {BRAND_NAME} was a huge turning point for me in school. The program really helped me tap into my full potential and matched me with the right career path. It gave me a level of confidence I never had before—making my dream actually feel within reach.
                                            <span className="ms-1 small"><i className="fas fa-quote-right"></i></span>
                                        </p>
                                    </blockquote>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Slider END */}
                </div>
                {/* Feedback END */}
            </div>
        </section>
    )
}

export default StudentTestimonials