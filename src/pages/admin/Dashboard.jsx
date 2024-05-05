import React, { useEffect, useState } from "react";
import "./admin.css";
import Sidebar from "../../components/user/Sidebar";
import DashboardCard from "../../components/user/DashboardCard";
import DataChart from "../../components/user/DataChart";
import { useParams } from "react-router-dom";
import { GetAllContacts } from "../../apicalls/contact";

const Dashboard = () => {
  const [contacts, setContacts] = useState([]);
  const { projectId } = useParams();

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await GetAllContacts({ project: projectId });
        if (response.success) {
          setContacts(response.data); // Set the fetched contacts data in state
        } else {
          console.error(response.message); // Handle error if needed
        }
      } catch (error) {
        console.error("Error fetching contacts:", error); // Handle error if needed
      }
    };

    fetchContacts();
  }, [projectId]);

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Dashboard</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <div className="btn-group me-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Share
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
            </div>

            {/* Dashboard cards starts */}

               {/* Dashboard cards starts */}

               <div className="mb-5 mt-5">
              <DashboardCard contacts={contacts} projectId={projectId} />
            </div>

            {/* Dashboard cards ends */}

            {/* Dashboard cards ends */}

            {/* Dashboard cards starts */}
            <div className="mb-5 mt-5">
              <DataChart />
            </div>

            {/* Dashboard cards ends */}
          </main>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
