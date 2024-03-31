import React, { useEffect } from 'react';
import { Modal, message } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import { SetNotifications } from '../../redux/usersSlice';
import { MarkNotificationAsRead, DeleteAllNotifications } from '../../apicalls/notifications';
import { setLoading } from '../../redux/loadersSlice';

const NotificationsModal = ({ showNotifications, setShowNotifications, navigate }) => {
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
      width={1000}
      // Adjust any other modal configurations as needed
    >
      <div className="flex flex-col gap-5 mt-5">
        {notifications.length > 0 ? (
          <div className="flex justify-end">
            <span
              className="text-[15px] underline cursor-pointer"
              onClick={deleteAllNotifications}
            >
              Delete All
            </span>
          </div>
        ) : (
          <div className="flex justify-center">
            <span className="text-[15px]">No Notifications</span>
          </div>
        )}
        {notifications.map(notification => (
          <div
            key={notification.id}
            className="flex justify-between items-end border border-solid p-2 rounded cursor-pointer"
            onClick={() => {
              setShowNotifications(false);
              navigate(notification.onClick);
            }}
          >
            <div className="flex flex-col">
              <span className="text-md font-semibold text-gray-700">
                {notification.title}
              </span>
              <span className="text-sm">{notification.description}</span>
            </div>
            <div>
              <span className="text-sm">
                {moment(notification.createdAt).fromNow()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default NotificationsModal;
