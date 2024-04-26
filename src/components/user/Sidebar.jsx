import React, { useEffect } from "react";
import { Popconfirm, Button } from "antd";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { GetLoggedInUser } from "../../apicalls/users";
import { useDispatch, useSelector } from "react-redux";
import { SetUser } from "../../redux/usersSlice";
import { TagsOutlined, ThunderboltOutlined } from "@ant-design/icons";
const Sidebar = () => {
  const { projectId } = useParams();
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

  const confirm = (e) => {
    console.log(e);
    toast.success("Log out successfully");
  };

  const cancel = (e) => {
    console.log(e);
  };

  return (
    <div>
      <div
        className="offcanvas-md offcanvas-end bg-body-tertiary"
        tabIndex={-1}
        id="sidebarMenu"
        aria-labelledby="sidebarMenuLabel"
      >
        <div className="offcanvas-header">
          <NavLink className="fw-bold text-decoration-none text-dark" to="/">
          <img
              src="/assets/img/athbrand.png"
              alt=""
              className="img-fluid rounded-circle"
              style={{ width: "80px", height: "80px" }}
            />
            {/* <span> CRM </span> */}
          </NavLink>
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
              <NavLink
                className="nav-link d-flex align-items-center gap-2 active"
                aria-current="page"
                to={`/dashboard/project/${projectId}`}
              >
                <i className="bi bi-house-fill"></i>
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/contact/project/${projectId}`}
              >
                <i className="bi bi-person-lines-fill"></i>
                Contacts
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/call/project/${projectId}`}
              >
                <i className="bi bi-telephone"></i>
                Calls
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/deal/project/${projectId}`}
              >
                <ThunderboltOutlined />
                Deals
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/task/project/${projectId}`}
              >
                <i className="bi bi-list-task"></i>
                Tasks
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/ticket/project/${projectId}`}
              >
                <TagsOutlined />
                Tickets
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/product/project/${projectId}`}
              >
                <i className="bi bi-boxes"></i>
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-chat-quote"></i>
                Socials
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-people"></i>
                Meetings
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-graph-up"></i>
                Reports
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-puzzle"></i>
                Marketplace
              </NavLink>
            </li>
          </ul>
          <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-body-secondary text-uppercase">
            <span>Saved reports</span>
            <NavLink
              className="link-secondary"
              href="#"
              aria-label="Add a new report"
            >
              <i className="bi bi-plus-circle"></i>
            </NavLink>
          </h6>
          <ul className="nav flex-column mb-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-file-earmark-text"></i>
                Current month
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-file-earmark-text"></i>
                Last quarter
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-file-earmark-text"></i>
                Social engagement
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
              >
                <i className="bi bi-file-earmark-text"></i>
                Year-end sale
              </NavLink>
            </li>
          </ul>
          <hr className="my-3" />
          <ul className="nav flex-column mb-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to="/account"
              >
                <i className="bi bi-person-rolodex"></i>
                My Account
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/setting/project/${projectId}`}
              >
                <i className="bi bi-gear-wide-connected"></i>
                Settings
              </NavLink>
            </li>
            <li className="nav-item cursor-pointer">
              {" "}
              {/* Add the cursor-pointer class */}
              <NavLink className="nav-link d-flex align-items-center gap-2">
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
                  <span>
                    {" "}
                    <i className="bi bi-door-closed"></i>
                    Log out
                  </span>
                </Popconfirm>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
