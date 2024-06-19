import React, { useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import { Table as AntTable, Button, Modal, Popover, Space } from "antd";
import { PlusOutlined, UserAddOutlined, EyeOutlined, FilterOutlined, ImportOutlined, ToolOutlined, ExportOutlined, AppstoreOutlined, NodeIndexOutlined } from "@ant-design/icons";
import AddDealModal from "../../components/adddeal/AddDealModal";
import { NavLink, useParams } from "react-router-dom"; 
import { useMediaQuery } from "react-responsive";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../redux/loadersSlice";
import AddPipelineDrawer from "../../components/pipelinedrawer/AddPipelineDrawer";
import "./admin.css"

const Deal = () => {
  const { projectId } = useParams();
    const [showModal, setShowModal] = useState(false);
    const dispatch = useDispatch();
    const [showFilterModal, setShowFilterModal] = useState(false);
    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);
    const { user } = useSelector((state) => state.users) || {};
    const [showPipelineDrawer, setShowPipelineDrawer] = useState(false);
 

  const handleShowPipelineDrawer = () => setShowPipelineDrawer(true);
  const handleClosePipelineDrawer= () => setShowPipelineDrawer(false);

  const tableData = [
  // 
  ];


  const columns = [
    { title: "Deal Id", dataIndex: "0" },
    { title: "Date", dataIndex: "1" },
    { title: "Deal Name", dataIndex: "2" },
    { title: "Owner", dataIndex: "3" },
    { title: "Status", dataIndex: "4" },
    { title: "Amount", dataIndex: "5" },
    { title: "Created By", dataIndex: "6" },
    
    {
      title: "Action",
      key: "action",
      render: () => (
        <Space size="middle">
          <Button type="primary" icon={<UserAddOutlined />} />
          <NavLink to={`/deal/detail/${projectId}`}> 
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

  const isTabletOrMobile = useMediaQuery({ query: "(max-width: 820px)" });
  const isMobile = useMediaQuery({ query: "(max-width: 576px)" });

  const getButtonStyle = () => {
    if (isMobile) {
      return { marginRight: "8px" };
    } else if (isTabletOrMobile) {
      return { marginRight: "16px" };
    } else {
      return { marginRight: "60px" };
    }
  };

  const getAdditionalButtonStyle = () => {
    if (isMobile) {
      return { marginLeft: "8px" };
    } else if (isTabletOrMobile) {
      return { marginLeft: "16px" };
    } else {
      return { marginLeft: "60px" };
    }
  };




  return (
    <>
      <div className="container-fluid">
        <div className="row">
        <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Deals Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
              <Popover title="Add Deals">
                <Button
                  type="default"
                  onClick={handleShowModal}
                  style={getButtonStyle()}
                  icon={<PlusOutlined />}
                  className="topbar-button-ath-color"
               />
                </Popover>

                <Popover title="Filter Deals">
                  <Button
                className="topbar-button-ath-color"
                    style={getButtonStyle()}
                    icon={<FilterOutlined />}
                    onClick={() => setShowFilterModal(true)}

                  />
                </Popover>

                <div className="btn-group me-3">

                <Popover title="Create Pipelines">
                    <Button
                       className="topbar-button-ath-color"
                      style={getButtonStyle()}
                      onClick={handleShowPipelineDrawer}
                      icon={<NodeIndexOutlined />}
                    />
                  </Popover>

                  <Popover title="Deals Settings">
                    <Button
                      className="topbar-button-ath-color"
                      style={getAdditionalButtonStyle()}
                      icon={<ToolOutlined />}
                      disabled
                    />
                  </Popover>

                  <Popover title="Import File">
                    <Button
                      className="topbar-button-ath-color"
                      style={getAdditionalButtonStyle()}
                      icon={<ImportOutlined />}
                      disabled
                    />
                  </Popover>

                  <Popover title="Export File">
                    <Button
                      className="topbar-button-ath-color"
                      style={getAdditionalButtonStyle()}
                      icon={<ExportOutlined />}
                      disabled
                    />
                  </Popover>
                </div>
              </div>
              <AddDealModal
                showModal={showModal}
                handleClose={handleCloseModal}
              />
            </div>

            <h2 className="mt-5">All Deals</h2>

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
            <Modal
              title="Filter Options"
              visible={showFilterModal}
              onCancel={() => setShowFilterModal(false)}
              footer={[
                <Button
                  key="submit"
                  className="save-button-ath-color"
                  onClick={() => {
                    setShowFilterModal(false);
                  }}
                >
                  Apply
                </Button>,
                <Button  className="cancel-button-ath-color" key="cancel" onClick={() => setShowFilterModal(false)}>
                  Cancel
                </Button>,
              ]}
            >

              </Modal>
          </main>
        </div>
      </div>

      <AddPipelineDrawer
        open={showPipelineDrawer}
        onClose={handleClosePipelineDrawer}
        initialCategory={null}
        // reloadData={reloadData}
      />
    </>
  );
};

export default Deal;
