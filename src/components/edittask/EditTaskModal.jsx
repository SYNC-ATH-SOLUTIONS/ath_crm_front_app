import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Upload,
  Space,
  Row,
  Col,
} from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { UpdateTask } from "../../apicalls/task";
import { getAntdFormInputRules } from "../../utils/helpers";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AddNotification } from "../../apicalls/notifications";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";

const { Option } = Select;

const EditTaskModal = ({
  showModal,
  handleClose,
  reloadData,
  task,
  projectMembers,
  project,
}) => {
  const [form] = Form.useForm();
  const { projectId, taskId } = useParams();
  const { user } = useSelector((state) => state.users);
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const dispatch = useDispatch();
  // const [project, setProject] = useState(null);
  // const [projectMembers, setProjectMembers] = useState(null);
  const [assignedToId, setAssignedToId] = useState(null);

  useEffect(() => {
    if (task) {
      // Set initial values of the form fields when task is available
      form.setFieldsValue({
        taskName: task.taskName,
        assignedTo: task.assignedTo,
        status: task.status,
        description: task.description,
      });
      setImages(task.attachments || []); // Display original images
    }
  }, [task, form]);

  const onFinish = async (values) => {
    try {
      dispatch(setLoading(true));
      const updatedTask = {
        ...task,
        ...values,
        updatedBy: user._id,
      };
      const response = await UpdateTask(updatedTask);
      if (response.success) {
        toast.success(response.message);
        if (project) {
          await AddNotification({
            title: `Task "${task.taskName}" in ${project.name} has been updated by ${task.assignedBy.firstName} ${task.assignedBy.lastName} to ${values.status}`,
            user: task.assignedTo,
            onClick: `/task/detail/${projectId}/${response.data._id}`,
            description: values.description,
            taskName: values.taskName,
          });
        }

        reloadData();
        handleClose(); // Close modal after successful update
      } else {
        throw new Error(response.message);
      }
      dispatch(setLoading(false));
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  const validateAssignedTo = () => {
    if (projectMembers && assignedToId) {
      return projectMembers.some(
        (member) =>
          member.user._id === assignedToId &&
          ["owner", "Admin", "Employee"].includes(member.role)
      );
    }
    return false;
  };

  return (
    <Modal
      title="Edit Task"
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
      <Form form={form} onFinish={onFinish} labelCol={{ span: 24 }}>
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
                  onChange={(value) => setAssignedToId(value)}
                  disabled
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
                  {images.map((image, index) => (
                    <span key={index}>
                      <img
                        src={image}
                        alt="Selected"
                        style={{ maxWidth: "50%", marginTop: "10px" }}
                      />
                      <DeleteOutlined
                        onClick={() =>
                          setImages(images.filter((_, i) => i !== index))
                        }
                      />
                    </span>
                  ))}
                </div>
                <Upload
                  name="files"
                  showUploadList={false}
                  beforeUpload={() => false}
                  onChange={(info) => {
                    const fileList = info.fileList;
                    setFiles(fileList); // Update the files state
                    setImages(
                      fileList.map((file) =>
                        URL.createObjectURL(file.originFileObj)
                      )
                    ); // Use originFileObj for preview URL
                  }}
                  multiple={true}
                >
                  <Button icon={<PlusOutlined />} />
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
