import React from "react";
import Pipeline from "../../components/user/Pipeline";
import Header from "../../components/user/Header";
import Sidebar from "../../components/user/Sidebar";

const DealsDetails = () => {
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
            </div>

            <div className="container">
              <Pipeline />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DealsDetails;
