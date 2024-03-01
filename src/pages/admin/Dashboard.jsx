import React from "react";
import "./admin.css";

const Dashboard = () => {
  return (
    <div>
      <div>
        <header
          className="navbar sticky-top bg-dark flex-md-nowrap p-0 shadow"
          data-bs-theme="dark"
        >
          <a
            className="navbar-brand col-md-3 col-lg-2 me-0 px-3 fs-6 text-white"
            href="#"
          >
            Company name
          </a>
          <ul className="navbar-nav flex-row d-md-none">
            <li className="nav-item text-nowrap">
              <button
                className="nav-link px-3 text-white"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSearch"
                aria-controls="navbarSearch"
                aria-expanded="false"
                aria-label="Toggle search"
              >
                <i className="bi bi-search"></i>
              </button>
            </li>
            <li className="nav-item text-nowrap">
              <button
                className="nav-link px-3 text-white"
                type="button"
                data-bs-toggle="offcanvas"
                data-bs-target="#sidebarMenu"
                aria-controls="sidebarMenu"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <i className="bi bi-list"></i>
              </button>
            </li>
          </ul>
        </header>
        <div className="container-fluid">
          <div className="row">
            <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
              <div
                className="offcanvas-md offcanvas-end bg-body-tertiary"
                tabIndex={-1}
                id="sidebarMenu"
                aria-labelledby="sidebarMenuLabel"
              >
                <div className="offcanvas-header">
                  <h5 className="offcanvas-title" id="sidebarMenuLabel">
                    Company name
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="offcanvas"
                    data-bs-target="#sidebarMenu"
                    aria-label="Close"
                  />
                </div>
                <div className="offcanvas-body d-md-flex flex-column p-0 pt-lg-3 overflow-y-auto">
                  <ul className="nav flex-column">
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2 active"
                        aria-current="page"
                        href="#"
                      >
                        <i className="bi bi-house-fill"></i>
                        Dashboard
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-file-earmark"></i>
                        Orders
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-cart"></i>
                        Products
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-people"></i>
                        Customers
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-graph-up"></i>
                        Reports
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-puzzle"></i>
                        Integrations
                      </a>
                    </li>
                  </ul>
                  <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-body-secondary text-uppercase">
                    <span>Saved reports</span>
                    <a
                      className="link-secondary"
                      href="#"
                      aria-label="Add a new report"
                    >
                      <i className="bi bi-plus-circle"></i>
                    </a>
                  </h6>
                  <ul className="nav flex-column mb-auto">
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-file-earmark-text"></i>
                        Current month
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-file-earmark-text"></i>
                        Last quarter
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-file-earmark-text"></i>
                        Social engagement
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-file-earmark-text"></i>
                        Year-end sale
                      </a>
                    </li>
                  </ul>
                  <hr className="my-3" />
                  <ul className="nav flex-column mb-auto">
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-gear-wide-connected"></i>
                        Settings
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link d-flex align-items-center gap-2"
                        href="#"
                      >
                        <i className="bi bi-door-closed"></i>
                        Sign out
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
              <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h1 className="h2">Dashboard</h1>
                <div className="btn-toolbar mb-2 mb-md-0">
                  <div className="btn-group me-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Share
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                    >
                      Export
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1"
                  >
                    <i className="bi bi-calendar3"></i>
                    This week
                  </button>
                </div>
              </div>
              {/* Dashboard cards starts */}
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                <div className="col">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Card 1</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Card 2</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Card 3</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="card">
                    <div className="card-body">
                      <h5 className="card-title">Card 4</h5>
                      <p className="card-text">
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Dashboard cards ends */}

              <h2>Section title</h2>
              <div className="table-responsive small">
                <table className="table table-striped table-sm">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Header</th>
                      <th scope="col">Header</th>
                      <th scope="col">Header</th>
                      <th scope="col">Header</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1,001</td>
                      <td>random</td>
                      <td>data</td>
                      <td>placeholder</td>
                      <td>text</td>
                    </tr>
                    <tr>
                      <td>1,002</td>
                      <td>placeholder</td>
                      <td>irrelevant</td>
                      <td>visual</td>
                      <td>layout</td>
                    </tr>
                    {/* ... More table rows ... */}
                  </tbody>
                </table>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
