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

  const validateTimeFormat = (_, value) => {
    // Validation logic for the time format "HH:mm:ss"
    const regex = /^(?:2[0-3]|[01][0-9]):[0-5][0-9]:[0-5][0-9]$/;
    if (!regex.test(value)) {
      return Promise.reject("Please enter a valid time in the format HH:mm:ss");
    }
    return Promise.resolve();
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
              <Row>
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
                    label={<span style={{ fontSize: "12px" }}>Call Type</span>}
                    name="callType"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please select call type!" },
                    ]}
                  >
                    <Space wrap>
                      <Select
                        style={{ width: "170px" }}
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

              <Row>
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
                      style={{ width: "170px" }}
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
                    <Input style={{ width: "170px" }}  type="text" placeholder="Call Owner" />
                  </Form.Item>
                </Col>
              </Row>

              <Row>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Select Date</span>
                    }
                    name="selectDate"
                    className="form-col"
                  >
                    <DatePicker style={{ width: "170px" }} />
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
                    <TimePicker style={{ width: "170px" }} />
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

          {/* Step 2 of the form */}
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
                    <Input style={{ width: "170px" }} type="email" placeholder="Email" />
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
                    <Input style={{ width: "170px" }} placeholder="Phone Number" />
                  </Form.Item>
                </Col>
              </Row>

              <Row>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Call Start Time</span>
                    }
                    name="callDuration"
                    className="form-col"
                    rules={[
                      {
                        required: true,
                        message: "Please enter call duration!",
                      },
                      { validator: validateTimeFormat },
                    ]}
                  >
                    <Input style={{ width: "170px" }} placeholder="HH:mm:ss" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Call End Time</span>
                    }
                    name="callDuration"
                    className="form-col"
                    rules={[
                      {
                        required: true,
                        message: "Please enter call duration!",
                      },
                      { validator: validateTimeFormat },
                    ]}
                  >
                    <Input style={{ width: "170px" }} placeholder="HH:mm:ss" />
                  </Form.Item>
                </Col>
              </Row>

              <Row>
                <Col span={12}>
                  <Form.Item
                    label={
                      <span style={{ fontSize: "12px" }}>Call Status</span>
                    }
                    name="finishCallLogging"
                    className="form-col"
                    rules={[
                      { required: true, message: "Please select call status!" },
                    ]}
                  >
                    <Space wrap>
                      <Select 
                        style={{ width: "170px" }}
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
                        style={{ width: "170px" }}
                        placeholder="Assign Task"
                        onChange={handleChange}
                        options={[
                          { value: "Team Member A", label: "Team Member A" },
                          { value: "Team Member B", label: "Team Member B" },
                          { value: "Team Member C", label: "Team Member C" },
                          { value: "Team Member D", label: "Team Member D" },
                          { value: "Team Member E", label: "Team Member E" },
                        ]}
                      />
                    </Space>
                  </Form.Item>
                </Col>
              </Row>

              <Row>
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
