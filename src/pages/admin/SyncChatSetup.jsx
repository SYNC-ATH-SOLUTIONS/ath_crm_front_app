import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../../components/user/Sidebar";

const SyncChatSetup = () => {
  const { projectId } = useParams();

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
        </div>
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div className="d-flex justify-content-between align-items-center mt-3 mb-3">
            <h1 className="h2">SyncBot Setup</h1>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SyncChatSetup;
