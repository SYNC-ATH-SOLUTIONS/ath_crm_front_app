import React, { useEffect, useState } from 'react';
import './syncbots.css';
import {
  Modal,
  Form,
  Input,
  Button, 
  Drawer,
  Row,
  Col,
  Card,
  Popover,
  InputNumber,
} from "antd";
import { DeleteOutlined, EyeOutlined, SaveOutlined } from "@ant-design/icons";
import { setLoading, setButtonLoading } from "../../redux/loadersSlice";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { GetProjectById } from '../../apicalls/projects';
import { useParams } from 'react-router-dom';

const SyncBotsDrawer = ({ open, onClose, reloadData }) => {
  const [childrenDrawer, setChildrenDrawer] = useState(false);
  const { projectId } = useParams();
  const [form] = Form.useForm();
  const { user } = useSelector((state) => state.users) || {};
  const { buttonLoading } = useSelector((state) => state.loaders);
  const [pipelines, setPipelines] = useState([]);
  const dispatch = useDispatch();
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState(null);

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


  const showChildrenDrawer = () => {
    setChildrenDrawer(true);
  };

  const onChildrenDrawerClose = () => {
    setChildrenDrawer(false);
  };

  const confirmDelete = async (id) => {
    //
  }


  return (
    <>
     <Drawer
        title="Chatbots settings"
        className="drawer-display shadow-warning"
        width={520}
        closable={true}
        onClose={onClose}
        open={open}
        footer={
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <Popover title={buttonLoading ? "loading" : "Save Pipeline"}>
              <Button
                key="submit"
                onClick={() => form.submit()}
                icon={<SaveOutlined />}
                loading={buttonLoading}
                className="save-button-ath-color"
              />
            </Popover>
            <Popover title="View all pipelines">
              <Button
                type="primary"
                onClick={showChildrenDrawer}
                icon={<EyeOutlined />}
                className="save-button-ath-color"
              />
            </Popover>
          </div>
        }
      >
        <Form>


        </Form>


        <Drawer
          title="Chatbot components"
          width={320}
          closable={true}
          onClose={onChildrenDrawerClose}
          open={childrenDrawer}
        >
 </Drawer>
      </Drawer>
     
    </>
  );
};

export default SyncBotsDrawer;
