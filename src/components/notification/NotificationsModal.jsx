import React, { useEffect } from "react";
import { Modal, message, Button, List, Typography, Space } from "antd";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { SetNotifications } from "../../redux/usersSlice";
import {
  MarkNotificationAsRead,
  DeleteAllNotifications,
} from "../../apicalls/notifications";
import { setLoading } from "../../redux/loadersSlice";
import { DeleteOutlined } from "@ant-design/icons";

const { Text } = Typography;

const NotificationsModal = ({
  showNotifications,
  setShowNotifications,
  navigate,
}) => {
  const { notifications } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  const readNotifications = async () => {
    try {
      const response = await MarkNotificationAsRead();
      if (response.success) {
        dispatch(SetNotifications(response.data));
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      message.error(error.message);
    }
  };

  const deleteAllNotifications = async () => {
    try {
      dispatch(setLoading(true));
      const response = await DeleteAllNotifications();
      dispatch(setLoading(false));
      if (response.success) {
        dispatch(SetNotifications([]));
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(setLoading(false));
      message.error(error.message);
    }
  };

  useEffect(() => {
    if (notifications.length > 0 && showNotifications) {
      readNotifications();
    }
  }, [notifications, showNotifications]);

  return (
    <Modal
      title="NOTIFICATIONS"
      visible={showNotifications}
      onCancel={() => setShowNotifications(false)}
      centered
      footer={null}
      width={600} // Adjust the width as needed
    >
      <Space direction="vertical" style={{ width: "100%" }}>
        {notifications.length > 0 ? (
          <Space align="end">
            <Button
              type="text"
              onClick={deleteAllNotifications}
              icon={<DeleteOutlined />}
              danger
            >
              Clear Notifications
            </Button>
          </Space>
        ) : (
          <div className="flex text-center">
            <Text className="text-center">No Notifications</Text>
          </div>
        )}
        <List 
          itemLayout="horizontal"
          dataSource={notifications}
          renderItem={(item) => (
            <List.Item
              key={item._id}
              onClick={() => {
                setShowNotifications(false);
                navigate(item.onClick);
                                }}
              className="cursor-pointer"
            >
              <List.Item.Meta
                title={<Text strong>{item.title}</Text>}
                description={item.description}
              />
              <div>
                <Text type="secondary">{moment(item.createdAt).fromNow()}</Text>
              </div>
            </List.Item>
          )}
        /> 
      </Space>
    </Modal>
  );
};

export default NotificationsModal;
