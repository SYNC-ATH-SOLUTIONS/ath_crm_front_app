import React, { useEffect, useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import {
  Button,
  Card,
  Col,
  Input,
  Popconfirm,
  Row,
  Image,
  Form,
  Mentions,
  Popover,
} from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import EditTaskModal from "../../components/edittask/EditTaskModal";
import toast from "react-hot-toast";
import {
  GetTaskById,
  DeleteTask, 
  AddComment,
  GetCommentsByTaskId,
} from "../../apicalls/task";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { GetProjectById } from "../../apicalls/projects";
import moment from "moment";
import { GetContactById } from "../../apicalls/contact";
import { AddNotification } from "../../apicalls/notifications";
import { useMediaQuery } from "react-responsive";

const TaskDetails = () => {
  const [showModal, setShowModal] = useState(false);
  const { taskId, projectId } = useParams();
  const { user } = useSelector((state) => state.users) || {};
  const [task, setTask] = useState(null);
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetchTaskDetails();
    fetchProjectMembers();
    fetchComments();
  }, []);

  const fetchTaskDetails = async () => {
    try {
      const response = await GetTaskById(taskId);
      if (response.success) {
        setTask(response.data);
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
        setProject(projectResponse.data);
        setProjectMembers(
          projectResponse.data.members.map((member) => ({
            ...member,
            user: {
              ...member.user,
              _id: member.user._id,
            },
          }))
        );
      } else {
        throw new Error(projectResponse.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await GetCommentsByTaskId(taskId, projectId);
      if (response.success) {
        setComments(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };









  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const isOwnerOrAdmin = () => {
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
    return isOwnerOrAdmin() || isEmployeeAndAssignedToCurrentUser();
  };

  const confirmDelete = async () => {
    try {
      const response = await DeleteTask(taskId);
      if (response.success) {
        toast.success(response.message);
        // Redirect to call listing page or any other desired action after successful deletion
        navigate(`/task/project/${projectId}`);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };




    const handleAddComment = async () => {
    if (!newComment.trim()) return;

    try {
      const commentData = {
        taskId,
        projectId,
        comment: newComment,
        userId: user._id,
      };
      const response = await AddComment(commentData);
      if (response.success) {
        setNewComment("");
        fetchComments(); // Reload comments after adding a new one
        toast.success("Comment added successfully");

        if (project) {
          // Notify the project members
          for (const member of projectMembers) {
            // Exclude the user who added the comment from being mentioned
            if (member.user._id !== user._id) {
              // Modify the description to replace user ID with user's name
              const modifiedDescription = newComment.replace(
                new RegExp(`@${user._id}`, "g"),
                `@${user.firstName} ${user.lastName}`
              );

              await AddNotification({
                title: `Task Update! @"${user.firstName}" commented on a task in  ${project.name}`,
                user: member.user._id,
                description: modifiedDescription,
                onClick: `/task/detail/${projectId}/${taskId}`,
              });
            }
          }
        }
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getMemberNameById = (id) => {
    const member = projectMembers.find((member) => member.user._id === id);
    return member ? `${member.user.firstName} ${member.user.lastName}` : id;
  };

  const formatCommentWithMentions = (comment) => {
    const mentionPattern = /@(\w+)/g; // Modified regex to match the format
    return comment.replace(mentionPattern, (match, userId) => {
      const name = getMemberNameById(userId);
      return `@${name}`;
    });
  };


  // Define breakpoints
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 820px)" });
  const isMobile = useMediaQuery({ query: "(max-width: 576px)" });

  const getButtonStyle = () => {
    if (isMobile) {
      return { marginRight: "8px" };
    } else if (isTabletOrMobile) {
      return { marginRight: "16px" };
    } else {
      return { marginRight: "60px", backgroundColor:"#082e67", color:"#fff" };
    }
  };

  const getAdditionalButtonStyle = () => {
    if (isMobile) {
      return { marginLeft: "8px" };
    } else if (isTabletOrMobile) {
      return { marginLeft: "16px" };
    } else {
      return { marginLeft: "60px",  backgroundColor:"red", color:"#fff" };
    }
  };


 
  return (
    <>
      <div className="container-fluid">
        <div className="row">
        <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">
                {contact
                  ? `${contact.contactFirstName} ${contact.contactLastName}`
                  : "Contact Name"}
              </h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Popover title="Edit Task Details">
                  <Button
                    type="default"
                    style={getButtonStyle()}
                    icon={<EditOutlined />}
                    onClick={handleShowModal}
                  />
                </Popover>

                {shouldShowDeleteButton() && (
                  <Popconfirm
                    title="Delete lead"
                    description="Are you sure to delete this task?"
                    onConfirm={confirmDelete}
                    okText="Yes"
                    cancelText="No"
                  >
            
                      <Button
                        type="danger"
                        style={getAdditionalButtonStyle()}
                        icon={<DeleteOutlined />}
                       
                      />
             
                  </Popconfirm>
                )}
              </div>
              <EditTaskModal
                showModal={showModal}
                handleClose={handleCloseModal}
                reloadData={fetchTaskDetails}
                task={task}
                projectMembers={projectMembers}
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
                                    task.assignedTo
                                      ? `${task.assignedTo.firstName} ${task.assignedTo.lastName}`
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
                                    task.assignedBy
                                      ? `${task.assignedBy.firstName} ${task.assignedBy.lastName}`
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
                                    task.updatedAt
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

                          <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Last Updated By
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={
                                    task && task.updatedBy
                                      ? task.updatedBy.firstName +
                                        " " +
                                        task.updatedBy.lastName
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>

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

                        {/* Comment Section Starts here */}
                        <div className="mt-5">
                          <h4 className="h4 mt-3 mb-3">Task Comments</h4>
                          <div className="col">
                            {comments.map((comment, index) => (
                              <Card key={index} className="mb-3 comment-list shadow">
                                <p>
                                  <strong>
                                    {comment.user.firstName}{" "}
                                    {comment.user.lastName}
                                  </strong>{" "}
                                  commented:
                                </p>
                                <p>
                                  {formatCommentWithMentions(comment.comment)}
                                </p>
                                <p
                                  className="text-muted"
                                  style={{ fontSize: "12px" }}
                                >
                                  {moment(comment.createdAt).format(
                                    "MMMM Do YYYY, h:mm:ss a"
                                  )}
                                </p>
                              </Card>
                            ))}
                          </div>
                          <div className="mt-4 mb-4">
                            <Mentions
                              style={{ width: "30%" }}
                              value={newComment}
                              onChange={(value) => setNewComment(value)}
                              placeholder="Add a comment..."
                            >
                              {projectMembers.map((member) => (
                                <Mentions.Option
                                  key={member.user._id}
                                  value={`${member.user.firstName} ${member.user.lastName}`}
                                >
                                  {`${member.user.firstName} ${member.user.lastName}`}
                                </Mentions.Option>
                              ))}
                            </Mentions>
                            <div className="spa">
                              <Button
                                type="primary"
                                className="mt-2  comment-button"
                                onClick={handleAddComment}
                              >
                                Add Comment
                              </Button>
                            </div>
                          </div>
                        </div>

                         {/* Comment Section ends  here */}
                         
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
