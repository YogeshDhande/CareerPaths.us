import React from "react";

const CheckoutHeading = () => {
  return (
    <section style={{paddingTop:'1rem', paddingBottom:'0px'}}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="bg-light p-4 text-center rounded-3">
              <h1 className="m-0">Checkout</h1>
              {/* Breadcrumb */}
              {/* <div className="d-flex justify-content-center">
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb breadcrumb-dots mb-0">
                    <li className="breadcrumb-item">
                      <a href="#">Home</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="#">Courses</a>
                    </li>
                    <li className="breadcrumb-item">
                      <a href="#">Cart</a>
                    </li>
                    <li className="breadcrumb-item active" aria-current="page">
                      Checkout
                    </li>
                  </ol>
                </nav>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutHeading;
