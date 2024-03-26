import React, { useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Modal, Card } from "antd";
import AccountCard from "../../components/user/AccountCard";
import ProfileTab from "../../components/user/ProfileTab"; // Import ProfileTab component
import { useSelector } from "react-redux";
import UserProfile from "../../components/user/UserProfile"; // Import UserProfile component

const Account = () => {
  const { user } = useSelector((state) => state.users);
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("account");

  const showModal = () => {
    setModalVisible(true);
  };

  const handleOk = () => {
    setModalVisible(false);
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  return (
    <>
      <div className="container">
        <div className="row">
          <main className="col-md px-md-4">
            <h2 className="mt-5">My Account</h2>
            <ProfileTab activeTab={activeTab} onChange={handleTabChange} />
            {activeTab === "account" ? (
              <>
                <AccountCard />
                <div className="col">
                  <Card
                    className="card"
                    hoverable
                    onClick={showModal}
                    style={{
                      width: "100%",
                      textAlign: "center",
                      marginTop: "40px",
                    }}
                  >
                    <PlusOutlined
                      style={{
                        fontSize: "42px",
                        cursor: "pointer",
                        color: "blue",
                      }}
                    />
                    <p>Create New Project</p>
                  </Card>
                </div>
                {/* Ant Design Modal */}
                <Modal
                  title="Ant Design Modal"
                  visible={modalVisible}
                  onOk={handleOk}
                  onCancel={handleCancel}
                >
                  <p>Modal Content goes here.</p>
                </Modal>
              </>
            ) : (
              <UserProfile />
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default Account;
