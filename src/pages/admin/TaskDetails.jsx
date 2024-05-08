// TaskDetails.jsx

import React, { useEffect, useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import { Button, Card, Col, Input, Popconfirm, Row, Image, Form } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import EditTaskModal from "../../components/edittask/EditTaskModal";
import toast from "react-hot-toast";
import { GetTaskById, DeleteTask } from "../../apicalls/task";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { GetProjectById } from "../../apicalls/projects";
import moment from "moment";
import { GetContactById } from "../../apicalls/contact";

const TaskDetails = ({ images }) => {
  const [showModal, setShowModal] = useState(false);
  const { taskId, projectId } = useParams();
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const { user } = useSelector((state) => state.users) || {};
  const [task, setTask] = useState(null);
  const [projectMembers, setProjectMembers] = useState([]); // Initialize projectMembers state
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetchTaskDetails();
    fetchProjectMembers();
  }, []);

  const fetchTaskDetails = async () => {
    try {
      const response = await GetTaskById(taskId);
      if (response.success) {
        setTask(response.data);
        // Fetch contact details once task details are fetched
        if (response.data.contact) {
          const contactResponse = await GetContactById(response.data.contact);
          if (contactResponse.success) {
            setContact(contactResponse.data);
          } else {
            throw new Error(contactResponse.message);
          }
        }
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Error fetching task details:", error);
    }
  };

  const fetchProjectMembers = async () => {
    try {
      const projectResponse = await GetProjectById(projectId);
      if (projectResponse.success) {
        setProjectMembers(projectResponse.data.members);
      } else {
        throw new Error(projectResponse.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const confirmDelete = async () => {
    try {
      const response = await DeleteTask(taskId);
      if (response.success) {
        toast.success(response.message);
        // Redirect to task listing page or any other desired action after successful deletion
        navigate(`/task/project/${projectId}`);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const isOwnerOrAdmin = () => {
    // Check if projectMembers is defined and user is an owner or admin based on project members
    return (
      projectMembers &&
      user &&
      projectMembers.some(
        (member) =>
          member.user._id === user._id &&
          (member.role === "owner" || member.role === "Admin")
      )
    );
  };

  const isEmployeeAndAssignedToCurrentUser = () => {
    // Check if projectMembers is defined, user is defined and is an Employee, and task is assigned to the current user
    return (
      projectMembers &&
      user &&
      user.role === "Employee" &&
      task &&
      task.assignedTo &&
      task.assignedTo._id === user._id &&
      projectMembers.some(
        (member) => member.user._id === user._id && member.role === "Employee"
      )
    );
  };

  const shouldShowDeleteButton = () => {
    // Show delete button if user is owner or admin, or if user is employee and task is assigned to them
    return isOwnerOrAdmin() || isEmployeeAndAssignedToCurrentUser();
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">
                {" "}
                {contact
                  ? `${contact.contactFirstName} ${contact.contactLastName}`
                  : "Contact Name"}
              </h1>
              <div className="btn-toolbar mb-2 mb-md-0 justify-content-end">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <EditOutlined />
                  Update Task
                </Button>
                {shouldShowDeleteButton() && (
                  <Popconfirm
                    title="Are you sure to delete this task?"
                    onConfirm={confirmDelete}
                    okText="Yes"
                    cancelText="No"
                  >
                    <Button type="primary" danger>
                      <DeleteOutlined />
                      Delete Task
                    </Button>
                  </Popconfirm>
                )}
              </div>
              <EditTaskModal
                showModal={showModal}
                handleClose={handleCloseModal}
                reloadData={fetchTaskDetails} // Pass reload function to update task details after edit
                task={task} // Pass current task details to modal for editing
                projectMembers={projectMembers} // Pass projectMembers to the modal
              />
            </div>

            <div className="container">
              <div className="mt-5 mt-4">
                <h4 className="h4 mt-3 mb-3">Task Information</h4>
                <div className="col">
                  <Card
                    className="card"
                    hoverable
                    style={{
                      width: "100%",
                      textAlign: "start",
                      marginTop: "40px",
                    }}
                  >
                    {task ? (
                      <>
                        <Form labelCol={{ span: 24 }}>
                          <Row>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Task Name:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input value={task.taskName} readOnly />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Description
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input.TextArea
                                  rows={4}
                                  value={task.description}
                                  readOnly
                                  style={{ width: "400px" }}
                                />
                              </Form.Item>
                            </Col>
                          </Row>

                          <Row>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Assigned To:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={
                                    task && task.assignedTo
                                      ? task.assignedTo.firstName +
                                        " " +
                                        task.assignedTo.lastName
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Created By:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={
                                    task && task.assignedBy
                                      ? task.assignedBy.firstName +
                                        " " +
                                        task.assignedBy.lastName
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                          </Row>

                          <Row>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Task Status
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input value={task.status} readOnly />
                                {task.updatedBy && (
                                  <span
                                    style={{
                                      fontSize: "12px",
                                      marginLeft: "10px",
                                    }}
                                  >
                                    Updated by: {task.updatedBy.firstName}{" "}
                                    {task.updatedBy.lastName}
                                  </span>
                                )}
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Last updated at:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={
                                    task && task.updatedAt
                                      ? moment(task.updatedAt).format(
                                          "MMMM Do YYYY, h:mm:ss a"
                                        )
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                          </Row>

                          <Row>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Contact Name:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={
                                    contact
                                      ? `${contact.contactFirstName} ${contact.contactLastName}`
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Contact Email:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={contact ? contact.contactEmail : "N/A"}
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                          </Row>

                          <Row>
                            <Col span={24}>
                              <Form.Item
                                label="Task Images"
                                className="form-col"
                              >
                                <div
                                  style={{ display: "flex", flexWrap: "wrap" }}
                                >
                                  {task.attachments &&
                                    task.attachments.map((image, index) => (
                                      <Image
                                        key={index}
                                        width={100}
                                        height={100}
                                        src={image}
                                        style={{
                                          marginRight: "10px",
                                          marginBottom: "10px",
                                        }}
                                      />
                                    ))}
                                </div>
                              </Form.Item>
                            </Col>
                          </Row>
                        </Form>
                      </>
                    ) : (
                      <p>No task details found.</p>
                    )}
                  </Card>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default TaskDetails;
