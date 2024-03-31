import React, { useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import { Table as AntTable, Button, Space } from "antd";
import { PlusOutlined, UserAddOutlined, EyeOutlined } from "@ant-design/icons";
import AddContactModal from "../../components/addcontact/AddContactModal";
import { NavLink } from "react-router-dom";
import { useParams } from "react-router-dom";

const Contact = () => {
  const { projectId } = useParams();
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const tableData = [
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    ["1,002", "Jane", "Doe", "Referral", "Manager", "NY", "US"],
    // ... (other rows)
  ];

  const columns = [
    { title: "#", dataIndex: "0" },
    { title: "First Name", dataIndex: "1" },
    { title: "Last Name", dataIndex: "2" },
    { title: "Source", dataIndex: "3" },
    { title: "Owner", dataIndex: "4" },
    { title: "State", dataIndex: "5" },
    { title: "Country", dataIndex: "6" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Space size="middle">
          <Button type="primary" icon={<UserAddOutlined />} />
          <NavLink to={`/contact/detail/${projectId}`}> 
            <span>
              {" "}
              <Button type="danger" icon={<EyeOutlined />} />
            </span>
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
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Contact Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <PlusOutlined />
                  Add Contact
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
              <AddContactModal
                showModal={showModal}
                handleClose={handleCloseModal}
              />
            </div>

            <h2 className="mt-5">My Contact</h2>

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
    </>
  );
};

export default Contact;
