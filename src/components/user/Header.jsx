import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { BellOutlined, LogoutOutlined } from "@ant-design/icons";
import { Popconfirm, Button } from "antd";
import "./usercomponents.css";
import toast from "react-hot-toast";
import { GetLoggedInUser } from "../../apicalls/users";
import { useDispatch, useSelector } from "react-redux";
import { SetUser } from "../../redux/usersSlice";

const Header = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.users);

  const getUser = async () => {
    try {
      const response = await GetLoggedInUser();
      if (response.success) {
        dispatch(SetUser(response.data)); // Use the correct case here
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

  const location = useLocation();
  const isAccountPage = location.pathname.includes("/account"); // Check if the current page is the Account page

  const openNotification = (e) => {
    console.log(e);
    toast.success("Click on Notification");
  };

  const confirm = (e) => {
    console.log(e);
    toast.success("Log out successfully");
  };

  const cancel = (e) => {
    console.log(e);
  };

  return (
    <div className="conatiner">
      <header className="navbar sticky-top bg-dark shadow" data-bs-theme="dark">
        <NavLink className="fw-bold text-decoration-none text-light" to="/">
          <img
            src="/assets/img/athlogo.png"
            alt=""
            className="img-fluid rounded-circle"
            style={{ width: "40px", height: "40px" }}
          />
          <span> CRM </span>
        </NavLink>

        {/* Off-canvas button for smaller screens */}
        <ul className="navbar-nav flex-row d-md-none">
        
          <li
            className="nav-item text-nowrap mx-4"
            style={{ display: "inline-flex" }}
          >
            <button
              className="nav-link px-2  btn-sm btn btn-light text-white position-relative"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#notificationMenu"
              aria-controls="notificationMenu"
              aria-expanded="false"
              aria-label="Toggle notifications"
              onClick={openNotification}
            >
              <span className="btn-sm btn btn-light">
                {user?.firstName}
                <BellOutlined className="text-dark" />
              </span>
              <span className="position-absolute top-50 start-100 translate-middle badge rounded-pill bg-danger">
                10
              </span>
            </button>
            <Popconfirm
              title="Log out?"
              onConfirm={() => {
                confirm();
                localStorage.removeItem("token");
                navigate("/login");
              }}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
              placement="bottom"
            >
              <Button className="ms-4 mt-2">
                <span>
                  {" "}
                  <LogoutOutlined />{" "}
                </span>
              </Button>
            </Popconfirm>
          </li>

          {!isAccountPage && (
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
          )}

        </ul>

        {/* Notification icon with pill badge on larger screens */}
        <ul className="navbar-nav ms-2 d-none d-md-flex">
          <li
            className="nav-item text-nowrap mx-4"
            style={{ display: "inline-flex" }}
          >
            <button
              className="nav-link px-2 text-dark position-relative"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#notificationMenu"
              aria-controls="notificationMenu"
              aria-expanded="false"
              aria-label="Toggle notifications"
              onClick={openNotification}
            >
              <span className="btn-sm btn btn-light">
                {user?.firstName}
                <BellOutlined className="text-dark" />
              </span>
              <span className="position-absolute top-50 start-100 translate-middle badge rounded-pill bg-danger">
                10
              </span>
            </button>
            <Popconfirm
              title="Log out?"
              onConfirm={() => {
                confirm();
                localStorage.removeItem("token");
                navigate("/login");
              }}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
              placement="bottom"
            >
              <Button className="ms-4 mt-2">
                <span>
                  {" "}
                  <LogoutOutlined />{" "}
                </span>
              </Button>
            </Popconfirm>
          </li>
        </ul>
      </header>
    </div>
  );
};

export default Header;
