import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark" aria-label="Offcanvas navbar large">
  <div className="container-fluid">
    <NavLink className="navbar-brand fw-bold" to="/">ATH</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar2" aria-controls="offcanvasNavbar2" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="offcanvas offcanvas-end text-bg-dark" tabIndex={-1} id="offcanvasNavbar2" aria-labelledby="offcanvasNavbar2Label">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasNavbar2Label">Offcanvas</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close" />
      </div>
      <div className="offcanvas-body">
        <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li className="nav-item">
            <NavLink className="nav-link active" aria-current="page" to="#">Home</NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="#">Link</NavLink>
          </li>
          <li className="nav-item dropdown">
            <NavLink className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              Dropdown
            </NavLink>
            <ul className="dropdown-menu">
              <li><NavLink className="dropdown-item" to="#">Action</NavLink></li>
              <li><NavLink className="dropdown-item" href="#">Another action</NavLink></li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li><NavLink className="dropdown-item" href="#">Something else here</NavLink></li>
            </ul>
          </li>
        </ul>
        <form className="d-flex mt-3 mt-lg-0" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
          <button className="btn btn-outline-success" type="submit">Search</button>
        </form>
      </div>
    </div>
  </div>
</nav>

    </div>
  )
}

export default Navbar
