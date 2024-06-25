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
import EditLeadModal from "../../components/editlead/EditLeadModal";
import toast from "react-hot-toast";
import {
  GetLeadById,
  DeleteLead,
  AddLeadComment,
  GetCommentsByLeadId,
} from "../../apicalls/lead";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import moment from "moment";
import { AddNotification } from "../../apicalls/notifications";
import { useMediaQuery } from "react-responsive";
import { GetProjectById } from "../../apicalls/projects";

const LeadDetails = () => {
  const { leadId, projectId } = useParams();
  const { user } = useSelector((state) => state.users) || {};
  const [lead, setLead] = useState(null);
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState([]);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [showModal, setShowModal] = useState(false);
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchLeadDetails();
    fetchProjectMembers();
    fetchComments();
  }, []);

  const fetchLeadDetails = async () => {
    try {
      const response = await GetLeadById(leadId);
      if (response.success) {
        setLead(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Error fetching lead details:", error);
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
      const response = await GetCommentsByLeadId(leadId, projectId);
      if (response.success) {
        setComments(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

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
      lead &&
      lead.assignedTo &&
      lead.assignedTo._id === user._id &&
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
      const response = await DeleteLead(leadId);
      if (response.success) {
        toast.success(response.message);
        // Redirect to lead listing page or any other desired action after successful deletion
        navigate(`/lead/project/${projectId}`);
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
        leadId,
        projectId,
        comment: newComment,
        userId: user._id,
      };
      const response = await AddLeadComment(commentData);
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
                title: `Lead Update! @"${user.firstName}" commented on a Lead in  ${project.name}`,
                user: member.user._id,
                description: modifiedDescription,
                onClick: `/lead/detail/${projectId}/${leadId}`,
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
      return { marginRight: "60px", backgroundColor: "#082e67", color: "#fff" };
    }
  };

  const getAdditionalButtonStyle = () => {
    if (isMobile) {
      return { marginLeft: "8px" };
    } else if (isTabletOrMobile) {
      return { marginLeft: "16px" };
    } else {
      return { marginLeft: "60px", backgroundColor: "red", color: "#fff" };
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
                {" "}
                {lead ? `${lead.leadCustomerName}` : "Lead Name"}
              </h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Popover title="Edit Lead Details">
                  <Button
                    type="default"
                    style={getButtonStyle()}
                    icon={<EditOutlined />}
                    onClick={handleShowModal}
                  />
                </Popover>
                {shouldShowDeleteButton() && (
                  <Popconfirm
                    title="Delete Lead"
                    description="Are you sure to delete this lead?"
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
              <EditLeadModal
                showModal={showModal}
                handleClose={handleCloseModal}
                reloadData={fetchLeadDetails}
                lead={lead}
                projectMembers={projectMembers}
              />
            </div>

            <div className="container">
              <div className="mt-5 mt-4">
                <h4 className="h4 mt-3 mb-3">Lead information</h4>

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
                    {lead ? (
                      <>
                        <Form labelCol={{ span: 24 }}>
                          <Row>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Lead Customer Name:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input value={lead.leadCustomerName} readOnly />
                              </Form.Item>
                            </Col>
                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Lead Description
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input.TextArea
                                  rows={4}
                                  value={lead.leadDescription}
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
                                    lead.assignedTo
                                      ? `${lead.assignedTo.firstName} ${lead.assignedTo.lastName}`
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
                                    lead.assignedBy
                                      ? `${lead.assignedBy.firstName} ${lead.assignedBy.lastName}`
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
                                    Lead Status
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input value={lead.leadStatus} readOnly />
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
                                    lead.updatedAt
                                      ? moment(lead.updatedAt).format(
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
                                    Lead Email:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={lead ? lead.leadEmail : "N/A"}
                                  readOnly
                                />
                              </Form.Item>
                            </Col>

                            <Col span={12}>
                              <Form.Item
                                label={
                                  <span style={{ fontSize: "12px" }}>
                                    Lead Phone number:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input
                                  value={lead ? lead.leadPhoneNumber : "N/A"}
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
                                    Lead Source:
                                  </span>
                                }
                                className="form-col"
                              >
                                <Input value={lead.leadSource} readOnly />
                              </Form.Item>
                            </Col>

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
                                    lead && lead.updatedBy
                                      ? lead.updatedBy.firstName +
                                        " " +
                                        lead.updatedBy.lastName
                                      : "N/A"
                                  }
                                  readOnly
                                />
                              </Form.Item>
                            </Col>
                          </Row>
                        </Form>

                        {/* Comment Section Starts here */}
                        <div className="mt-5">
                          <h4 className="h4 mt-3 mb-3">Lead Comments</h4>
                          <div className="col">
                            {comments.map((comment, index) => (
                              <Card
                                key={index}
                                className="mb-3 comment-list shadow"
                              >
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
                      <p>No lead details found.</p>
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

export default LeadDetails;
