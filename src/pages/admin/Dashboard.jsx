import React, { useEffect, useState } from "react";
import "./admin.css";
import Sidebar from "../../components/user/Sidebar";
import DashboardCard from "../../components/user/DashboardCard";
import DataChart from "../../components/user/DataChart";
import { useParams } from "react-router-dom";
import { GetAllContacts } from "../../apicalls/contact";
import { GetAllTasks } from "../../apicalls/task";
import { GetAllCalls } from "../../apicalls/call";

const Dashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [calls, setCalls] = useState([]);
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

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await GetAllTasks({ project: projectId });
        if (response.success) {
          setTasks(response.data);
        } else {
          console.error(response.message);
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    fetchTasks();
  }, [projectId]);


  useEffect(() => {
    const fetchCalls = async () => {
      try {
        const response = await GetAllCalls({ project: projectId });
        if (response.success) {
          setCalls(response.data);
        } else {
          console.error(response.message);
        }
      } catch (error) {
        console.error("Error fetching calls:", error);
      }
    };

    fetchCalls();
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



               <div className="mb-5 mt-5">
              <DashboardCard 
              contacts={contacts} 
              tasks={tasks} 
              calls={calls}
              projectId={projectId} />
            </div>


            {/* Dashboard cards ends */}

           

            {/* Dashboard chartss starts */}
            <div className="mb-5 mt-5">
              <DataChart />
            </div>

            {/* Dashboard charts ends */}
          </main>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
