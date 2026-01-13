import { useEffect } from "react";
import PureCounter from "@srexi/purecounterjs";

const CounterSection = () => {
  useEffect(() => {
    // If global PureCounter is available from script tag
    // if (window.PureCounter) {
    //   new window.PureCounter();
    // Initialize PureCounter after render
    // }
    new PureCounter();
  }, []);
  return (
      <div className="container">
  <div className="row g-3">
    {/* Counter Item */}
    {[
      {
        color: "warning",
        icon: "fas fa-tv",
        end: "2000",
        suffix: "+",
        text: "Students Guided",
      },
      {
        color: "primary",
        icon: "fas fa-user-tie",
        end: "85",
        suffix: "%",
        text: "Improved Career Clarity",
      },
      {
        color: "purple",
        icon: "fas fa-user-graduate",
        end: "50",
        suffix: "+",
        text: "Schools Engaged",
      },
      {
        color: "info",
        icon: "fa-solid fa-circle-check",
        end: "10",
        suffix: "+",
        text: "Years of Expertise",
      },
    ].map((item, idx) => (
      <div key={idx} className="col-6 col-md-3">
        <div
          className={`d-flex align-items-center justify-content-start gap-3 p-3 rounded-3 bg-${item.color} bg-opacity-10 shadow-sm`}
          style={{
            minHeight: "90px",
          }}
        >
          <span className={`display-6 lh-1 text-${item.color}`}>
            <i className={item.icon}></i>
          </span>

          <div className="flex-grow-1">
            <div className="d-flex align-items-baseline flex-wrap">
              <h5
                className="purecounter mb-0 fw-bold"
                data-purecounter-start="0"
                data-purecounter-end={item.end}
                data-purecounter-delay="200"
              >
                0
              </h5>
              <span className="ms-1 fw-bold">{item.suffix}</span>
            </div>
            <p className="mb-0 small text-dark fw-semibold">{item.text}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
  );
};

export default CounterSection;
