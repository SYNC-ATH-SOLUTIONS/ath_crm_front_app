import React, { useState } from "react";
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
import {UpdateTask, UploadImage } from "../../apicalls/task";
import { getAntdFormInputRules } from "../../utils/helpers";
import { useParams } from "react-router-dom";
import { AddNotification } from "../../apicalls/notifications";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

const { Option } = Select;

const EditTaskModal = ({ showModal, handleClose, reloadData, task, }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(null);
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const dispatch = useDispatch();
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState(null);
  const [assignedToId, setAssignedToId] = useState(null);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleChange = (value) => {
    console.log(`Selected: ${value}`);
  };

  const onFinish = (values) => {
    // Implement your logic to handle form submission
    console.log("Form values:", values);
  };

  const uploadImage = async () => {
    try {
      if (!project) {
        throw new Error("Project data is not available");
      }
      dispatch(setLoading(true));
      const formData = new FormData();
      formData.append("file", file);
      formData.append("taskId", task._id);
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

  const deleteImage = async (image) => {
    try {
      if (!project) {
        throw new Error("Project data is not available");
      }
      dispatch(setLoading(true));
      const attachments = images.filter((img) => img !== image);
      // UpdateTask function needs to be implemented in apicalls/task.js
      // const response = await UpdateTask({
      //   ...task,
      //   attachments,
      // });
      const response = { success: true, message: "Image deleted successfully" };
      if (response.success) {
        message.success(response.message);
        setImages(attachments);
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
              disabled={!task}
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
                <Button
                  icon={<PlusOutlined />}
                  onClick={uploadImage}
                  disabled={!file}
                />
              </Upload>
            </Form.Item>
          </Col>
        </Row>
      </>
    </Form>
  </Modal>
  );
};

export default EditTaskModal;
