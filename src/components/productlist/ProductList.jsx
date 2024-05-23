import React, { useState } from "react";
import { EyeOutlined } from "@ant-design/icons";
import { Avatar, Card, Col, Pagination, Row } from "antd";
import Meta from "antd/es/card/Meta";
import { NavLink, useParams } from "react-router-dom";

const ProductList = () => {
  const { projectId } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6; // Number of items per page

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
    <>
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
    </>
  );
};

export default ProductList;
