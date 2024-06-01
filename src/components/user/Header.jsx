import React, { useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { BellOutlined, LogoutOutlined } from "@ant-design/icons";
import { Popconfirm, Button, Badge, Avatar } from "antd";
import "./usercomponents.css";
import toast from "react-hot-toast";
import { GetLoggedInUser } from "../../apicalls/users";
import { useDispatch, useSelector } from "react-redux";
import { SetNotifications, SetUser } from "../../redux/usersSlice";
import { setLoading } from "../../redux/loadersSlice";
import { GetAllNotifications } from "../../apicalls/notifications";
import NotificationsModal from "../notification/NotificationsModal";

const Header = ({ showNotifications, setShowNotifications }) => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { user, notifications } = useSelector((state) => state.users);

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

  const getNotifications = async () => {
    try {
      dispatch(setLoading(true));
      const response = await GetAllNotifications();
      dispatch(setLoading(false));
      if (response.success) {
        dispatch(SetNotifications(response.data));
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getUser();
    } else {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    if (user) {
      getNotifications();
    }
  }, [user]);

  const location = useLocation();
  const isAccountPage = location.pathname.includes("/account"); // Check if the current page is the Account page

  const openNotification = () => {
    setShowNotifications(true);
  };

  const confirm = () => {
    toast.success("Log out successfully");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const cancel = () => {};

  return (
    <div className="conatiner">
      <header className="navbar sticky-top bg-dark shadow" data-bs-theme="dark">
        <NavLink className="fw-bold text-decoration-none text-light" to="/">
          <img
            src="/assets/img/athbrand.png"
            alt=""
            className="img-fluid rounded-circle"
            style={{ width: "80px", height: "80px" }}
          />
          {/* <span> CRM </span> */}
        </NavLink>

        {/* Off-canvas button for smaller screens */}
        <ul className="navbar-nav flex-row d-md-none">
          <li
            className="nav-item text-nowrap mx-4"
            style={{ display: "inline-flex" }}
          >
            <button
              className="nav-link  btn-sm btn btn-light text-white position-relative"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#notificationMenu"
              aria-controls="notificationMenu"
              aria-expanded="false"
              aria-label="Toggle notifications"
            ></button>
            <Button
              className="btn-sm px-2 mt-2 btn btn-light shadow"
              style={{ display: "flex", alignItems: "center" }}
            >
              <Avatar src={user?.avatar?.url} size={30} />
              <div style={{ marginLeft: "8px", marginRight: "8px" }}>
                <Badge
                  count={
                    notifications.filter((notification) => !notification.read)
                      .length
                  }
                  className="cursor-pointer"
                  onClick={openNotification}
                >
                  <Avatar
                    shape="circle"
                    size="small"
                    icon={<BellOutlined className="text-dark" />}
                    onClick={() => {
                      setShowNotifications(true);
                    }}
                  />
                </Badge>
              </div>
            </Button>

            <Popconfirm
              title="Log out?"
              onConfirm={confirm}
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
            ></button>

            <Button
              className="btn-sm px-2 mt-2 btn btn-light shadow"
              style={{ display: "flex", alignItems: "center" }}
            >
              <Avatar src={user?.avatar?.url} size={30} />
              <div style={{ marginLeft: "8px", marginRight: "8px" }}>
                <Badge
                  count={
                    notifications.filter((notification) => !notification.read)
                      .length
                  }
                  className="cursor-pointer"
                  onClick={openNotification}
                >
                  <Avatar
                    shape="circle"
                    size="small"
                    icon={<BellOutlined className="text-dark" />}
                    onClick={() => {
                      setShowNotifications(true);
                    }}
                  />
                </Badge>
              </div>
            </Button>

            <Popconfirm
              title="Log out?"
              onConfirm={confirm}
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

      <>
        {showNotifications && (
          <NotificationsModal
            showNotifications={showNotifications}
            setShowNotifications={setShowNotifications}
            reloadNotifications={getNotifications}
            navigate={navigate}
          />
        )}
      </>
    </div>
  );
};

export default Header;
