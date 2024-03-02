import React, { useState } from "react";
import Header from "../../components/user/Header";
import Sidebar from "../../components/user/Sidebar";
import Table from "../../components/user/Table";
import AddContactModal from "../../components/addcontact/AddContactModal";

const Contact = () => {
  const [showModal, setShowModal] = useState(false);

  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  const tableData = [
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
    ["1,001", "John", "Doe", "Web", "Admin", "LAG", "NG"],
  ];

  const tableColumns = [
    "#",
    "First Name",
    "Last Name",
    "Source",
    "Owner",
    "State",
    "Country",
  ];

  const statusOptions = ["User 1", "User 2", "User 3"];
  const statusHeader = "Asign to";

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
              <h1 className="h2">Contact Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary d-flex align-items-center gap-1 me-3"
                  onClick={handleShowModal}
                >
                  <i className="bi bi-person-plus-fill"></i>
                  Add Contact
                </button>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1 me-3"
                >
                  <i className="bi bi-person-lines-fill"></i>
                  All Contacts
                </button>

                <div className="btn-group me-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Import
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Export
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1"
                >
                  <i className="bi bi-calendar3"></i>
                  This week
                </button>
              </div>
          <AddContactModal showModal={showModal} handleClose={handleCloseModal} />
              
            </div>
           
            <h2 className="mt-5">My Contact</h2>
      
            <Table
              data={tableData}
              columns={tableColumns}
              statusOptions={statusOptions}
              statusHeader={statusHeader}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Contact;
