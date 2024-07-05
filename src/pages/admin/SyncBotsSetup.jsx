import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  message,
  Card,
  Row,
  Col,
  Divider,
  Upload,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import Sidebar from "../../components/user/Sidebar";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setupChatbotFlow, getChatbotFlow } from "../../apicalls/chatbot";
import { GetProjectById } from "../../apicalls/projects";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import EmbeddedChatbot from "../../components/syncbot/EmbeddedChatbot";

const { Option } = Select;

const SyncBotsSetup = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const [flow, setFlow] = useState([]);
  const { buttonLoading } = useSelector((state) => state.loaders);
  const [projectMembers, setProjectMembers] = useState(null);
  const { user } = useSelector((state) => state.users) || {};
  const [assignedToId, setAssignedToId] = useState(null);
  const [project, setProject] = useState(null);
  const [showEmbedCode, setShowEmbedCode] = useState(false); // State to control showing embed code

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setLoading(true));
        const projectResponse = await GetProjectById(projectId);
        if (projectResponse.success) {
          setProject(projectResponse.data);
          setProjectMembers(projectResponse.data.members);
        } else {
          throw new Error(projectResponse.message);
        }

        const chatbotFlowResponse = await getChatbotFlow(projectId);
        console.log("Chatbot Flow Response:", chatbotFlowResponse); // Log response for debugging
        if (chatbotFlowResponse.success) {
          if (Array.isArray(chatbotFlowResponse.flow)) {
            setFlow(chatbotFlowResponse.flow);
          } else {
            throw new Error("Flow data is missing in the response");
          }
        } else {
          throw new Error(chatbotFlowResponse.message);
        }

        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error(error.message);
      }
    };
    fetchData();
  }, [dispatch, projectId]);

  const addStep = () => {
    setFlow([...flow, { question: "", response: "", field: "", type: "text" }]);
  };

  const handleChange = (index, key, value) => {
    const newFlow = [...flow];
    newFlow[index][key] = value;
    setFlow(newFlow);
  };

  const handleSubmit = async () => {
    try {
      dispatch(setLoading(true));
      const response = await setupChatbotFlow({ projectId, flow });
      dispatch(setLoading(false));
      if (response.success) {
        message.success("Chatbot flow set up successfully");
        setShowEmbedCode(true); // Show embed code snippet on success
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(setLoading(false));
      message.error(error.message);
    }
  };

  return (
    <>
      <div className="container-fluid">
        <Row gutter={16}>
          <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar projectId={projectId} />
          </div>
          <Col xs={10} md={10}>
            <Card
              title="SyncBots Setup"
              className="border-warning shadow"
              style={{ maxWidth: "800px", marginTop: "60px" }}
            >
              <Form form={form} onFinish={handleSubmit} layout="vertical">
                {flow.map((step, index) => (
                  <div key={index}>
                    <Divider>Step {index + 1}</Divider>
                    <Form.Item label={`Question ${index + 1}`}>
                      <Input
                        value={step.question}
                        onChange={(e) =>
                          handleChange(index, "question", e.target.value)
                        }
                      />
                    </Form.Item>
                    <Form.Item label={`Response ${index + 1}`}>
                      <Input
                        value={step.response}
                        onChange={(e) =>
                          handleChange(index, "response", e.target.value)
                        }
                      />
                    </Form.Item>
                    <Form.Item label={`Field ${index + 1}`}>
                      <Select
                        value={step.field}
                        onChange={(value) => handleChange(index, "field", value)}
                      >
                        <Option value="name">Name</Option>
                        <Option value="email">Email</Option>
                        <Option value="subject">Subject</Option>
                        <Option value="phoneNumber">Phone Number</Option>
                        <Option value="text">Text</Option>
                        <Option value="image">Image</Option>
                        <Option value="">None</Option>
                      </Select>
                    </Form.Item>
                    {step.field === "image" && (
                      <Form.Item label="Upload Image">
                        <Upload
                          beforeUpload={(file) => {
                            handleChange(
                              index,
                              "response",
                              URL.createObjectURL(file)
                            );
                            return false; // Prevent automatic upload
                          }}
                          fileList={[]}
                        >
                          <Button icon={<UploadOutlined />}>Select Image</Button>
                        </Upload>
                      </Form.Item>
                    )}
                  </div>
                ))}
                <Form.Item>
                  <Button
                    type="dashed"
                    onClick={addStep}
                    block
                    icon={<PlusOutlined />}
                  >
                    Add Step
                  </Button>
                </Form.Item>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={buttonLoading}
                    block
                  >
                    Save Chatbot Flow
                  </Button>
                </Form.Item>
              </Form>

              {/* Display embed code snippet if showEmbedCode is true */}
              {showEmbedCode && (
                <div
                  style={{
                    marginTop: "20px",
                    border: "1px dashed #ccc",
                    padding: "10px",
                  }}
                >
                  <h3>Embed this code snippet in your website:</h3>
                  <pre>
                    <code>
                      {`<script>
  document.addEventListener("DOMContentLoaded", function () {
    const projectId = '${projectId}'; 
    ReactDOM.render(
      React.createElement(EmbeddedChatbot, { projectId }),
      document.getElementById('embedded-chatbot')
    );
  });
</script>`}
                    </code>
                  </pre>
                </div>
              )}
            </Card>
          </Col>
          <Col xs={24} md={10}>
            <Card title="Preview" className="border-warning shadow" style={{ maxWidth: "400px", marginTop: "60px", marginLeft: "150px" }}>
              <div id="embedded-chatbot">
                <EmbeddedChatbot projectId={projectId} flow={flow} />
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default SyncBotsSetup;
