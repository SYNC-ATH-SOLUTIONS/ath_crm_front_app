import React, { useState } from "react";
import Header from "../../components/user/Header";
import Sidebar from "../../components/user/Sidebar";
import { Table as AntTable, Button, Space } from "antd";
import {
  PlusOutlined,
  UserAddOutlined,
  EyeOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import AddCallModal from "../../components/addcall/AddCallModal";
import { NavLink } from "react-router-dom";
const Call = () => {
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const tableData = [
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Inbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Outbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Inbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Missed",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Missed",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Outbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Missed",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Missed",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Outbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Missed",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Inbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Inbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
    [
      "1,001",
      "John",
      "Doe",
      "Web",
      "Admin",
      "Inbound",
      "04:30:11",
      "+234 816 456 7890",
    ],
  ];
  const columns = [
    { title: "#", dataIndex: "0" },
    { title: "First Name", dataIndex: "1" },
    { title: "Last Name", dataIndex: "2" },
    { title: "Source", dataIndex: "3" },
    { title: "Owner", dataIndex: "4" },
    { title: "Call Type", dataIndex: "5" },
    { title: "Call Duration", dataIndex: "6" },
    { title: "Phone Number", dataIndex: "6" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Space size="middle">
          <Button type="primary" icon={<UserAddOutlined />} />
          <Button type="primary" icon={<PhoneOutlined />} />
          <NavLink to="/call/details">
            <Button type="danger" icon={<EyeOutlined />} />
          </NavLink>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };

  return (
    <div>
      <Header />
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Call Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <PlusOutlined />
                  Log Call
                </Button>
                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                >
                  <i className="bi bi-person-lines-fill"></i>
                  All Contacts
                </Button>
                <div className="btn-group me-2">
                  <Button type="default">Import</Button>
                  <Button type="default">Export</Button>
                </div>
                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1"
                >
                  <i className="bi bi-calendar3"></i>
                  This week
                </Button>
              </div>
            </div>
            <AddCallModal
              showModal={showModal}
              handleClose={handleCloseModal}
            />
            <AddCallModal
              showModal={showModal}
              handleClose={handleCloseModal}
            />

            <h2 className="mt-5">My Call Log</h2>

            <div className="table-responsive">
              <AntTable
                columns={columns}
                dataSource={tableData.map((row, index) => ({
                  ...row,
                  key: index.toString(),
                }))}
                rowSelection={rowSelection}
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Call;
