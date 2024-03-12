import React from 'react';
import { NavLink, useLocation } from "react-router-dom";
import { BellOutlined, LogoutOutlined} from "@ant-design/icons";
import { Popconfirm, Button} from "antd";
import "./usercomponents.css";
import toast from "react-hot-toast";

const Header = () => {

  const location = useLocation();
  const isAccountPage = location.pathname.includes("/account"); // Check if the current page is the Account page


  const openNotification = (e) => {
    console.log(e);
    toast.success('Click on Notification');
  };

  const confirm = (e) => {
    console.log(e);
    toast.success('Click on Yes');
  };

  const cancel = (e) => {
    console.log(e);
  };

  return (

    <div className='conatiner'>
      <header
        className="navbar sticky-top bg-dark shadow"
        data-bs-theme="dark"
      >
        <NavLink
          className="fw-bold text-decoration-none text-light"
          to="/"
        >
          <img
            src="/assets/img/athlogo.png"
            alt=""
            className="img-fluid rounded-circle"
            style={{ width: '40px', height: '40px' }}
          />
          <span> CRM </span>
        </NavLink>

        {/* Off-canvas button for smaller screens */}
          <ul className="navbar-nav flex-row d-md-none">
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
           
          <li className="nav-item text-nowrap mx-4" style={{ display: 'inline-flex' }}>
            <button
              className="nav-link px-2 text-white position-relative"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#notificationMenu"
              aria-controls="notificationMenu"
              aria-expanded="false"
              aria-label="Toggle notifications"
              onClick={openNotification}
            >
              <BellOutlined className="text-white" />
              <span className="position-absolute top-50 start-100 translate-middle badge rounded-pill bg-danger">
                {/* Add your notification count here */}
                10
                <span className="visually-hidden">unread notifications</span>
              </span>
            </button>

            <Popconfirm
              title="Log out"
              onConfirm={confirm}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
              placement="bottom"
            >
              <Button className="ms-5 btn-sm btn btn-outline-white">
                <LogoutOutlined />
              </Button>
            </Popconfirm>
          </li>
        </ul>

        {/* Notification icon with pill badge on larger screens */}
        <ul className="navbar-nav ms-2 d-none d-md-flex">
          <li className="nav-item text-nowrap mx-4" style={{ display: 'inline-flex' }}>
            <button
              className="nav-link px-2 text-white position-relative"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#notificationMenu"
              aria-controls="notificationMenu"
              aria-expanded="false"
              aria-label="Toggle notifications"
              onClick={openNotification}
            >
              <BellOutlined className="text-white" />
              <span className="position-absolute top-50 start-100 translate-middle badge rounded-pill bg-danger">
                {/* Add your notification count here */}
                10
                <span className="visually-hidden">unread notifications</span>
              </span>
            </button>

            <Popconfirm
              title="Log out"
              onConfirm={confirm}
              onCancel={cancel}
              okText="Yes"
              cancelText="No"
              placement="bottom"
            >
              <Button className="ms-5 btn-sm btn btn-outline-white">
                <LogoutOutlined />
              </Button>
            </Popconfirm>
          </li>
        </ul>
      </header>
    </div>
  );
};

export default Header;
