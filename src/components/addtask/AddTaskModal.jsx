import React, { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Upload,
  message,
  Space,
  Row,
  Col,
} from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { setLoading } from "../../redux/loadersSlice";
import { CreateTask, DeleteImage, UploadImage } from "../../apicalls/task";
import { useDispatch, useSelector } from "react-redux";
import { AddNotification } from "../../apicalls/notifications";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { GetProjectById } from "../../apicalls/projects";
import { getAntdFormInputRules } from "../../utils/helpers";

const { Option } = Select;

const AddTaskModal = ({ handleClose, reloadData, task, showModal }) => {
  const { projectId, taskId } = useParams();
  const [form] = Form.useForm();
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.users) || {};
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState(null);
  const [assignedToId, setAssignedToId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (task) {
      setImages(task.attachments || []);
    }
  }, [task]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setLoading(true));
        const projectResponse = await GetProjectById(projectId);
        if (projectResponse.success) {
          setProject(projectResponse.data);
          setProjectMembers(projectResponse.data.members);
        } else {
          throw new Error(projectResponse.message);
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error(error.message);
      }
    };

    fetchData();
  }, [dispatch, projectId]);

  const validateAssignedTo = () => {
    if (projectMembers && assignedToId) {
      return projectMembers.some(
        (member) =>
          member.user._id === assignedToId &&
          (member.role === "owner" ||
            member.role === "Admin" ||
            member.role === "Employee")
      );
    }
    return false;
  };

  const uploadImage = async () => {
    try {
      if (!project) {
        throw new Error("Project data is not available");
      }

      if (!task) {
        // Handle the case when task is not available
        console.log("Task data is not available");
        return; // Exit the function or show a message to the user
      }

      dispatch(setLoading(true));
      const formData = new FormData();
      formData.append("file", file);
      formData.append("taskId", task._id); // Pass taskId in the request body
      const response = await UploadImage(formData);
      if (response.success) {
        message.success(response.message);
        setImages([...images, response.data]);
        reloadData();
      } else {
        throw new Error(response.message);
      }
      dispatch(setLoading(false));
    } catch (error) {
      dispatch(setLoading(false));
      message.error(error.message);
    }
  };

  const deleteImage = async (image) => {
    try {
      if (!project) {
        throw new Error("Project data is not available");
      }

      dispatch(setLoading(true));

      const response = await DeleteImage(task._id, image);

      if (response.success) {
        message.success(response.message);
        setImages(images.filter((img) => img !== image));
        reloadData();
      } else {
        throw new Error(response.message);
      }

      dispatch(setLoading(false));
    } catch (error) {
      message.error(error.message);
      dispatch(setLoading(false));
    }
  };

  const onFinish = async (values) => {
    console.log("Form values:", values);
    try {
      const { taskName, description, assignedTo } = values;

      if (!taskName) {
        throw new Error("Task name is required");
      }

      if (!validateAssignedTo()) {
        throw new Error("Invalid email or not a project member");
      }

      dispatch(setLoading(true));

      // Call uploadImage function here to upload images before creating the task
      await uploadImage();

      const response = await CreateTask({
        taskName,
        description,
        project: project._id,
        assignedTo,
        assignedBy: user._id,
      });

      if (response.success) {
        AddNotification({
          title: `You have been assigned a new task "${taskName}" in ${project.name}`,
          user: assignedTo,
          onClick: `/task/detail/${projectId}/${response.data._id}`, // Update onClick URL
          description: description,
          taskName: taskName,
        });

        navigate(`/task/detail/${projectId}/${response.data._id}`);

        reloadData();
        toast.success(response.message);

        handleClose();
      } else {
        toast.error(response.message);
      }

      dispatch(setLoading(false));
    } catch (error) {
      console.error("Error:", error);
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  return (
    <Modal
      title="Add Task"
      visible={showModal}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()}>
          Save Changes
        </Button>,
      ]}
    >
      <Form
        form={form}
        onFinish={onFinish}
        labelCol={{ span: 24 }} // Set labelCol to occupy the full width
      >
        <>
          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Task Name</span>}
                name="taskName"
                className="form-col"
                rules={[{ required: true, message: "Please enter task name!" }]}
              >
                <Input placeholder="Task Name" style={{ width: "170px" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Assign To"
                name="assignedTo"
                rules={[
                  { required: true, message: "Please select a user!" },
                  {
                    validator: (_, value) =>
                      validateAssignedTo()
                        ? Promise.resolve()
                        : Promise.reject(
                            "Invalid user or not a project member with owner, admin, or employee role"
                          ),
                  },
                ]}
              >
                <Select
                  placeholder="Assign to"
                  onChange={(value) => setAssignedToId(value)} // Set the _id of the selected user
                >
                  {projectMembers?.map((member) => (
                    <Option key={member.user._id} value={member.user._id}>
                      {`${member.user.firstName} ${member.user.lastName}`}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Task Status</span>}
                name="status"
                className="form-col"
              >
                <Select
                  style={{ width: "170px" }}
                  placeholder="Select a task status"
                >
                  <Option value="Pending">Pending</Option>
                  <Option value="Following up">Following up</Option>
                  <Option value="In progress">In progress</Option>
                  <Option value="Ticket Created">Task Cancelled</Option>
                  <Option value="Closed Ticket">Task Completed</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label={
                  <span style={{ fontSize: "12px" }}>Task Description</span>
                }
                name="description"
                rules={[
                  {
                    required: true,
                    message: "Please enter task description!",
                  },
                  ...getAntdFormInputRules,
                ]}
              >
                <Input.TextArea rows={4} placeholder="Enter your text here" />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={16}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Attachments</span>}
              >
                <div>
                  {images.map((image) => {
                    return (
                      <span key={image}>
                        <img
                          src={image}
                          alt="Selected"
                          style={{ maxWidth: "50%", marginTop: "10px" }}
                        />
                        <DeleteOutlined onClick={() => deleteImage(image)} />
                      </span>
                    );
                  })}
                </div>
                <Upload
                  showUploadList={true}
                  beforeUpload={() => false}
                  onChange={(info) => {
                    setFile(info.file);
                  }}
                >
                  <Button icon={<PlusOutlined />} onClick={uploadImage} />
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </>
      </Form>
    </Modal>
  );
};

export default AddTaskModal;
