import Isotope from 'isotope-layout';
import { useEffect, useRef } from 'react';

const CareerInsightsCard = ({ title, image, items }) => {
    const isotopeContainer = useRef(null);

    useEffect(() => {
        // Initialize Isotope once component mounts
        new Isotope(isotopeContainer.current, {
            itemSelector: ".grid-item",
            layoutMode: "masonry",
        });
    }, []);
    return (
        <section>
            <div className="container">
                <div className="row g-4 align-items-center border border-2 rounded-5 p-3">
                    {/* Left side : Title + Image */}
                    <div className="col-lg-5">
                        <h2>{title}</h2>
                        <img src={image} className="rounded-2 img-fluid" alt={title} />
                    </div>

                    {/* Right side : Items */}
                    <div className="col-lg-7">
                        <div className="row g-4" ref={isotopeContainer}>
                            {items.map((item, idx) => (
                                <div key={idx} className="col-sm-6 grid-item">
                                    <div
                                        className={`icon-lg ${item.bgClass} ${item.textClass} rounded-2`}
                                    >
                                        <i className={item.iconClass}></i>
                                    </div>
                                    <h5 className="mt-2">{item.title}</h5>
                                    {/* Each description can be single string OR multiple bullet-style */}
                                    {Array.isArray(item.description) ? (
                                        item.description.map((line, i) => (
                                            <p key={i} className={i === 0 ? "mb-0" : ""}>
                                                {line}
                                            </p>
                                        ))
                                    ) : (
                                        <p className="mb-0">{item.description}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CareerInsightsCard