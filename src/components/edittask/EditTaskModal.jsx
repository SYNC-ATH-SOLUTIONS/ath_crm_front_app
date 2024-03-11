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
import { PlusOutlined } from "@ant-design/icons";

const { Option } = Select;

const EditTaskModal = ({ showModal, handleClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(null);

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

  const handleImageChange = (info) => {
    if (info.file.status === "done") {
      setSelectedImage(info.file.originFileObj);
    } else if (info.file.status === "error") {
      message.error("Image upload failed.");
    }
  };

  return (
    <Modal
      title="Edit Task"
      visible={showModal}
      onCancel={handleClose}
      footer={null}
    >
      <Form
        form={form}
        onFinish={onFinish}
        className={`form-step-${currentStep}`}
        labelCol={{ span: 24 }} // Set labelCol to occupy the full width
      >
        {currentStep === 1 && (
          <>
            <Row>
              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Task ID</span>}
                  name="taskId"
                  className="form-col"
                >
                  <Input
                    type="text"
                    placeholder="Task ID"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Task Name</span>}
                  name="name"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter task name!" },
                  ]}
                >
                  <Input placeholder="Task Name" style={{ width: "170px" }} />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Select Contact</span>
                  }
                  name="contactName"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please choose a contact!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Choose Contact"
                      onChange={handleChange}
                      options={[
                        { value: "Mr A", label: "Mr A" },
                        { value: "Miss B", label: "Miss B" },
                        { value: "Mrs ABC", label: "Mrs ABC" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Task Type</span>}
                  name="taskType"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select call type!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select Task Type"
                      onChange={handleChange}
                      options={[
                        { value: "Message", label: "Message" },
                        { value: "Call", label: "Call" },
                        {
                          value: "Customer feedback",
                          label: "Customer feedback",
                        },
                        { value: "In person", label: "In Person" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Asign To</span>}
                  name="asignTo"
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Please select user!",
                    },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Asign Task"
                      onChange={handleNext}
                      options={[
                        { value: "John", label: "John" },
                        { value: "Mary", label: "Mary" },
                        { value: "Ade", label: "Ade" },
                        { value: "Bimbo", label: "Bimbo" },
                        { value: "Bella", label: "Bella" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Project</span>}
                  name="project"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select a project" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select a project"
                      onChange={handleNext}
                      options={[
                        { value: "Project A", label: "Project A" },
                        { value: "Project B", label: "Project B" },
                        { value: "Project C", label: "Project C" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item className="form-col">
                  <Button type="primary" onClick={handleNext}>
                    Next
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </>
        )}
        {currentStep === 2 && (
          <>
            <Row>
              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Assigned By</span>}
                  name="assignBy"
                  className="form-col"
                >
                  <Input
                    type="text"
                    placeholder="Assigned by"
                    style={{ width: "170px" }}
                  />
                </Form.Item>

                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Task Status</span>}
                  name="status"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select a task status!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select a task status"
                      onChange={handleNext}
                      options={[
                        { value: "Following up", label: "Following up" },
                        { value: "Pending", label: "Pending" },
                        { value: "In progress", label: "In progress" },
                        { value: "Ticket Created", label: "Task Cancled" },
                        { value: "Closed Ticket", label: "Task Completed" },
                      ]}
                    />
                  </Space>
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
                      message: "Please enter task description",
                    },
                  ]}
                >
                  <Input.TextArea rows={4} placeholder="Enter your text here" />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Attachments</span>}
              >
                <Upload
                  showUploadList={false}
                  beforeUpload={() => false}
                  onChange={handleImageChange}
                >
                  <Button icon={<PlusOutlined />} />
                </Upload>
                {selectedImage && (
                  <img
                    src={URL.createObjectURL(selectedImage)}
                    alt="Selected"
                    style={{ maxWidth: "100%", marginTop: "10px" }}
                  />
                )}
              </Form.Item>
            </Row>

            <Row>
              <Col span={12}>
                <Button type="default" onClick={handlePrev}>
                  Previous
                </Button>
              </Col>

              <Col span={12}>
                <Button type="primary" htmlType="submit">
                  Save Changes
                </Button>
              </Col>
            </Row>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default EditTaskModal;
