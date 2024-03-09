import React from "react";
import { Button, Card, Col, Row } from "antd";
import { useNavigate } from "react-router-dom";


const DashboardCard = () => {

  const navigate = useNavigate();

  const handleNav = () => {
    navigate("/dashboard")
  }
  return (
    <>
  
      <Row gutter={[16, 16]}>
            

            <Col span={12}>
          <Card className="card" style={{ width: "100%" }} onClick={handleNav}>
          <h5 className="card-title">Project 1</h5>
            
              <div className="card-body">
               
                <Row>
            

              <Col span={12}>
                <Button type="primary" htmlType="submit">
                Access Project
                </Button>
              </Col>
            </Row>
              </div>
            
          </Card>
          </Col>
     
          <Col span={12}>
          <Card className="card" style={{ width: "100%" }}>
          <h5 className="card-title">Project 2</h5>
          
              <div className="card-body">
               
                <Row>
            

              <Col span={12}>
                <Button type="primary" htmlType="submit">
                  Access Project
                </Button>
              </Col>
            </Row>
              </div>
         
          </Card>
          </Col>
         
          </Row>
            

          
    
      </>

  );
};

export default DashboardCard;
