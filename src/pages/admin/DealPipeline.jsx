import React, { useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import { Table as AntTable, Button, Popconfirm, Space } from "antd";
import { PlusOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
import AddDealPipelineModal from "../../components/adddeal/AddDealPipelineModal";
import EditDealPipelineModal from "../../components/editdeal/EditDealPipelineModal";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

const DealPipeline = () => {
  const { projectId } = useParams();

  const [showCreatePipeModal, setCreatePipeShowModal] = useState(false);
  const [showEditPipelineModal, setShowEditPipelineModal] = useState(false);

  const handleShowCreatePipelineModal = () => setCreatePipeShowModal(true);
  const handleCloseCreatePipelineModal = () => setCreatePipeShowModal(false);


const handleShowEditPipelineModal = () => setShowEditPipelineModal(true);
  const handleCloseEditPipelineModal = () => setShowEditPipelineModal(false);

  const confirm = (e) => {
    console.log(e);
    toast.success("Deal deleted succussfully");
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
              <h1 className="h2">Deals Pipeline Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowCreatePipelineModal}
                >
                  <PlusOutlined />
                  Create Deals Pipeline
                </Button>
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowEditPipelineModal}
                >
                  <EditOutlined />
                  Edit Deal pipleline
                </Button>

                <Button
                  type="primary" danger
                  className="d-flex align-items-center gap-1 me-3"
                >
                  <Popconfirm
                    title="Delete deal pipeline"
                    description="Are you sure to delete this deal?"
                    onConfirm={confirm}
                    okText="Yes"
                    cancelText="No"
                  >
                    <DeleteOutlined />
                    <span> Delete Deal Pipeline </span>
                  </Popconfirm>
                </Button>

                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                >
                  <i className="bi bi-person-lines-fill"></i>
                  All Deals Pipeline
                </Button>
              </div>

              <AddDealPipelineModal
                showCreatePipelineModal={showCreatePipeModal}
                handleCloseCreatePipelineModal={handleCloseCreatePipelineModal}
              />

              <EditDealPipelineModal
                showEditPipelineModal={showEditPipelineModal}
                handleCloseEditPipelineModal={handleCloseEditPipelineModal}
              />
            </div>

            <h2 className="mt-5">My Deals Pipeline</h2>

            <div className="container"></div>
          </main>
        </div>
      </div>
    </>
  );
};

export default DealPipeline;
