import React, { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { UserOutlined } from "@ant-design/icons";
import "./navbar.css";
import { GetLoggedInUser } from "../../apicalls/users";
import { SetUser } from "../../redux/usersSlice";
import toast from "react-hot-toast";

const Navbar = () => {
  const user = useSelector((state) => state.users.user);
  const navigate = useNavigate();

  const dispatch = useDispatch();


  const getUser = async () => {
    try {
      const response = await GetLoggedInUser();
      if (response.success) {
        dispatch(SetUser(response.data));
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
      localStorage.removeItem("token");
      navigate("/login");
    }
  };



  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUser();
    } else {
      navigate("/login");
    }
  }, []);

  return (
    <div>
      <nav
        className="navbar navbar-expand-lg bg-transparent"
        aria-label="Offcanvas navbar large"
      >
        <div className="container-fluid">
          <NavLink className="fw-bold text-decoration-none text-light" to="/">
            <img
              src="/assets/img/athbrand.png"
              alt=""
              className="img-fluid rounded-circle"
              style={{ width: "150px", height: "150px" }}
            />
            {/* <span> CRM </span> */}
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar2"
            aria-controls="offcanvasNavbar2"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div
            className="offcanvas offcanvas-end text-bg-dark"
            tabIndex={-1}
            id="offcanvasNavbar2"
            aria-labelledby="offcanvasNavbar2Label"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbar2Label">
              <img
              src="/assets/img/athbrand.png"
              alt=""
              className="img-fluid rounded-circle"
              style={{ width: "80px", height: "80px" }}
            />
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              />
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                {/* <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    to="#"
                  >
                    Home
                  </NavLink>
                </li> 
                <li className="nav-item">
                  <NavLink className="nav-link" to="#">
                    About
                  </NavLink>
                </li>
              <li className="nav-item">
                  <NavLink className="nav-link" to="#">
                    Pricing
                  </NavLink>
                </li>
               <li className="nav-item dropdown">
                  <NavLink
                    className="nav-link dropdown-toggle"
                    to="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Our Products
                  </NavLink>
                  <ul className="dropdown-menu">
                    <li>
                      <NavLink
                        className="dropdown-item bg-transparent text-dark"
                        to="#"
                      >
                        ATH CRM
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        className="dropdown-item bg-transparent text-dark"
                        href="#"
                      >
                        ATH CRM Plus
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        className="dropdown-item bg-transparent text-dark"
                        href="#"
                      >
                        ATH CRM Business
                      </NavLink>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <NavLink
                        className="dropdown-item bg-transparent text-dark"
                        href="#"
                      >
                        Forums
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        className="dropdown-item bg-transparent text-dark"
                        href="#"
                      >
                        Documentations
                      </NavLink>
                    </li>
                  </ul>
                </li>  */}
                {user ? (
                  <div className="d-flex mt-3 mt-lg-0">
                    <NavLink className="" to="/account">
                      
                    <button
                        className="btn border border-dark mr-2"
                        type="submit"
                        style={{ marginRight: "8px" }}
                      >
                      <UserOutlined className="text-dark"/>
                      </button>
                    </NavLink>
                  </div>
                ) : (
                  <div className="d-flex mt-3 mt-lg-0">
                    <NavLink to="/login">
                      <button
                        className="btn btn-md ath-auth-button mr-2 shadow"
                        type="submit"
                        style={{ marginRight: "8px" }}
                      >
                        Login
                      </button>
                    </NavLink>
                    <NavLink to="/register">
                      <button
                        className="btn btn-md ath-auth-button-2 shadow"
                        type="submit"
                      >
                        Register
                      </button>
                    </NavLink>
                  </div>
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
