import React, { useEffect, useState } from "react";
import Sidebar from "../../components/user/Sidebar";
import {
  Table as AntTable,
  Button,
  Space,
  Modal,
  Select,
  Row,
  Col,
} from "antd";
import { PlusOutlined, UserAddOutlined, EyeOutlined } from "@ant-design/icons";
import AddTaskModal from "../../components/addtask/AddTaskModal";
import { NavLink, useParams } from "react-router-dom"; // Import Link
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { GetAllTasks } from "../../apicalls/task";
import { getDateFormat } from "../../utils/helpers";
import { GetProjectById } from "../../apicalls/projects";

const { Option } = Select;

const Task = ({ task }) => {
  const [filters, setFilters] = useState({
    status: "all",
    assignedTo: "all",
    assignedBy: "all",
  });
  const { projectId } = useParams();
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const { user } = useSelector((state) => state.users) || {};
  const [tasks, setTasks] = useState([]);
  const dispatch = useDispatch();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setLoading(true));
        const projectResponse = await GetProjectById(projectId);
        if (projectResponse.success) {
          setProject(projectResponse.data);
        } else {
          throw new Error(projectResponse.message);
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error(error.message);
      }
    };

    fetchData();
  }, [dispatch, projectId]);

  useEffect(() => {
    if (project) {
      getTasks();
    }
  }, [project, filters]);

  const getTasks = async () => {
    try {
      dispatch(setLoading(true));
      let filtersToSend = { project: project?._id };
  
      // Handle filtering logic for createdBy field
      if (filters.assignedBy !== "all") {
        filtersToSend.assignedBy = filters.assignedBy;
      }
  
      // Include filters for gender and assignedTo if they are not "all"
      if (filters.status !== "all") {
        filtersToSend.status = filters.status;
      }
  
      if (filters.assignedTo !== "all") {
        filtersToSend.assignedTo = filters.assignedTo;
      }


      const response = await GetAllTasks({
        project: project?._id,
        filters: filtersToSend,
      });
      dispatch(setLoading(false));
      if (response.success) {
        setTasks(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  const handleAddTask = () => {
    setShowAddTaskModal(true);
  };

  const columns = [
    {
      title: "Task Name",
      dataIndex: "taskName",
      ellipsis: true,
      render: (text, record) => record.taskName,
    },
    {
      title: "Assigned To",
      dataIndex: "assignedTo",
      ellipsis: true,
      render: (text, record) =>
        record?.assignedTo?.firstName + " " + record?.assignedTo?.lastName,
    },
    {
      title: "Assigned By",
      dataIndex: "assignedBy",
      ellipsis: true,
      render: (text, record) =>
        record?.assignedBy?.firstName + " " + record?.assignedBy?.lastName,
    },
    {
      title: "Assigned On",
      dataIndex: "createdAt",
      ellipsis: true,
      render: (text, record) => getDateFormat(text,  "datetime"),
    },
    {
      title: "Task Status",
      dataIndex: "status",
      ellipsis: true,
      render: (text, record) => record.status,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" icon={<UserAddOutlined />} />
          <NavLink to={`/task/detail/${projectId}/${record._id}`}>
            <Button type="danger" icon={<EyeOutlined />} />
          </NavLink>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    type: "checkbox",
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };

  useEffect(() => {
    getTasks();
  }, [filters]);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
          <Sidebar projectId={projectId} />
        </div>
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">Task Module</h1>
            <div className="btn-toolbar mb-2 mb-md-0">
              <Button
                type="primary"
                className="d-flex align-items-center gap-1 me-3"
                onClick={handleAddTask}
              >
                <PlusOutlined />
                Add Task
              </Button>

              <Button
                type="default"
                className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                onClick={() => setShowFilterModal(true)}
              >
                <i className="bi bi-list-task"></i>
                Filter Task
              </Button>
              <div className="btn-group me-2">
                <Button type="default">Import</Button>
                <Button type="default">Export</Button>
              </div>
            </div>
          </div>

          <h2 className="mt-5">All Task</h2>
          <div className="table-responsive">
            <AntTable
              columns={columns}
              project={projectId}
              dataSource={tasks}
              rowSelection={rowSelection}
            />
          </div>

          <AddTaskModal
            showModal={showAddTaskModal}
            handleClose={() => setShowAddTaskModal(false)}
            project={project}
            reloadData={getTasks}
            initialTask={task} // Pass initialTask here instead of task
          />
          <Modal
            title="Filter Options"
            visible={showFilterModal}
            onCancel={() => setShowFilterModal(false)}
            footer={[
              <Button
                key="submit"
                type="primary"
                onClick={() => {
                  setShowFilterModal(false);
                  getTasks(); // Fetch tasks with updated filters
                }}
              >
                Apply
              </Button>,
              <Button key="cancel" onClick={() => setShowFilterModal(false)}>
                Cancel
              </Button>,
            ]}
          >
            <Row>
              <Col span={12}>
                <div>
                  <span>Status</span>
                  <Select
                    defaultValue="all"
                    style={{ width: 120 }}
                    onChange={(value) =>
                      setFilters({ ...filters, status: value })
                    }
                  >
                    <Option value="all">All</Option>
                    <Option value="pending">Pending</Option>
                    <Option value="inprogress">In Progress</Option>
                    <Option value="completed">Completed</Option>
                  </Select>
                </div>
              </Col>
              <Col span={12}>
                <div>
                  <span>Created By</span>
                  <Select
                    defaultValue="all"
                    style={{ width: 120 }}
                    onChange={(value) =>
                      setFilters({ ...filters, assignedBy: value })
                    }
                  >
                    <Option value="all">All</Option>
                    {project?.members
                      ?.filter((m) =>
                        ["owner", "admin", "employee"].includes(
                          m.role.toLowerCase()
                        )
                      )
                      .map((m) => (
                        <Option key={m.user._id} value={m.user._id}>
                          {m.user.firstName + " " + m.user.lastName}
                        </Option>
                      ))}
                  </Select>
                  {/* {console.log("Assigned By options:", project?.members)} */}
                </div>
              </Col>
            </Row>

            <Row>
              <Col span={12}>
                <div className="mt-3">
                  <span>Assigned To</span>
                  <Select
                    defaultValue="all"
                    style={{ width: 120 }}
                    onChange={(value) =>
                      setFilters({ ...filters, assignedTo: value })
                    }
                  >
                    <Option value="all">All</Option>
                    {project?.members
                      ?.filter((m) =>
                        ["owner", "admin", "employee"].includes(
                          m.role.toLowerCase()
                        )
                      )
                      .map((m) => (
                        <Option key={m.user._id} value={m.user._id}>
                          {m.user.firstName + " " + m.user.lastName}
                        </Option>
                      ))}
                  </Select>
                  {/* {console.log("Assigned To options:", project?.members)} */}
                </div>
              </Col>
            </Row>
          </Modal>
        </main>
      </div>
    </div>
  );
};

export default Task;
