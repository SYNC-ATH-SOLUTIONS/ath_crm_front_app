import React, { useEffect, useState } from "react";
import { Popconfirm, Button, Popover } from "antd";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { GetLoggedInUser } from "../../apicalls/users";
import { useDispatch, useSelector } from "react-redux";
import { SetUser } from "../../redux/usersSlice";
import {
  BarChartOutlined,
  CommentOutlined,
  ContactsOutlined,
  DashboardOutlined,
  HomeOutlined,
  LinkOutlined,
  LogoutOutlined,
  MonitorOutlined,
  NodeIndexOutlined,
  OrderedListOutlined,
  PhoneOutlined,
  SettingOutlined,
  ShopOutlined,
  SlidersOutlined,
  TagsOutlined,
  ThunderboltOutlined,
  ToolOutlined,
  TrophyOutlined,
  VideoCameraAddOutlined,
} from "@ant-design/icons";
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
                <Button type="default" icon={<DashboardOutlined />} />
                <p className="text-center mt-3 text-dark">Dashboard</p>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/contact/project/${projectId}`}
              >
                <Button type="default" icon={<ContactsOutlined />} />
                <p className="text-center mt-3 text-dark">Contact</p>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/call/project/${projectId}`}
              >
                <Button type="default" icon={<PhoneOutlined />} />
                <p className="text-center mt-3 text-dark">Calls</p>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/task/project/${projectId}`}
              >
                <Button type="default" icon={<OrderedListOutlined />} />
                <p className="text-center mt-3 text-dark">Tasks</p>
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
                  <Button type="default" icon={<TrophyOutlined />} />
                  <p className="text-center mt-3 text-dark">Deals</p>
                </span>
                <ul className="dropdown-menu" aria-labelledby="dealsDropdown">
                  <li>
                    <NavLink
                      className="dropdown-item"
                      to={`/deal/project/${projectId}`}
                    >
                      <Popover title="All Deals">
                        <Button type="default" icon={<SlidersOutlined />} />
                      </Popover>
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                      className="dropdown-item"
                      to={`/deal/pipeline/project/${projectId}`}
                    >
                      <Popover title="Manage Pipeline">
                        <Button type="default" icon={<NodeIndexOutlined />} />
                      </Popover>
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
                <Button type="default" icon={<ShopOutlined />} />
                <p className="text-center mt-3 text-dark">Products</p>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/ticket/project/${projectId}`}
              >
                <Button type="default" icon={<TagsOutlined />} />
                <p className="text-center mt-3 text-dark">Tickets</p>
              </NavLink>
            </li>

            <li className="nav-item">
            <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "socials" ? "disabled" : ""
                }`}
                href={disabledItem === "socials" ? "#" : undefined}
                onClick={() => handleClick("socials")}
                style={{
                  pointerEvents: disabledItem === "socials" ? "none" : "auto",
                  color: disabledItem === "socials" ? "#999" : "",
                }}
              >
                <Button type="default" icon={<CommentOutlined />} />
               
                <p className="text-center mt-3 text-dark">Socials</p>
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
                <Button type="default" icon={<VideoCameraAddOutlined />} />

                <p className="text-center mt-3 text-dark">Meetings</p>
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
                <Button type="default" icon={<BarChartOutlined />} />

                <p className="text-center mt-3 text-dark">Reports</p>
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
                <Button type="default" icon={<LinkOutlined />} />

                <p className="text-center mt-3 text-dark"> SYNC APPS</p>

                {disabledItem === "marketplace" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className={`nav-link d-flex align-items-center gap-2 ${
                  disabledItem === "syncbots" ? "disabled" : ""
                }`}
                href={disabledItem === "syncbots" ? "#" : undefined}
                onClick={() => handleClick("syncbots")}
                style={{
                  pointerEvents: disabledItem === "syncbots" ? "none" : "auto",
                  color: disabledItem === "syncbots" ? "#999" : "",
                }}
              >
                <Button type="default" icon={<ThunderboltOutlined />} />

                <p className="text-center mt-3 text-dark"> SYNC BOTS</p>

                {disabledItem === "syncbots" && (
                  <span style={{ fontSize: "0.8em" }}> - Coming Soon</span>
                )}
              </NavLink>
            </li>
          </ul>

          <h6 className="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-body-secondary text-uppercase">
            <span>Configurations</span>
            <NavLink
              className="link-secondary"
              href="#"
              aria-label="configurations"
            >
           <ToolOutlined />
            </NavLink>
          </h6>
       
          <hr className="my-3" />
          <ul className="nav flex-column mb-auto">
            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to="/account"
              >
                <Button type="default" icon={<HomeOutlined />} />

                <p className="text-center mt-3 text-dark"> My Account</p>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link d-flex align-items-center gap-2"
                to={`/setting/project/${projectId}`}
              >
                <Button type="default" icon={<SettingOutlined />} />

                <p className="text-center mt-3 text-dark">Projects Settings</p>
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
                  <Button type="default" icon={<LogoutOutlined />} />
                </Popconfirm>
                <p className="text-center mt-3 text-dark">Log out</p>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
