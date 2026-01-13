import React from "react";

const CheckoutPersonalDetails = ({ userData }) => {
  return (
    <div className="card card-body shadow p-4">
      {/* <!-- Title --> */}
      <h4 className="mb-0">Personal Details</h4>
      {/* Form START */}
      <form className="row g-3 mt-0">
        {["firstName", "lastName", "email", "phone"].map((field) => (
          <div key={field} className="col-md-6 bg-light-input">
            <label className="form-label text-capitalize">
              {field.replace(/([A-Z])/g, " $1")}
            </label>
            <input
              type={field === "email" ? "email" : "text"}
              className="form-control"
              value={userData[field]}
              readOnly
              style={{
                pointerEvents: "none", // removes focus/click
                backgroundColor: "#f8f9fa",
              }}
            />
          </div>
        ))}
        {/*First Name */}
        {/* <div className="col-md-6 bg-light-input">
          <label htmlFor="yourName" className="form-label">
            First name 
          </label>
          <input
            type="text"
            className="form-control"
            id="yourName"
            placeholder="Name"
          />
        </div> */}
        {/* Last Name */}
        {/* <div className="col-md-6 bg-light-input">
          <label htmlFor="yourName" className="form-label">
            Last name 
          </label>
          <input
            type="text"
            className="form-control"
            id="yourName"
            placeholder="Name"
          />
        </div> */}

        {/* Email */}
        {/* <div className="col-md-6 bg-light-input">
          <label htmlFor="emailInput" className="form-label">
            Email address 
          </label>
          <input
            type="email"
            className="form-control"
            id="emailInput"
            placeholder="Email"
          />
        </div> */}

        {/* Number */}
        {/* <div className="col-md-6 bg-light-input">
          <label htmlFor="mobileNumber" className="form-label">
            Mobile number 
          </label>
          <input
            type="text"
            className="form-control"
            id="mobileNumber"
            placeholder="Mobile number"
          />
        </div> */}
      </form>
      {/* Form END */}
    </div>
  );
};

export default CheckoutPersonalDetails;
