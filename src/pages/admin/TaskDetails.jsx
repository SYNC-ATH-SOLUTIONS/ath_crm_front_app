import React, { useState } from "react";
import Header from "../../components/user/Header";
import Sidebar from "../../components/user/Sidebar";
import { Button, Card, Popconfirm } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import EditTaskModal from "../../components/edittask/EditTaskModal";
import toast from "react-hot-toast";

const TaskDetails = () => {
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const confirm = (e) => {
    console.log(e);
    toast.success("task deleted successfully");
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
              <h1 className="h2">Mr A</h1>
              <div className="btn-toolbar mb-2 mb-md-0 justify-content-end">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <EditOutlined />
                  Edit Task
                </Button>

                <Button
                  type="primary"
                  className="d-flex align-items-end gap-1 me-3"
                >
                  <Popconfirm
                    title="Delete call"
                    description="Are you sure to delete this task?"
                    onConfirm={confirm}
                    okText="Yes"
                    cancelText="No"
                  >
                    <DeleteOutlined />
                    <span> Delete Task </span>
                  </Popconfirm>
                </Button>
              </div>
              <EditTaskModal
                showModal={showModal}
                handleClose={handleCloseModal}
              />
            </div>

            <div className="container">
              <div className="mt-5 mt-4">
                <h4 className="h4 mt-3 mb-3">Task information</h4>

                {/* Contact details */}

                <div className="col">
                  <Card
                    className="card"
                    hoverable
                    style={{
                      width: "100%",
                      textAlign: "center",
                      marginTop: "40px",
                    }}
                  >
                    <p>No Details *Please map task details*</p>
                  </Card>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
