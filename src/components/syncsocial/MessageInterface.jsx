import React, { useEffect, useState } from "react";
import { Card, List, Avatar, message } from "antd";
import {
  GetFacebookMessages,
  HandleFacebookWebhook,
} from "../../apicalls/socials";

const MessageInterface = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const response = await GetFacebookMessages();
        if (response.success) {
          setMessages(response.data);
        } else {
          throw new Error(response.message);
        }
      } catch (error) {
        message.error("Failed to fetch messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();

    // Listen for new messages via webhook
    const handleWebhook = async () => {
      const webhookResponse = await HandleFacebookWebhook();
      if (webhookResponse.success) {
        fetchMessages(); // Refresh messages when a webhook event is received
      }
    };

    // Simulate real-time updates
    const interval = setInterval(handleWebhook, 5000);
    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <Card
      title="Facebook Messages"
      loading={loading}
      style={{ maxWidth: 800, margin: "20px auto" }}
    >
      <List
        itemLayout="horizontal"
        dataSource={messages}
        renderItem={(msg) => (
          <List.Item>
            <List.Item.Meta
              avatar={<Avatar src={msg.profilePic} />}
              title={msg.sender}
              description={msg.text}
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

export default MessageInterface;
