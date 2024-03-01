import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div>
         <header
          className="navbar sticky-top bg-dark flex-md-nowrap shadow"
          data-bs-theme="dark"
        >
           <NavLink className="fw-bold text-decoration-none text-light" to="/">
            <img
              src="/assets/img/athlogo.png"
              alt=""
              className="img-fluid rounded-circle"
              style={{ width: "40px", height: "40px" }}
            />
           <span> CRM </span>
          </NavLink>
          <ul className="navbar-nav flex-row d-md-none">
        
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
    </div>
  )
}

export default Header
