import React, { useState } from "react";
import Header from "../../components/user/Header";
import Sidebar from "../../components/user/Sidebar";
import { Button, Row, Col, Card, Avatar, Pagination } from "antd";
import {
  PlusOutlined,
  SettingOutlined,
  EditOutlined,
  EllipsisOutlined,
  EyeOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import AddProductModal from "../../components/addproduct/AddProductModal.jsx";

const { Meta } = Card;

const Product = () => {
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6; // Number of items per page

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const onChangePage = (page) => {
    setCurrentPage(page);
  };

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const renderedCards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].slice(
    startIndex,
    endIndex
  );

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
              <h1 className="h2">Product Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <PlusOutlined /> 
                  Add Product
                </Button>
                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                >
                  <i className="bi bi-person-lines-fill"></i>
                  All Products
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
              <AddProductModal
                showModal={showModal}
                handleClose={handleCloseModal}
              />
            </div>

            <h2 className="mt-5">My Products</h2>

            {/* Antd Cards */}
            <Row gutter={[16, 16]}>
              {renderedCards.map((cardNumber) => (
                <Col key={cardNumber} xs={24} sm={12} lg={8}>
                  <Card
                    style={{ width: 300 }}
                    cover={
                      <img
                        alt={`Product ${cardNumber}`}
                        src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
                      />
                    }
                    actions={[
                      <DeleteOutlined key="delet" />,
                      <EditOutlined key="edit" />,
                      <EyeOutlined key="veiw" />,
                    ]}
                  >
                    <Meta
                      avatar={
                        <Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${cardNumber}`} />
                      }
                      title={`Product ${cardNumber}`}
                      description="This is the description"
                    />
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <Pagination
              current={currentPage}
              onChange={onChangePage}
              total={12} // Total number of items
              pageSize={pageSize}
              className="mt-5 mb-5 text-end"
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Product;
