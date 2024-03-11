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

const EditContactModal = ({ showModal, handleClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [form] = Form.useForm();
  const [selectedImage, setSelectedImage] = useState(null);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleImageChange = (info) => {
    if (info.file.status === "done") {
      setSelectedImage(info.file.originFileObj);
    } else if (info.file.status === "error") {
      message.error("Image upload failed.");
    }
  };

  const onFinish = (values) => {
    // Implement your logic to handle form submission
    console.log("Form values:", values);
  };

  return (
    <Modal
      title="Edit Contact"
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
                  label={<span style={{ fontSize: "12px" }}>First Name</span>}
                  name="contactName"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter first name" },
                  ]}
                >
                  <Input style={{ width: "170px" }} />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Last Name</span>}
                  name="contactName"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter last name" },
                  ]}
                >
                  <Input style={{ width: "170px" }} />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Source</span>}
                  name="contact"
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Please select contact source!",
                    },
                  ]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Contact source"
                      onChange={handleNext}
                      options={[
                        { value: "Internal Sales", label: "Internal Sales" },
                        { value: "Facebook", label: "Facebook" },
                        { value: "Instagram", label: "Instagram" },
                        { value: "X App", label: "X App" },
                        { value: "Website", label: "Website" },
                      ]}
                    />
                  </Space>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Gender</span>}
                  name="gender"
                  className="form-col"
                  rules={[{ required: true, message: "Please select gender" }]}
                >
                  <Space wrap>
                    <Select
                      style={{ width: "170px" }}
                      placeholder="Gender"
                      onChange={handleNext}
                      options={[
                        { value: "Male", label: "Male" },
                        { value: "Female", label: "Female" },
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
                  label={
                    <span style={{ fontSize: "12px" }}>Customer Email</span>
                  }
                  name="customerEmail"
                  className="form-col"
                  rules={[
                    {
                      type: "email",
                      message: "Please enter a valid email address!",
                    },
                    {
                      required: true,
                      message: "Please enter customer email!",
                    },
                  ]}
                >
                  <Input
                    type="email"
                    placeholder="Email"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Phone number</span>}
                  name="PhoneNumber"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter phone number!" },
                  ]}
                >
                  <Input
                    placeholder="Phone Number"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>State</span>}
                  name={["address", "State"]}
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "State is required",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select State"
                    style={{
                      width: "170px",
                    }}
                  >
                    <Option value="Lagos">Lagos</Option>
                    <Option value="Abuja">Abuja</Option>
                    <Option value="Uyo">Uyo</Option>
                  </Select>
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Address</span>}
                  name={["address", "street"]}
                  className="form-col"
                  rules={[
                    {
                      required: true,
                      message: "Street is required",
                    },
                  ]}
                >
                  <Input
                    style={{
                      width: "170px",
                    }}
                    placeholder="Input street"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Form.Item label="Upload Image">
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

export default EditContactModal;
