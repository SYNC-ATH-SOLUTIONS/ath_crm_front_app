import React from "react";

const Hero = () => {
  return (
    <div>
      {" "}
      <div className="container-fluid shadow">
        <div className="container col-xxl-8 px-4 py-5 mb-5">
          <div className="row flex-lg-row-reverse align-items-center g-5 py-5">
            <div className="col-10 col-sm-8 col-lg-6">
              <img
                src="./assets/img/dots-crm-tool.png"
                className="d-block mx-lg-auto img-fluid shadow"
                alt="ATH-crm-tool"
                width={800}
                height={800}
                loading="lazy"
              />
            </div>
            <div className="col-lg-6">
              <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-5">
                Digital Operations in one place!!
              </h1>
              <p className="lead">
                All in One CRM Software Application
                <br />
                Easy to use and easy to manage.
              </p>
              <div className="d-grid gap-2 d-md-flex justify-content-md-start">
                <button
                  type="button"
                  className="btn btn-primary btn-lg px-4 me-md-2 shadow"
                >
                  Primary
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-lg px-4 shadow"
                >
                  Default
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
