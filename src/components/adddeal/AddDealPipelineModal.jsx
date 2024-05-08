import React, { useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Upload,
  message,
  Space,
  Row,
  Col,
  InputNumber,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";

const AddDealPipelineModal = ({ showCreatePipelineModal, handleCloseCreatePipelineModal }) => {
  return (
    <Modal
      title="Create Deal Pipeline"
      visible={showCreatePipelineModal}
      onCancel={handleCloseCreatePipelineModal}
      footer={null}
    ></Modal>
  );
};

export default AddDealPipelineModal;
