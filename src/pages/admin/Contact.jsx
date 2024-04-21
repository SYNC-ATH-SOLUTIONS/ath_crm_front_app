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
import AddContactModal from "../../components/addcontact/AddContactModal";
import { NavLink, useParams } from "react-router-dom";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { GetAllContacts } from "../../apicalls/contact";
import { getDateFormat } from "../../utils/helpers";
import { GetProjectById } from "../../apicalls/projects";

const { Option } = Select;

const Contact = ({ contact }) => {
  const [filters, setFilters] = useState({
    gender: "all",
    assignedTo: "all",
    createdBy: "all",
  });
  const { projectId } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [project, setProject] = useState(null);
  const dispatch = useDispatch();
  const [contacts, setContacts] = useState([]);
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const { user } = useSelector((state) => state.users) || {};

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
      getContacts();
    }
  }, [project, filters]);

  const getContacts = async () => {
    try {
      dispatch(setLoading(true));
      const response = await GetAllContacts({
        project: project?._id,
        gender: filters.gender !== "all" ? [filters.gender] : undefined, // Filter by gender if not "all"
      });
      dispatch(setLoading(false));
      if (response.success) {
        setContacts(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  const handleAddContact = () => {
    setShowAddContactModal(true);
  };

  const columns = [
    {
      title: "First Name",
      dataIndex: "contactFirstName",
      render: (text, record) => record.contactFirstName,
    },
    {
      title: "Last Name",
      dataIndex: "contactLasttName",
      render: (text, record) => record.contactLastName,
    },
    {
      title: "Gender",
      dataIndex: "gender",
      render: (text, record) => {
        // Parse the gender value as JSON to remove the square brackets and double quotes
        const genderValue = JSON.parse(record.gender[0]);
        return genderValue;
      },
    },
    {
      title: "Owner",
      dataIndex: "createdBy",
      render: (text, record) =>
        record?.createdBy?.firstName + " " + record?.createdBy?.lastName,
    },
    {
      title: "Assigned To",
      dataIndex: "assignedTo",
      render: (text, record) =>
        record?.assignedTo?.firstName + " " + record?.assignedTo?.lastName,
    },
    {
      title: "Assigned On",
      dataIndex: "createdAt",
      render: (text, record) => getDateFormat(text),
    },
    {
      title: "Source",
      dataIndex: "contactSource",
      render: (text, record) => record.contactSource,
    },
    {
      title: "Phone",
      dataIndex: "phoneNumbers",
      render: (phoneNumbers, record) => {
        // Parse the inner array of phone numbers
        const parsedPhoneNumbers = phoneNumbers.map((numString) =>
          JSON.parse(numString)
        );

        // Display only the first phone number if it exists
        if (
          parsedPhoneNumbers &&
          parsedPhoneNumbers.length > 0 &&
          parsedPhoneNumbers[0].length > 0
        ) {
          return parsedPhoneNumbers[0][0];
        } else {
          return "";
        }
      },
    },

    {
      title: "Email",
      dataIndex: "contactEmail",
      render: (text, record) => record.contactEmail,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button type="primary" icon={<UserAddOutlined />} />
          <NavLink to={`/contact/detail/${projectId}/${record._id}`}>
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
    getContacts();
  }, [filters]);

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="sidebar border border-right col-md-3 col-lg-2 p-0 bg-body-tertiary">
            <Sidebar projectId={projectId} />
          </div>
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
              <h1 className="h2">Contact Module</h1>
              <div className="btn-toolbar mb-2 mb-md-0">
                <Button
                  type="primary"
                  className="d-flex align-items-center gap-1 me-3"
                  onClick={handleAddContact}
                >
                  <PlusOutlined />
                  Add Contact
                </Button>
                <Button
                  type="default"
                  className="dropdown-toggle d-flex align-items-center gap-1 me-3"
                  onClick={() => setShowFilterModal(true)}
                >
                  <i className="bi bi-list-task"></i>
                  Filter Contacts
                </Button>

                <div className="btn-group me-2">
                  <Button type="default">Import</Button>
                  <Button type="default">Export</Button>
                </div>
              </div>
            </div>
            <h2 className="mt-5">All Contact</h2>
            <div className="table-responsive">
              <AntTable
                columns={columns}
                project={projectId}
                dataSource={contacts}
                rowSelection={rowSelection}
              />
            </div>
            <AddContactModal
              showModal={showAddContactModal}
              handleClose={() => setShowAddContactModal(false)}
              project={project}
              reloadData={getContacts}
              initailContact={contact}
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
                    getContacts(); // Fetch tasks with updated filters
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
                    <span>Gender</span>
                    <Select
                      defaultValue="all"
                      style={{ width: 120 }}
                      onChange={(value) =>
                        setFilters({ ...filters, gender: value })
                      }
                    >
                      <Option value="all">All</Option>
                      <Option value="male">Male</Option>
                      <Option value="female">Female</Option>
                      <Option value="other">Other</Option>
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
    </>
  );
};

export default Contact;
