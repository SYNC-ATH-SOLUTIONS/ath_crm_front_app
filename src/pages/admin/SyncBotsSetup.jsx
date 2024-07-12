import React, { useState, useEffect } from "react";
import { Row, Col, Button } from "antd";
import Sidebar from "../../components/user/Sidebar";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import { GetProjectById } from "../../apicalls/projects";

import config from "../../components/syncbot/config";
import MessageParser from "../../components/syncbot/MessageParser";
import ActionProvider from "../../components/syncbot/ActionProvider";
import Chatbot from "react-chatbot-kit";
import { ReloadOutlined } from "@ant-design/icons";
import SyncWidget from "../../components/syncbot/SyncWidget";

const SyncBotsSetup = () => {
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const [projectMembers, setProjectMembers] = useState(null);
  const [project, setProject] = useState(null);

  const saveMessages = (messages, HTMLString) => {
    localStorage.setItem("chat_messages", JSON.stringify(messages));
  };

  const loadMessages = () => {
    const messages = JSON.parse(localStorage.getItem("chat_messages"));
    return messages;
  };

  const resetMessages = () => {
    localStorage.removeItem("chat_messages");
    window.location.reload();
  };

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
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error(error.message);
      }
    };
    fetchData();
  }, [dispatch, projectId]);

  return (
    <div className="container-fluid">
      <Row gutter={16}>
        <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
        </div>
        <Col xs={10} md={10}>
       
        </Col>
        <Col xs={10} md={10}>
        
          <div className="">
            <Chatbot
              config={config}
              messageParser={MessageParser}
              actionProvider={ActionProvider}
              headerText="Sync Bots"
              messageHistory={loadMessages()}
              saveMessages={saveMessages}
              runInitialMessagesWithHistory
              disableScrollToBottom
            
            />
            <ReloadOutlined onClick={resetMessages} />
          </div>
          
        </Col>
      </Row>
    </div>
  );
};

export default SyncBotsSetup;
