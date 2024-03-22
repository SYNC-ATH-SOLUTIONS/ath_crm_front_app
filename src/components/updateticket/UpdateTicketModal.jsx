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

const UpdateTicketkModal = ({ showModal, handleClose }) => {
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
      title="Update Ticket"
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
                  label={<span style={{ fontSize: "12px" }}>Ticket ID</span>}
                  name="taskId"
                  className="form-col"
                >
                  <Input
                    type="text"
                    placeholder="Ticket ID"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Customer Name</span>}
                  name="name"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter customer name!" },
                  ]}
                >
                  <Input placeholder="Customer Name" style={{ width: "170px" }} />
                </Form.Item>
              </Col>
            </Row>

            <Row>
            <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Ticket Subject</span>}
                  name="subject"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter ticket subject!" },
                  ]}
                >
                  <Input placeholder="Ticket subject" style={{ width: "170px" }} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Ticket source</span>}
                  name="source"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select ticket source!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select Task Type"
                      onChange={handleChange}
                      options={[
                        { value: "Facebook", label: "Facebook" },
                        { value: "X", label: "X" },
                        {
                          value: "Instagram",
                          label: "Instagram",
                        },
                        { value: "Thread", label: "Thread" },
                        { value: "TikTok", label: "TikTok" },
                        { value: "Website", label: "Website" },
                        { value: "WhatsApp", label: "WhatsApp" },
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
                  label={<span style={{ fontSize: "12px" }}>Ticket Status</span>}
                  name="status"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select a task status!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select a ticket status"
                      onChange={handleNext}
                      options={[
                        { value: "Open", label: "Open" },
                        { value: "Inview", label: "Inview" },
                        { value: "Close", label: "Close" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Ticket Description</span>
                  }
                  name="description"
                  rules={[
                    {
                      required: true,
                      message: "Please enter ticket description",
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

export default UpdateTicketkModal;
