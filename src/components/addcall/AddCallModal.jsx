import React, { useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  DatePicker,
  TimePicker,
  Space,
  Row,
  Col,
} from "antd";
import "./addcall.css";

const { Option } = Select;

const AddCallModal = ({ showModal, handleClose }) => {
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep(currentStep - 1);
  };

  const onFinish = (values) => {
    // Implement your logic to handle form submission
    console.log("Form values:", values);
  };

  const handleChange = (value) => {
    console.log(`Selected: ${value}`);
  };

  return (
    <div>
      {/* Modal */}
      <Modal
        title="Log Call"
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
          {/* Step 1 of the form */}
          {currentStep === 1 && (
            <>
              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Contact Name</span>
                    }
                    name="contactName"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please choose a contact!" },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "100%" }}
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
                    label={<span style={{ fontSize: "12px" }}>Call Type</span>}
                    name="callType"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please select call type!" },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "100%" }}
                        placeholder="Select Call Type"
                        onChange={handleChange}
                        options={[
                          { value: "Inbound", label: "Inbound" },
                          { value: "Outbound calls", label: "Outbound calls" },
                          { value: "Missed calls", label: "Missed calls" },
                        ]}
                      />
                    </Space>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Call Outcome</span>
                    }
                    name="callOutcome"
                    className="form-col"
                    rules={[
                      {
                        required: true,
                        message: "Please select call outcome!",
                      },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "100%" }}
                        placeholder="Select Call Outcome"
                        onChange={handleChange}
                        options={[
                          { value: "Not Reachable", label: "Not Reachable" },
                          { value: "Cal Back", label: "Cal Back" },
                          { value: "Call Drop", label: "Call Drop" },
                          { value: "Canceled", label: "Canceled" },
                          { value: "Bad Network", label: "Bad Network" },
                        ]}
                      />
                    </Space>
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={<span style={{ fontSize: "12px" }}>Call Owner</span>}
                    name="callOwner"
                    className="form-col"
                  >
                    <Input type="text" placeholder="Call Owner" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Select Date</span>
                    }
                    name="selectDate"
                    className="form-col"
                  >
                    <DatePicker style={{ width: "100%" }} />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Time Of Call</span>
                    }
                    name="timeOfCall"
                    className="form-col"
                  >
                    <TimePicker style={{ width: "100%" }} />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Form.Item className="form-col">
                    <Button type="primary" onClick={handleNext}>
                      Next
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </>
          )}

          {/* Step 2 of the form */}
          {currentStep === 2 && (
            <>
              <Row gutter={[16, 16]}>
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
                    <Input type="email" placeholder="Email" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Phone number</span>
                    }
                    name="PhoneNumber"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please enter phone number!" },
                    ]}
                  >
                    <Input placeholder="Phone Number" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>
                        Call Duration (Minutes)
                      </span>
                    }
                    name="callDurationMinutes"
                    className="form-col"
                  >
                    <Input />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>
                        Call Duration (Seconds)
                      </span>
                    }
                    name="callDurationSeconds"
                    className="form-col"
                  >
                    <Input />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>
                        Finish Call Logging
                      </span>
                    }
                    name="finishCallLogging"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please select call status!" },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "100%" }}
                        placeholder="Call Status"
                        onChange={handleChange}
                        options={[
                          { value: "Following up", label: "Following up" },
                          { value: "Pending", label: "Pending" },
                          { value: "In progress", label: "In progress" },
                          { value: "Ticket Created", label: "Ticket Created" },
                          { value: "Closed Ticket", label: "Closed Ticket" },
                        ]}
                      />
                    </Space>
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Assign Task</span>
                    }
                    name="assignTask"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please select assign task!" },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "100%" }}
                        placeholder="Assign Task"
                        onChange={handleChange}
                        options={[
                          { value: "Following up", label: "Following up" },
                          { value: "Pending", label: "Pending" },
                          { value: "In progress", label: "In progress" },
                          { value: "Ticket Created", label: "Ticket Created" },
                          { value: "Closed Ticket", label: "Closed Ticket" },
                        ]}
                      />
                    </Space>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={[16, 16]}>
                <Col span={12}>
                  <Form.Item className="form-col">
                    <Button type="default" onClick={handlePrev}>
                      Previous
                    </Button>
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item className="form-col">
                    <Button type="primary" onClick={handleNext}>
                      Save changes
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default AddCallModal;
