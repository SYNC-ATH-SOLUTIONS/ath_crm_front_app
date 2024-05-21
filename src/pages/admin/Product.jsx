import React, { useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import { Button, Row, Col, Card, Avatar, Pagination, Popover } from "antd";
import {
  PlusOutlined,
  EyeOutlined,
  AppstoreOutlined,
  PercentageOutlined,
  FilterOutlined,
  ExportOutlined,
  ImportOutlined,
} from "@ant-design/icons";
import AddProductModal from "../../components/addproduct/AddProductModal.jsx";
import { NavLink, useParams } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import AddCategoryDrawer from "../../components/categorydrawer/AddCategoryDrawer";
import AddDiscountDrawer from "../../components/discountdrawer/AddDiscountDrawer";

const { Meta } = Card;

const Product = () => {
  const { projectId } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [showCategoryDrawer, setShowCategoryDrawer] = useState(false);
  const [showDiscountDrawer, setShowDiscountDrawer] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6; // Number of items per page

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const handleShowCategoryDrawer = () => setShowCategoryDrawer(true);
  const handleCloseCategoryDrawer = () => setShowCategoryDrawer(false);


  const handleShowDiscountDrawer = () => setShowDiscountDrawer(true);
  const handleCloseDiscountDrawer = () => setShowDiscountDrawer(false);

  const onChangePage = (page) => {
    setCurrentPage(page);
  };

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const renderedCards = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].slice(
    startIndex,
    endIndex
  );

  // Define breakpoints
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

  const reloadData = () => {
    // Logic to reload data
    console.log("Data reloaded");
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
              <h1 className="h2">Products</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Popover title="Add Products">
                  <Button
                    type="default"
                    style={getButtonStyle()}
                    onClick={handleShowModal}
                    icon={<PlusOutlined />}
                  />
                </Popover>

                <Popover title="Filter Products">
                  <Button
                    type="default"
                    style={getButtonStyle()}
                    icon={<FilterOutlined />}
                  />
                </Popover>

                <div className="btn-group me-3">
                  <Popover title="Categories">
                    <Button
                      type="default"
                      style={getButtonStyle()}
                      onClick={handleShowCategoryDrawer}
                      icon={<AppstoreOutlined />}
                    />
                  </Popover>

                  <Popover title="Discounts">
                    <Button
                      type="default"
                      style={getButtonStyle()} 
                      onClick={handleShowDiscountDrawer}
                      icon={<PercentageOutlined />}
                    />
                  </Popover>

                  <Popover title="Import File">
                    <Button
                      type="default"
                      style={getAdditionalButtonStyle()}
                      icon={<ImportOutlined />}
                      disabled
                    />
                  </Popover>

                  <Popover title="Export File">
                    <Button
                      type="default"
                      style={getAdditionalButtonStyle()}
                      icon={<ExportOutlined />}
                      disabled
                    />
                  </Popover>
                </div>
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
                      <NavLink to="/product/detail">
                        <EyeOutlined key="view" />
                      </NavLink>,
                    ]}
                  >
                    <Meta
                      avatar={
                        <Avatar
                          src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${cardNumber}`}
                        />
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

      <AddCategoryDrawer
        open={showCategoryDrawer}
        onClose={handleCloseCategoryDrawer}
        initialCategory={null} // Pass initial category if needed
        reloadData={reloadData} // Pass the reloadData function
      />

<AddDiscountDrawer
        open={showDiscountDrawer}
        onClose={handleCloseDiscountDrawer}
        initialDiscount={null} // Pass initial category if needed
        reloadData={reloadData} // Pass the reloadData function
      />
    </>
  );
};

export default Product;
