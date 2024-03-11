import React from "react";
import { Button, Card, Col, Row, Statistic } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";

const DashboardCard = () => {
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Card bordered={true}>
            <Statistic
              title="Total contact"
              value={11.28}
              precision={2}
              valueStyle={{
                color:"#3f8600",
              }}
              prefix={<ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>

        <Col span={12}>
          <Card bordered={true}>
            <Statistic
              title="Total Converted contact"
              value={9.3}
              precision={2}
              valueStyle={{
                color:"#cf1322",
              }}
              prefix={<ArrowDownOutlined />}
              suffix="%"
            />
          </Card>
        </Col>
      </Row>

      <div className="mt-3 mb-3">
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Card bordered={true}>
              <Statistic
                title="Deals"
                value={11.28}
                precision={2}
                valueStyle={{
                  color: "#3f8600",
                }}
                prefix={<ArrowUpOutlined />}
                suffix="%"
              />
            </Card>
          </Col>

          <Col span={12}>
            <Card bordered={true}>
              <Statistic
                title="Task"
                value={9.3}
                precision={2}
                valueStyle={{
                  color: "#cf1322",
                }}
                prefix={<ArrowDownOutlined />}
                suffix="%"
              />
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default DashboardCard;
