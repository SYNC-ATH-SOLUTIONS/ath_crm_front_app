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
  InputNumber,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Option } = Select;

const EditDealModal = ({ showModal, handleClose }) => {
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
      title="Edit Deal"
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
                  label={<span style={{ fontSize: "12px" }}>Deal ID</span>}
                  name="dealId"
                  className="form-col"
                >
                  <Input
                    type="text"
                    placeholder="Deal ID"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Deal Name</span>}
                  name="name"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter deal name!" },
                  ]}
                >
                  <Input placeholder="Deal Name" style={{ width: "170px" }} />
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
                  label={
                    <span style={{ fontSize: "12px" }}>Product/Services</span>
                  }
                  name="productServices"
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Please select a product or service!",
                    },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select Product/Service"
                      onChange={handleChange}
                      options={[
                        { value: "Product A", label: "Product A" },
                        { value: "Product B", label: "Product B" },
                        { value: "Service A", label: "Service A" },
                        { value: "Service B", label: "Service B" },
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
                      placeholder="Asign Deal"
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
                  label={<span style={{ fontSize: "12px" }}>Amount Paid</span>}
                  name="dealId"
                  className="form-col"
                >
                  <InputNumber
                    defaultValue={1000}
                    formatter={(value) =>
                      `₦ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                    onChange={onFinish}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Payment Type</span>}
                  name="payment"
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Please select a payment type!",
                    },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select a payment type" 
                      onChange={handleNext}
                      options={[
                        { value: "Full Payment", label: "Full Payment" },
                        { value: "Upfront Payment", label: "Upfront Payment" },
                        { value: "Free", label: "Free" },
                        { value: "Monthly Payment", label: "Monthly Payment" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>
            </Row>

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
                  label={<span style={{ fontSize: "12px" }}>Deal Status</span>}
                  name="status"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please select a deal status!" },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select a deal status"
                      onChange={handleNext}
                      options={[
                        { value: "Following up", label: "Following up" },
                        { value: "Pending", label: "Pending" },
                        { value: "In progress", label: "In progress" },
                        { value: "Deal Canceled", label: "Deal Cancled" },
                        { value: "Deal Completed", label: "Deal Completed" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Deal Description</span>
                  }
                  name="description"
                  rules={[
                    {
                      required: true,
                      message: "Please enter deal description",
                    },
                  ]}
                >
                  <Input.TextArea rows={4} placeholder="Enter your text here" />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Deal Pipe Line</span>
                  }
                  name="pipeLine"
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Please select deal pipeline stage",
                    },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Select Pipeline Stage"
                      onChange={handleNext}
                      options={[
                        { value: "Lead", label: "Lead" },
                        { value: "Follow Up", label: "Follow Up" },
                        { value: "KYC", label: "KYC" },
                        { value: "Paid", label: "Paid" },
                        { value: "Delivery", label: "Delivery" },
                        { value: "Installation", label: "Installation" },
                        { value: "Onboarding", label: "Onboarding" },
                        {
                          value: "Customer Success",
                          label: "Customer Success",
                        },
                        { value: "Deal Closed", label: "Deal Closed" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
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
              </Col>
            </Row>

            <Row className="mt-5">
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

export default EditDealModal;
