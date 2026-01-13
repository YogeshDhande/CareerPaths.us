// AccordionItem.jsx
import React from "react";

function AccordionItem({ id, title, children, parentId }) {
  const headingId = `heading-${id}`;
  const collapseId = `collapse-${id}`;

  return (
    <div className="accordion-item mb-3">
      <h6 className="accordion-header" id={headingId}>
        <button
          className="accordion-button fw-bold collapsed rounded d-flex"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#${collapseId}`}
          aria-expanded="false"
          aria-controls={collapseId}
        >
          {title}
        </button>
      </h6>
      <div
        id={collapseId}
        className="accordion-collapse collapse"
        aria-labelledby={headingId}
        data-bs-parent={`#${parentId}`}
      >
        <div className="accordion-body mt-3">{children}</div>
      </div>
    </div>
  );
}

export default AccordionItem;