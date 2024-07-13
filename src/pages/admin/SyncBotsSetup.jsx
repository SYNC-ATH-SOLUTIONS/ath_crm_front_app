import React, { useState, useEffect } from "react";
import { Button, Popover, Row } from "antd";
import Sidebar from "../../components/user/Sidebar";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import { GetProjectById } from "../../apicalls/projects";
import "./admin.css";
import {
  PlusOutlined,
  UserAddOutlined,
  EyeOutlined,
  FilterOutlined,
  ExportOutlined,
  ToolOutlined,
} from "@ant-design/icons";

import config from "../../components/syncbot/config";
import MessageParser from "../../components/syncbot/MessageParser";
import ActionProvider from "../../components/syncbot/ActionProvider";
import Chatbot from "react-chatbot-kit";
import { ReloadOutlined } from "@ant-design/icons";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useEdgesState,
  useNodesState,
} from "reactflow";
import { useMediaQuery } from "react-responsive";
import SyncBotsDrawer from "../../components/syncbot/SyncBotsDrawer";

const initialNodes = [
  {
    id: "1",
    type: "input",
    data: { label: "Card 1" },
    position: { x: 250, y: 5 },
  },
  {
    id: "2",
    type: "default",
    data: { label: "Card 2" },
    position: { x: 100, y: 100 },
  },
  {
    id: "3",
    type: "default",
    data: { label: "Card 3" },
    position: { x: 400, y: 100 },
  },
];

const initialEdges = [];

const SyncBotsSetup = () => {
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const [projectMembers, setProjectMembers] = useState(null);
  const [project, setProject] = useState(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [showChatbotDrawer, setShowChatbotDrawer] = useState(false);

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

  // Define breakpoints
  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 820px)" });
  const isMobile = useMediaQuery({ query: "(max-width: 576px)" });

  const getButtonStyle = () => {
    if (isMobile) {
      return { marginRight: "8px" };
    } else if (isTabletOrMobile) {
      return { marginRight: "16px" };
    } else {
      return { marginRight: "60px" };
    }
  };

  const getAdditionalButtonStyle = () => {
    if (isMobile) {
      return { marginLeft: "8px" };
    } else if (isTabletOrMobile) {
      return { marginLeft: "16px" };
    } else {
      return { marginLeft: "60px" };
    }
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

  const onConnect = (params) => setEdges((eds) => addEdge(params, eds));

  const onNodesDelete = (nodesToDelete) => {
    setNodes((nds) =>
      nds.filter((node) => !nodesToDelete.find((n) => n.id === node.id))
    );
  };

  const onEdgesDelete = (edgesToDelete) => {
    setEdges((eds) =>
      eds.filter((edge) => !edgesToDelete.find((e) => e.id === edge.id))
    );
  };

  const onNodeDoubleClick = (_, node) => {
    setNodes((nds) => nds.filter((n) => n.id !== node.id));
    setEdges((eds) =>
      eds.filter((e) => e.source !== node.id && e.target !== node.id)
    );
  };

  const onEdgeDoubleClick = (_, edge) => {
    setEdges((eds) => eds.filter((e) => e.id !== edge.id));
  };

  const handleShowChatbotDrawer = () => setShowChatbotDrawer(true);
  const handleCloseChatbotDrawer = () => setShowChatbotDrawer(false);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
        </div>
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">SYNC BOTS</h1>
            <div className="btn-toolbar mb-2 mb-md-0">
              <div className="btn-group me-3">
                <Popover title="Chatbot Settings">
                  <Button
                    className="topbar-button-ath-color"
                    style={getAdditionalButtonStyle()}
                    onClick={handleShowChatbotDrawer}
                    icon={<ToolOutlined />}
                 
                  />
                </Popover>

                <Popover title="Export File">
                  <Button
                    className="topbar-button-ath-color"
                    style={getAdditionalButtonStyle()}
                    icon={<ExportOutlined />}
                    disabled
                  />
                </Popover>
              </div>
            </div>
          </div>

          
            <div className="flow-container">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodesDelete={onNodesDelete}
                onEdgesDelete={onEdgesDelete}
                onNodeDoubleClick={onNodeDoubleClick}
                onEdgeDoubleClick={onEdgeDoubleClick}
                fitView
                style={{ width: "100%", height: "100%" }}
              >
                <Background />
                <Controls />
                <MiniMap />
              </ReactFlow>
            </div>
   

          <div className="chatbot-container">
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
        </main>
      </div>

      <SyncBotsDrawer
        open={showChatbotDrawer}
        onClose={handleCloseChatbotDrawer}
        // reloadData={reloadData}
      />
    </div>
  );
};

export default SyncBotsSetup;
