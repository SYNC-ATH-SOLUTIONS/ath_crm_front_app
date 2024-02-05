import React from "react";
import Navbar from "../../components/navbar/Navbar";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      <Navbar />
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
                Best Business Monthly Plans <br />
                Manage your digital operations in one place!!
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
      <div className="container px-4 py-5 mt-5 mb-5" id="custom-cards">
        <h2 className="pb-2 fw-normal">
          <strong>ATH</strong> CRM TOOL
        </h2>
        <div className="row row-cols-1 row-cols-lg-3 align-items-stretch g-4 py-5">
          <div className="col">
            <div
              className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
              style={{ backgroundImage: 'url("unsplash-photo-1.jpg")' }}
            >
              <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                  Contact Management
                </h3>
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto">
                    <i
                      className="bi me-2 bi-people-fill"
                      width="1em"
                      height="1em"
                    />
                  </li>
                  <li className="d-flex align-items-center me-3">
                    <svg className="bi me-2" width="1em" height="1em">
                      <use xlinkHref="#geo-fill" />
                    </svg>

                    <small>modules</small>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
              style={{ backgroundImage: 'url("unsplash-photo-2.jpg")' }}
            >
              <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                  Task Management
                </h3>
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto">
                    <i
                      className="me-2 bi bi-list-task"
                      width="1em"
                      height="1em"
                    />
                  </li>

                  <li className="d-flex align-items-center me-3">
                    <svg className="bi me-2" width="1em" height="1em">
                      <use xlinkHref="#geo-fill" />
                    </svg>
                    <small>modules</small>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col">
            <div
              className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
              style={{ backgroundImage: 'url("unsplash-photo-3.jpg")' }}
            >
              <div className="d-flex flex-column h-100 p-5 pb-3 text-shadow-1">
                <h3 className="pt-5 mt-5 mb-4 display-6 lh-1 fw-bold">
                  Tickets Management
                </h3>
                <ul className="d-flex list-unstyled mt-auto">
                  <li className="me-auto">
                    <i
                      className="me-2 bi bi-ticket-detailed"
                      width="1em"
                      height="1em"
                    />
                  </li>
                  <li className="d-flex align-items-center me-3">
                    <svg className="bi me-2" width="1em" height="1em">
                      <use xlinkHref="#geo-fill" />
                    </svg>
                    <small>Modules</small>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      
        <div className="container marketing mb-5 mt-5" >
          <h2 className="text-center fw-normal mb-5 mt-5">
            <strong>ATH</strong> Reviews
          </h2>
         
          <div className="row justify-content-center mb-5">
            <div className="col-lg-4 text-center mb-5">
              <svg
                className="bd-placeholder-img rounded-circle shadow"
                width="140"
                height="140"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Placeholder"
                preserveAspectRatio="xMidYMid slice"
                focusable="false"
              >
                <title className="text-white">Placeholder</title>
                <rect width="100%" height="100%" fill="var(--bs-white-color)" />
              </svg>
              <h2 className="fw-normal">CEO Logistics</h2>
              <p className="">
                Another exciting bit of representative placeholder content.
              </p>
            </div>

            <div className="col-lg-4 text-center mb-5">
              <svg
                className="bd-placeholder-img rounded-circle shadow"
                width="140"
                height="140"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Placeholder"
                preserveAspectRatio="xMidYMid slice"
                focusable="false"
              >
                <title className="text-white">Placeholder</title>
                <rect width="100%" height="100%" fill="var(--bs-white-color)" />
              </svg>
              <h2 className="fw-normal ">CEO Logistics</h2>
              <p className="">
                Another exciting bit of representative placeholder content.
              </p>
            </div>
          </div>
        </div>
   
      <div className="container px-4 py-5 mt-5 mb-5">
        <h2 className="pb-2 fw-normal mt-5">
          <strong>ATH</strong> Integrations
        </h2>
        <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">
          <div className="col d-flex flex-column align-items-start gap-2">
            <h2 className="fw-bold text-body-emphasis">
              Left-aligned title explaining these awesome features
            </h2>
            <p className="text-body-secondary">
              Paragraph of text beneath the heading to explain the heading.
              We'll add onto it with another sentence and probably just keep
              going until we run out of words.
            </p>
            <a href="#" className="btn btn-primary btn-lg">
              Primary button
            </a>
          </div>
          <div className="col">
            <div className="row row-cols-1 row-cols-sm-2 g-4">
              <div className="col d-flex flex-column gap-2">
                <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-gradient fs-4 rounded-3">
                <i className="bi bi-facebook"/>

                </div>
                <h4 className="fw-semibold mb-0 text-body-emphasis">
                  Featured title
                </h4>
                <p className="text-body-secondary">
                  Paragraph of text beneath the heading to explain the heading.
                </p>
              </div>
              <div className="col d-flex flex-column gap-2">
                <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-gradient fs-4 rounded-3">
                <i className="bi bi-google"/>
                </div>
                <h4 className="fw-semibold mb-0 text-body-emphasis">
                  Featured title
                </h4>
                <p className="text-body-secondary">
                  Paragraph of text beneath the heading to explain the heading.
                </p>
              </div>
              <div className="col d-flex flex-column gap-2">
                <div className="feature-icon-small d-inline-flex align-items-center justify-content-center  bg-gradient fs-4 rounded-3">
                <i className="bi bi-git"/>
                </div>
                <h4 className="fw-semibold mb-0 text-body-emphasis">
                  Featured title
                </h4>
                <p className="text-body-secondary">
                  Paragraph of text beneath the heading to explain the heading.
                </p>
              </div>
              <div className="col d-flex flex-column gap-2">
                <div className="feature-icon-small d-inline-flex align-items-center justify-content-center  bg-gradient fs-4 rounded-3">
                <i className="bi bi-telephone-outbound-fill"/>
                </div>
                <h4 className="fw-semibold mb-0 text-body-emphasis">
                  Featured title
                </h4>
                <p className="text-body-secondary">
                  Paragraph of text beneath the heading to explain the heading.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
