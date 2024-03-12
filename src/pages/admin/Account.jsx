import React, { useState } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { Modal, Card } from "antd";
import AccountCard from "../../components/user/AccountCard";
import Sidebar from "../../components/user/Sidebar";

const Account = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const showModal = () => {
    setModalVisible(true);
  };

  const handleOk = () => {
    setModalVisible(false);
  };

  const handleCancel = () => {
    setModalVisible(false);
  };

  return (
    <>
      <div className="container">
        <div className="row">
        <main className="col-md px-md-4">
            <h2 className="mt-5">My Account</h2>
            <AccountCard />
            <div className="col">
              <Card
                className="card"
                hoverable
                onClick={showModal}
                style={{ width: "100%", textAlign: "center", marginTop: "40px" }}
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
              open={modalVisible}
              onOk={handleOk}
              onCancel={handleCancel}
            >
              <p>Modal Content goes here.</p>
            </Modal>
          </main>
        </div>
      </div>
    </>
  );
};

export default Account;
