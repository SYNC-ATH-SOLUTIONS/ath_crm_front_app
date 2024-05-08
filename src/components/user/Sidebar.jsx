import React, { useEffect, useState } from "react";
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

  const [disabledItem, setDisabledItem] = useState(null);

  const handleClick = (itemId) => {
    setDisabledItem(itemId);
  };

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
                to={`/task/project/${projectId}`}
              >
                <i className="bi bi-list-task"></i>
                Tasks
              </NavLink>
            </li>

            <li className="nav-item">
              <div className="dropdown">
                <span
                  className="nav-link d-flex align-items-center gap-2 dropdown-toggle"
                  role="button"
                  id="dealsDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <ThunderboltOutlined />
                  Deals
                </span>
                <ul className="dropdown-menu" aria-labelledby="dealsDropdown">
                  <li>
                    <NavLink
                      className="dropdown-item"
                      to={`/deal/project/${projectId}`}
                    >
                      Deals
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to={`/deal/pipeline/project/${projectId}`}
                    >
                      View Pipeline
                    </NavLink>
                  </li>
                </ul>
              </div>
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
                onClick={() => handleClick("tickets")}
                style={{ color: disabledItem === "tickets" ? "#999" : "" }}
              >
                <TagsOutlined />
                Tickets
                {disabledItem === "tickets" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                href="#"
                onClick={() => handleClick("socials")}
                style={{ color: disabledItem === "socials" ? "#999" : "" }}
              >
                <i className="bi bi-chat-quote"></i>
                Socials
                {disabledItem === "socials" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "meetings" ? "disabled" : ""
                }`}
                href={disabledItem === "meetings" ? "#" : undefined}
                onClick={() => handleClick("meetings")}
                style={{
                  pointerEvents: disabledItem === "meetings" ? "none" : "auto",
                  color: disabledItem === "meetings" ? "#999" : "",
                }}
              >
                <i className="bi bi-people"></i>
                Meetings
                {disabledItem === "meetings" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "reports" ? "disabled" : ""
                }`}
                href={disabledItem === "reports" ? "#" : undefined}
                onClick={() => handleClick("reports")}
                style={{
                  pointerEvents: disabledItem === "reports" ? "none" : "auto",
                  color: disabledItem === "reports" ? "#999" : "",
                }}
              >
                <i className="bi bi-graph-up"></i>
                Reports
                {disabledItem === "reports" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "marketplace" ? "disabled" : ""
                }`}
                href={disabledItem === "marketplace" ? "#" : undefined}
                onClick={() => handleClick("marketplace")}
                style={{
                  pointerEvents:
                    disabledItem === "marketplace" ? "none" : "auto",
                  color: disabledItem === "marketplace" ? "#999" : "",
                }}
              >
                <i className="bi bi-puzzle"></i>
                Marketplace
                {disabledItem === "marketplace" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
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
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "currentmonth" ? "disabled" : ""
                }`}
                href={disabledItem === "currentmonth" ? "#" : undefined}
                onClick={() => handleClick("currentmonth")}
                style={{
                  pointerEvents:
                    disabledItem === "currentmonth" ? "none" : "auto",
                  color: disabledItem === "currentmonth" ? "#999" : "",
                }}
              >
                <i className="bi bi-file-earmark-text"></i>
                Current month
                {disabledItem === "currentmonth" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "lastquarter" ? "disabled" : ""
                }`}
                href={disabledItem === "lastquarter" ? "#" : undefined}
                onClick={() => handleClick("lastquarter")}
                style={{
                  pointerEvents:
                    disabledItem === "lastquarter" ? "none" : "auto",
                  color: disabledItem === "lastquarter" ? "#999" : "",
                }}
              >
                <i className="bi bi-file-earmark-text"></i>
                Last quarter
                {disabledItem === "lastquarter" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "socialengagement" ? "disabled" : ""
                }`}
                href={disabledItem === "socialengagement" ? "#" : undefined}
                onClick={() => handleClick("socialengagement")}
                style={{
                  pointerEvents:
                    disabledItem === "socialengagement" ? "none" : "auto",
                  color: disabledItem === "socialengagement" ? "#999" : "",
                }}
              >
                <i className="bi bi-file-earmark-text"></i>
                Social engagement
                {disabledItem === "socialengagement" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "year-end" ? "disabled" : ""
                }`}
                href={disabledItem === "year-end" ? "#" : undefined}
                onClick={() => handleClick("year-end")}
                style={{
                  pointerEvents: disabledItem === "year-end" ? "none" : "auto",
                  color: disabledItem === "year-end" ? "#999" : "",
                }}
              >
                <i className="bi bi-file-earmark-text"></i>
                Year-end sale
                {disabledItem === "year-end" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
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
