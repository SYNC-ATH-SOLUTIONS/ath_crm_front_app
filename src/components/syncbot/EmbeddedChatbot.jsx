import React, { useState, useEffect } from "react";
import { Card, Input, Button, message } from "antd";
import PropTypes from "prop-types";
import { CreateLead } from "../../apicalls/lead";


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

  const handleSend = async () => {
    console.log("Handling user input and sending message...");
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
        console.log("Bot response sent:", nextStep.question);
      }, 1000);
    }
  
    // Check if all required fields are collected
    if (
      nextStep &&
      (nextStep.field === "name" ||
        nextStep.field === "email" ||
        nextStep.field === "phoneNumber" ||
        nextStep.field === "subject") &&
      inputValue.trim() !== ""
    ) {
      try {
        // Attempt lead creation only when all required fields are present
        const leadData = {
          leadCustomerName:
            nextStep.field === "name" ? inputValue : undefined,
          leadEmail: nextStep.field === "email" ? inputValue : undefined,
          leadPhoneNumber:
            nextStep.field === "phoneNumber" ? inputValue : undefined,
          leadSubject: nextStep.field === "subject" ? inputValue : undefined,
        };
  
        // Check if all required fields are present before creating the lead
        const requiredFieldsPresent =
          leadData.leadCustomerName &&
          leadData.leadEmail &&
          leadData.leadPhoneNumber &&
          leadData.leadSubject;
  
        if (requiredFieldsPresent) {
          console.log("Creating lead with data:", leadData);
          const leadResponse = await CreateLead(leadData);
          if (leadResponse.success) {
            console.log("Lead created successfully:", leadResponse);
            message.success(
              "Lead created successfully based on chatbot interaction"
            );
          } else {
            throw new Error(leadResponse.message);
          }
        }
      } catch (error) {
        console.error("Failed to create lead:", error.message);
        message.error("Failed to create lead: " + error.message);
      }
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

EmbeddedChatbot.propTypes = {
  projectId: PropTypes.string.isRequired,
  flow: PropTypes.array.isRequired,
};

export default EmbeddedChatbot;
