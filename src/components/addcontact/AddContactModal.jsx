import React, { useState } from "react";
import { Modal, Form, Input, Select, Button, Upload, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";


const { Option } = Select;

const AddContactModal = ({ showModal, handleClose }) => {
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
      title="Add Contact"
      visible={showModal}
      onCancel={handleClose}
      footer={null}
    >
      <Form
        form={form}
        onFinish={onFinish}
        className={`form-step-${currentStep}`}
      >
        {currentStep === 1 && (
          <>
            <Form.Item name="firstName" label="First Name">
              <Input />
            </Form.Item>
            <Form.Item name="middleName" label="Middle Name">
              <Input />
            </Form.Item>
            {/* ... other form fields */}
            <Button type="primary" onClick={handleNext}>
              Next
            </Button>
          </>
        )}
        {currentStep === 2 && (
          <>
            <Form.Item name="email" label="Email">
              <Input />
            </Form.Item>
            <Form.Item name="phoneNumber" label="Phone Number">
              <Input />
            </Form.Item>
            {/* ... other form fields */}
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
            <div>
              <Button type="default" onClick={handlePrev}>
                Previous
              </Button>
              <Button type="primary" htmlType="submit">
                Save Changes
              </Button>
            </div>
          </>
        )}
      </Form>
    </Modal>
  );
};

export default AddContactModal;
