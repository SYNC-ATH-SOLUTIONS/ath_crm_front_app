import React from "react";
import { Card } from "antd";

const DashboardCard = () => {
  return (
    <div>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 mt-5 mb-5">
        <div className="col">
          <Card className="card" style={{ width: "100%" }}>
            <div className="card-body">
              <h5 className="card-title">Card 1</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </p>
            </div>
          </Card>
        </div>
        <div className="col">
          <Card className="card" style={{ width: "100%" }}>
            <div className="card-body">
              <h5 className="card-title">Card 2</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
