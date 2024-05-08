import React, { useState } from "react";
import Pipeline from "../../components/user/Pipeline";
import Sidebar from "../../components/user/Sidebar";
import { Button, Card, Popconfirm } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import EditDealModal from "../../components/editdeal/EditDealModal";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

const DealsDetails = () => {
  const { projectId } = useParams();
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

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
              <h1 className="h2">Mr A</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <EditOutlined />
                  Edit Deal
                </Button>

                <Button
                  type="primary" danger
                  className="d-flex align-items-center gap-1 me-3"
                >
                  <Popconfirm
                    title="Delete deal"
                    description="Are you sure to delete this deal?"
                    onConfirm={confirm}
                    okText="Yes"
                    cancelText="No"
                  >
                    <DeleteOutlined />
                    <span> Delete Deal </span>
                  </Popconfirm>
                </Button>
              </div>
              <EditDealModal
                showModal={showModal}
                handleClose={handleCloseModal}
              />
            </div>

            <div className="container">
              <div className="mt-5 mt-4">
                <h4 className="h4 mt-3 mb-3">Deal pipeline</h4>
                <Pipeline />
              </div>
              <div className="mt-5 mt-4">
                <h4 className="h4 mt-3 mb-3">Deal infomation</h4>

                {/* Deal details */}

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
                    <p>No Details *Please map deal details*</p>
                  </Card>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default DealsDetails;
