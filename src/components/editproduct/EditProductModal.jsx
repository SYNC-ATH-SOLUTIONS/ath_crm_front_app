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

const EditProductModal = ({ showModal, handleClose }) => {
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
      title="Edit Product"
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
                  label={<span style={{ fontSize: "12px" }}>Product Name</span>}
                  name="name"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter product name!" },
                  ]}
                >
                  <Input
                    placeholder="product Name"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Category</span>}
                  name="category"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter category!" },
                  ]}
                >
                  <Input placeholder="Category" style={{ width: "170px" }} />
                </Form.Item>
              </Col>
            </Row>

            <Row>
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

              <Col span={12}>
                <Form.Item
                  label={<span style={{ fontSize: "12px" }}>Quantity</span>}
                  name="Quantity"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter quantity!" },
                  ]}
                >
                  <Input
                    placeholder="Product quantity"
                    style={{ width: "170px" }}
                  />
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
                  label={<span style={{ fontSize: "12px" }}>Price</span>}
                  name="price"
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
                  label={<span style={{ fontSize: "12px" }}>Product Size</span>}
                  name="size"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter product size!" },
                  ]}
                >
                  <Input
                    placeholder="Product size"
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Product Color</span>
                  }
                  name="color"
                  className="form-col"
                  rules={[
                    { required: true, message: "Please enter product color!" },
                  ]}
                >
                  <Input
                    placeholder="Product color"
                    style={{ width: "170px" }}
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>Product Discount</span>
                  }
                  name="discount"
                  className="form-col"
                >
                  <InputNumber
                    defaultValue={0}
                    min={0}
                    max={100}
                    formatter={(value) => `${value}%`}
                    parser={(value) => value.replace("%", "")}
                    onFinish={onFinish}
                    style={{ width: "170px" }}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  label={
                    <span style={{ fontSize: "12px" }}>
                      Product Description
                    </span>
                  }
                  name="description"
                  rules={[
                    {
                      required: true,
                      message: "Please enter product description",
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
                    <span style={{ fontSize: "12px" }}>Product Image</span>
                  }
                >
                  <Upload
                    showUploadList={true}
                    beforeUpload={() => true}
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

export default EditProductModal;
