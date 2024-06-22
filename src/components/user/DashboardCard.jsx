import React from "react";
import { Button, Card, Col, Row, Statistic } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";

const DashboardCard = ({ contacts, tasks, calls, deals, projectId }) => {
  // console.log("Received Deals:", deals); 


  // Filter contacts based on the project ID
  const projectContacts = contacts ? contacts.filter(contact => contact.project._id === projectId) : [];
  const projectTasks = tasks ? tasks.filter(task => task.project._id === projectId) : [];
  const projectCalls = calls ? calls.filter(call => call.project._id === projectId) : [];
  const projectDeals = deals ? deals.filter(deal => deal.project === projectId) : [];

  

  const totalContacts = projectContacts.length;
  const totalTasks = projectTasks.length;
  const totalCalls = projectCalls.length;
  const totalDeals = projectDeals.length;


  // console.log("Total Deals:", totalDeals);

  const cardStyle = {
    border: "1px solid #FBC43A",
    boxShadow: "2px 2px 5px #888888",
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
              valueStyle={{ color: totalContacts < 5 ? "#cf1322" : "#3f8600" }}
              prefix={totalContacts < 5 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
              suffix="%"
            />
          </Card>
        </Col>

        <Col span={12}>
          <Card style={cardStyle}>
            <Statistic
              title="Total Task"
              value={totalTasks}
              precision={2}
              valueStyle={{ color: totalTasks < 5 ? "#cf1322" : "#3f8600" }}
              prefix={totalTasks < 5 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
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
                title="Total Calls"
                value={totalCalls}
                precision={2}
                valueStyle={{ color: totalCalls < 5 ? "#cf1322" : "#3f8600" }}
                prefix={totalCalls < 5 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
                suffix="%"
              />
            </Card>
          </Col>

          <Col span={12}>
          <Card style={cardStyle}>
            <Statistic
              title="Total Deals"
              value={totalDeals}
              precision={2}
              valueStyle={{ color: totalDeals < 5 ? "#cf1322" : "#3f8600" }}
              prefix={totalDeals < 5 ? <ArrowDownOutlined /> : <ArrowUpOutlined />}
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
