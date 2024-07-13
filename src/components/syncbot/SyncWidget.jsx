import React, { useState } from 'react';
import { Card, Button, Input, Modal, Form } from 'antd';

const SyncWidget = ({ actions }) => {

 
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSaveLead = () => {
    if (fullName && email && phone) {
      actions.handleNextStep(fullName, email, phone);
      setFullName('');
      setEmail('');
      setPhone('');
    } else {
      alert('Please fill in all fields (Full Name, Email, Phone)');
    }
  };

  const handleCustomizeChatbot = () => {
    actions.handleCustomizeChatbot();
    setIsModalVisible(true);
  };

  const handleOk = () => {
    actions.handleCustomizeChatbot();
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  return (
    <Card style={{ marginTop: 16 }}>
      <Input
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        style={{ marginBottom: '8px' }}
      />
      <Input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ marginBottom: '8px' }}
      />
      <Input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{ marginBottom: '8px' }}
      />
      <Button type="primary" onClick={handleSaveLead} style={{ marginRight: '8px' }}>
        Save Lead
      </Button>
      <Button type="primary" onClick={handleCustomizeChatbot}>
        Customize Chatbot
      </Button>

      <Modal
        title="Customize Chatbot"
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form>
          <Form.Item label="Chatbot Name">
            <Input placeholder="Enter chatbot name" />
          </Form.Item>
          <Form.Item label="Theme Color">
            <Input type="color" />
          </Form.Item>
          {/* Add other customization fields as needed */}
        </Form>
      </Modal>
    </Card>
  );
};

export default SyncWidget;
