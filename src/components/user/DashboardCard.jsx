import React from "react";
import { Button, Card, Col, Row, Statistic } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { useParams } from "react-router-dom";

const DashboardCard = ({contacts, projectId}) => {
  // const { projectId } = useParams();

  // Filter contacts based on the project ID
  const projectContacts = contacts ? contacts.filter(contact => contact.project._id === projectId) : [];

  const totalContacts = projectContacts.length;

  const cardStyle = {
    border: "1px solid #FBC43A",
    boxShadow: "2px 2px 5px #888888"
  };


  return (
    <>
      <Row gutter={[16, 16]}>
      <Col span={12}>
          <Card style={cardStyle}>
            <Statistic
              title="Total Contacts"
              value={totalContacts}
              precision={2}
              valueStyle={{
                color: totalContacts < 5 ? "#cf1322" : "#3f8600",
              }}
              prefix={totalContacts < 5 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>

        <Col span={12}>
          <Card style={cardStyle}>
            <Statistic
              title="Total Calls"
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
            <Card style={cardStyle}>
              <Statistic
                title="Total Deals"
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
            <Card style={cardStyle}>
              <Statistic
                title="Total Task"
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
