import React, { useEffect, useState } from "react";
import "./admin.css";
import Sidebar from "../../components/user/Sidebar";
import DashboardCard from "../../components/user/DashboardCard";
import DataChart from "../../components/user/DataChart";
import { useParams } from "react-router-dom";
import { GetAllContacts } from "../../apicalls/contact";
import { GetAllTasks } from "../../apicalls/task";
import { GetAllCalls } from "../../apicalls/call";
import { useMediaQuery } from "react-responsive";

import {
  FilterOutlined,
  ShareAltOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { Button, Popover } from "antd";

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


    // Define breakpoints
    const isTabletOrMobile = useMediaQuery({ query: "(max-width: 820px)" });
    const isMobile = useMediaQuery({ query: "(max-width: 576px)" });
  
    const getButtonStyle = () => {
      if (isMobile) {
        return { marginRight: "8px" };
      } else if (isTabletOrMobile) {
        return { marginRight: "16px" };
      } else {
        return { marginRight: "60px" };
      }
    };
  
    const getAdditionalButtonStyle = () => {
      if (isMobile) {
        return { marginLeft: "8px" };
      } else if (isTabletOrMobile) {
        return { marginLeft: "16px" };
      } else {
        return { marginLeft: "60px" };
      }
    };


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
                <Popover title="Filter Products">
                  <Button
                    type="default"
                    style={getButtonStyle()}
                    icon={<FilterOutlined />}
                    disabled
                  />
                </Popover>
                <Popover title="Share Report">
                    <Button
                      type="default"
                      style={getAdditionalButtonStyle()}
                      icon={<ShareAltOutlined/>}
                      disabled
                    />
                  </Popover>
                </div>
                <Popover title="Calls Settings">
                    <Button
                      type="default"
                      style={getAdditionalButtonStyle()}
                      icon={<ToolOutlined />}
                      disabled
                    />
                  </Popover>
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
