import React, { useState, useEffect } from "react";
import { Card, Input, Button } from "antd";

const { TextArea } = Input;

const EmbeddedChatbot = ({ projectId, flow }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    // Initialize the chatbot with the given flow
    if (flow.length > 0) {
      setMessages([{ text: flow[0].question, sender: "bot" }]);
    }
  }, [flow]);

  const handleSend = () => {
    const newMessages = [...messages, { text: inputValue, sender: "user" }];
    setMessages(newMessages);
    setInputValue("");

    // Find the next question based on the flow
    const nextStep = flow[Math.floor(newMessages.length / 2)];
    if (nextStep) {
      setTimeout(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: nextStep.question, sender: "bot" },
        ]);
      }, 1000);
    }
  };

  return (
    <Card
      style={{
        padding: "10px",
        maxHeight: "400px",
        overflow: "hidden",
        borderRadius: "5px",
      }}
    >
      <div
        style={{ maxHeight: "300px", overflowY: "auto", marginBottom: "10px" }}
      >
        {messages.map((message, index) => (
          <div
            key={index}
            style={{ textAlign: message.sender === "bot" ? "left" : "right" }}
          >
            <Card
              style={{
                display: "inline-block",
                borderRadius: "10px",
                backgroundColor:
                  message.sender === "bot" ? "#e6f7ff" : "#bae7ff",
                margin: "5px 0",
              }}
            >
              {message.sender === "bot" && message.text.includes("http") ? (
                <img
                  src={message.text}
                  alt="Uploaded"
                  style={{ maxWidth: "100%" }}
                />
              ) : (
                message.text
              )}
            </Card>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center" }}>
        <TextArea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          autoSize={{ minRows: 1, maxRows: 3 }}
          style={{ width: "80%", marginRight: "10px" }}
        />
        <Button type="primary" onClick={handleSend}>
          Send
        </Button>
      </div>
    </Card>
  );
};

export default EmbeddedChatbot;
