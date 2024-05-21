// Import necessary components and functions
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Button,
  Popconfirm,
  Space,
  Table as AntTable,
} from "antd";
import MembersForm from "./MembersForm.jsx";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "../../redux/loadersSlice.js";
import {
  RemoveMemberFromProject,
  GetProjectById,
} from "../../apicalls/projects";
import toast from "react-hot-toast";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import UserDetailsCard from "./UserDetailsCard.jsx";

// Define MembersList component
const MembersList = ({ project, reloadData }) => {
  // Define necessary states and variables
  const { user } = useSelector((state) => state.users);
  const [currentUserRole, setCurrentUserRole] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [role, setRole] = React.useState("");
  const dispatch = useDispatch();
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const { projectId } = useParams();
  const isOwner = project && project.owner && project.owner._id === user._id;

  // Function to delete a member
  const deleteMember = async (memberId) => {
    try {
      dispatch(setLoading(true));
      const response = await RemoveMemberFromProject({
        projectId: project._id,
        memberId,
      });
      if (response.success) {
        reloadData();
        toast.success(response.message);
      } else {
        throw new Error(response.message);
      }
      dispatch(setLoading(false));
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  // Effect hook to fetch project data
// Fetch project data using projectId
useEffect(() => {
  const fetchData = async () => {
    try {
      dispatch(setLoading(true));
      const response = await GetProjectById(projectId); // Use projectId directly
      if (response.success) {
        const currentUser = response.data.members.find(
          (member) => member.user._id === user._id
        );
        setCurrentUserRole(currentUser.role);
      } else {
        throw new Error(response.message);
      }
      dispatch(setLoading(false));
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  fetchData();
}, [dispatch, user]);



  // Define table columns
  const columns = [
    {
      title: "First Name",
      dataIndex: "firstName",
      ellipsis: true,
      render: (text, record) => record.user.firstName,
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      ellipsis: true,
      render: (text, record) => record.user.lastName,
    },
    {
      title: "Email",
      dataIndex: "email",
      ellipsis: true,
      render: (text, record) => record.user.email,
    },

    {
      title: "Phone Number",
      dataIndex: "phoneNumber",
      ellipsis: true,
      render: (text, record) => record.user.phoneNumber,
    },
    {
      title: "Role",
      dataIndex: "role",
      ellipsis: true,
      render: (text, record) => record.role.toUpperCase(),
    },
    {
      title: "Action",
      key: "action",
      render: (text, record) => (
        <Space size="middle">
          <Popconfirm
            title="Remove member"
            description="Are you sure to remove member?"
            onClick={() => deleteMember(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary"  danger icon={<DeleteOutlined />}>
              Remove member
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Remove action column if not an owner
  if (!isOwner) {
    columns.pop();
  }

 // Define row selection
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

  // Render component
  return (
    <div>
      {/* Buttons and Controls */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Members Page</h1>
        <div className="btn-toolbar mb-2 mb-md-0">
          {isOwner && (
            <>
              <Button
                type="primary"
                className="d-flex align-items-center gap-1 me-3"
                onClick={handleShowModal}
              >
                <PlusOutlined />
                Add Members
              </Button>
            </>
          )}
          <Button
            type="default"
            className="dropdown-toggle d-flex align-items-center gap-1 me-3"
          >
            <i className="bi bi-person-lines-fill"></i>
            Filter Members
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

      {/* Members Form */}
      <MembersForm
        showModal={showModal}
        handleClose={handleCloseModal}
        reloadData={reloadData}
        project={project}
        setRole={setRole} // Pass setRole as a prop
      />

      {/* User Details Card */}
      {project && (
        <UserDetailsCard project={project} currentUserRole={currentUserRole} />
        
      )}

      

      {/* Team Members Table */}
      <h2 className="mt-5">Team Members</h2>
      <div className="table-responsive">
      {project && project.members ? (
          <AntTable
            columns={columns}
            dataSource={project.members.map((member, index) => ({
              ...member,
              key: index.toString(),
            }))}
            rowSelection={rowSelection}
          />
        ) : (
          <>
            {project.members.length === 0 && (
              <div className="flex text-center">
                <h1 className="text-primary text-xl">
                  You have no team members yet
                </h1>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// Export MembersList component
export default MembersList;
