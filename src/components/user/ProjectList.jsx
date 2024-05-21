import React, { useRef, useState } from "react";
import { setLoading } from "../../redux/loadersSlice";
import { DeleteProject, EditProject, GetAllProjects } from "../../apicalls/projects";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Button, Space, Table as AntTable, Popconfirm, Modal } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { getDateFormat } from "../../utils/helpers";
import ProjectForm from "../../components/user/ProjectForm";

const ProjectList = () => {
  const { projectId } = useParams();
  const [selectedProject, setSelectedProject] = React.useState(null);
  const [projects, setProjects] = React.useState([]);

  const { user } = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [modalVisible, setModalVisible] = useState(false);
  const formRef = useRef(null);

  const showModal = () => {
    setModalVisible(true);
  };
// Inside your ProjectList component
const handleOk = async () => {
  try {
    formRef.current
      .validateFields()
      .then(async (values) => {
        // Update the project with the new values
        const updatedProject = {
          ...selectedProject,
          ...values
        };
        
        // Send a request to update the project
        const response = await EditProject(updatedProject);
        
        if (response.success) {
          toast.success(response.message);
          setModalVisible(false);
          reloadData(); // Reload the project list
        } else {
          throw new Error(response.error);
        }
      })
      .catch((errorInfo) => {
        console.log("Validation failed:", errorInfo);
      });
  } catch (error) {
    toast.error(error.message);
  }
};


  const handleCancel = () => {
    setModalVisible(false);
  };

  const reloadData = () => {
    // Define or import your reloadData function here
    console.log("Reloading data...");
  };

  const getData = async () => {
    try {
      dispatch(setLoading(true));
      const response = await GetAllProjects({ owner: user._id });
      if (response.success) {
        setProjects(response.data);
      } else {
        throw new Error(response.error);
      }
      dispatch(setLoading(false));
    } catch (error) {
      toast.error(error.message);
      dispatch(setLoading(false));
    }
  };

  const clearProjectCreatedStatus = () => {
    localStorage.removeItem('projectCreated');
  };


 const onDelete = async (id) => {
  try {
    dispatch(setLoading(true));
    const response = await DeleteProject(id);
    if (response.success) {
      toast.success(response.message);
      getData();
      navigate("/account");
      clearProjectCreatedStatus(); // Call the function to clear the projectCreated status from local storage
    } else {
      throw new Error(response.error);
    }
    dispatch(setLoading(false));
  } catch (error) {
    toast.error(error.message);
    dispatch(setLoading(false));
  }
};

  React.useEffect(() => {
    getData();
  }, []);

  const columns = [
    { title: "Name",     ellipsis: true, dataIndex: "name", },

    { title: "Description",     ellipsis: true, dataIndex: "description" },
    {
      title: "Status",
      dataIndex: "status",
      ellipsis: true,
      render: (text) => text.toUpperCase(),
    },
    {
      title: "Created A",
      dataIndex: "createdAt",
      ellipsis: true,
      render: (text) => getDateFormat(text),
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) => (
        <Space size="middle">
          <Popconfirm
            title="Delete project"
            description="Are you sure to delete this project?"
            onConfirm={() => onDelete(record._id)} // Move onDelete function call here
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
          <Button
            type="danger"
            icon={<EditOutlined />}
            onClick={() => {
              setSelectedProject(record);
              showModal(true);
            }}
          >
            Edit
          </Button>
        </Space>
      ),
    },
  ];

  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };
  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Projects Page</h1>

        <div className="btn-toolbar mb-2 mb-md-0">
          <Button
            type="default"
            className="dropdown-toggle d-flex align-items-center gap-1 me-3"
          >
            <i className="bi bi-person-lines-fill"></i>
            Filter Projects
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
      <h2 className="mt-5">My Projects</h2>

      <div className="table-responsive">
        <AntTable
          columns={columns}
          dataSource={projects.map((row, index) => ({
            ...row,
            key: index.toString(),
          }))}
          rowSelection={rowSelection}
        />
        {showModal && (
          <Modal
            title="Edit Project"
            open={modalVisible}
            onOk={handleOk}
            onCancel={handleCancel}
          >
            <ProjectForm
              ref={formRef}
              reloadData={reloadData}
              project={selectedProject}
            />
          </Modal>
        )}

        <>
        {projects.length === 0 && (
          <div className="flex text-center">
            <h1 className="text-primary text-xl">You have no projects yet</h1>
          </div>
        )}
        </>
      </div>
    </div>
  );
};

export default ProjectList;
