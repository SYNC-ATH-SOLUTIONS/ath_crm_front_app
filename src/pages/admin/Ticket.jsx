import React from "react";
import Sidebar from "../../components/user/Sidebar";
import TicketList from "../../components/ticket/TicketList";
import { NavLink, useParams } from "react-router-dom";
import { Button } from "antd";

const tickets = [
  {
    id: 1,
    customerName: "John Doe",
    subject: "Issue with payment",
    source: "Facebook",
    status: "Open",
  },

  {
    id: 2,
    customerName: "Jane Smith",
    subject: "Login problem",
    source: "Instagram",
    status: "In view",
  },
  {
    id: 3,
    customerName: "Jane Smith",
    subject: "Login problem",
    source: "Tiktok",
    status: "Closed",
  },

  {
    id: 4,
    customerName: "Jane Smith",
    subject: "Login problem",
    source: "Website",
    status: "Open",
  },

  {
    id: 5,
    customerName: "Jane Smith",
    subject: "Login problem",
    source: "WhatsApp",
    status: "Closed",
  },
  {
    id: 6,
    customerName: "Jane Smith",
    subject: "Login problem",
    source: "X",
    status: "Inview",
  },

];



const Ticket = () => {
  const { projectId } = useParams();
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Ticket Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                >
                  <i className="bi bi-person-lines-fill"></i>
                  All Tickets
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
            </div>
            <div className="table-responsive">
              <h2 className="mt-5">My Tickets</h2>
              <TicketList tickets={tickets} />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default Ticket;
