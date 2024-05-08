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

const EditDealPipelineModal = ({ showEditPipelineModal, handleCloseEditPipelineModal }) => {
  return (
    <Modal
      title="Edit Deal Pipeline"
      visible={showEditPipelineModal}
      onCancel={handleCloseEditPipelineModal}
      footer={null}
    ></Modal>
  );
};

export default EditDealPipelineModal;
