import React, { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Upload,
  message,
  Space,
  Row,
  Col,
} from "antd";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { setLoading } from "../../redux/loadersSlice";
import { CreateContact } from "../../apicalls/contact";
import { useDispatch, useSelector } from "react-redux";
import { AddNotification } from "../../apicalls/notifications";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { GetProjectById } from "../../apicalls/projects";
import { getAntdFormInputRules } from "../../utils/helpers";
import CountryRegionSelector from "react-country-region-selector";
import { CountryDropdown, RegionDropdown } from "react-country-region-selector";

const { Option } = Select;

const AddContactModal = ({
  showModal,
  reloadData,
  initialContact,
  handleClose,
}) => {
  const { projectId, contactId } = useParams();
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.users) || {};
  const [project, setProject] = useState(null);
  const [projectMembers, setProjectMembers] = useState(null);
  const [assignedToId, setAssignedToId] = useState(null);
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");

  useEffect(() => {
    if (initialContact) {
      setImages(initialContact.attachments || []);
    }
  }, [initialContact]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(setLoading(true));
        const projectResponse = await GetProjectById(projectId);
        if (projectResponse.success) {
          setProject(projectResponse.data);
          setProjectMembers(projectResponse.data.members);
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

  const validateAssignedTo = () => {
    if (projectMembers && assignedToId) {
      return projectMembers.some(
        (member) =>
          member.user._id === assignedToId &&
          (member.role === "owner" ||
            member.role === "Admin" ||
            member.role === "Employee")
      );
    }
    return false;
  };

  const deleteImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const onFinish = async (values) => {
    try {
      dispatch(setLoading(true));

      const {
        contactFirstName,
        contactLastName,
        gender,
        contactEmail,
        contactAddress,
        contactSource,
        occupation,
        phoneNumbers,
        additionalPhoneNumbers,
        assignedTo,
      } = values;

      const selectedGender = values.gender[0]; // Get the selected gender value from the form
      const genderMap = {
        male: "male",
        female: "female",
        others: "others",
      };

      let contactId = null;
      if (initialContact) {
        contactId = initialContact._id;
      }

      const formData = new FormData();
      formData.append("contactFirstName", contactFirstName);
      formData.append("contactLastName", contactLastName);
      formData.append("contactSource", contactSource);
      formData.append("gender", genderMap[selectedGender]); // Map selected value to enum value and append to form data
      formData.append("contactEmail", contactEmail);
      formData.append("contactAddress", contactAddress);
      formData.append("project", project._id);
      formData.append("occupation", occupation);
      formData.append("location[state]", state);
      formData.append("location[country]", country);

      formData.append(
        "phoneNumbers",
        JSON.stringify([phoneNumbers, additionalPhoneNumbers])
      ); // Combine primary and additional phone numbers
      formData.append("assignedTo", assignedTo);
      formData.append("createdBy", user._id);
      formData.append("contactId", contactId);

      files.forEach((file, index) => {
        formData.append(`files`, file.originFileObj); // Use originFileObj to append File object
      });

      const response = await CreateContact(formData);

      if (response.success) {
        AddNotification({
          title: `You have been assigned a new contact "${contactFirstName} ${contactLastName}" in ${project.name}`,
          user: assignedTo,
          onClick: `/contact/detail/${projectId}/${response.data._id}`,
          description: `Please reach out to the contact via ${phoneNumbers}`,
          contactFirstName: contactFirstName,
        });

        reloadData();
        toast.success(response.message);
        handleClose();
      } else {
        toast.error(response.message);
      }

      dispatch(setLoading(false));
    } catch (error) {
      console.error("Error:", error);
      dispatch(setLoading(false));
      toast.error(error.message);
    }
  };

  return (
    <Modal
      title="Add Contact"
      visible={showModal}
      onCancel={handleClose}
      footer={[
        <Button key="back" onClick={handleClose}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={() => form.submit()}>
          Save Changes
        </Button>,
      ]}
    >
      <Form
        form={form}
        onFinish={onFinish}
        labelCol={{ span: 24 }} // Set labelCol to occupy the full width
      >
        <>
          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>First Name</span>}
                name="contactFirstName"
                className="form-col"
                rules={[{ required: true, message: "Please enter first name" }]}
              >
                <Input style={{ width: "170px" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Last Name</span>}
                name="contactLastName"
                className="form-col"
                rules={[{ required: true, message: "Please enter last name" }]}
              >
                <Input style={{ width: "170px" }} />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Source</span>}
                name="contactSource"
                className="form-col"
                rules={[
                  {
                    required: true,
                    message: "Please select contact source!",
                  },
                ]}
              >
                <Input style={{ width: "170px" }} />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Gender"
                name="gender"
                rules={[{ required: true, message: "Please select a gender" }]}
              >
                <Select
                  style={{ width: "170px" }}
                  placeholder="Gender"
                  options={[
                    { value: "male", label: "Male" },
                    { value: "female", label: "Female" },
                    { value: "others", label: "Others" },
                  ]}
                  onChange={(value) => form.setFieldsValue({ gender: [value] })} // Set the selected value in form values
                />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Email Address</span>}
                name="contactEmail"
                className="form-col"
                rules={[
                  {
                    type: "email",
                    message: "Please enter a valid email address!",
                  },
                  {
                    required: true,
                    message: "Please enter customer email!",
                  },
                ]}
              >
                <Input
                  type="email"
                  placeholder="Email"
                  style={{ width: "170px" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Phone number</span>}
                name="phoneNumbers" // Corrected name
                className="form-col"
                rules={[
                  { required: true, message: "Please enter phone number!" },
                ]}
              >
                <Input placeholder="Phone Number" style={{ width: "170px" }} />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Country</span>}
                name={["location", "country"]} // Update the name to match the nested field directly
                className="form-col"
                rules={[{ required: true, message: "Country is required" }]}
              >
                <CountryDropdown
                  value={country}
                  onChange={(val) => setCountry(val)}
                  style={{ width: "170px" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>State</span>}
                name={["location", "state"]} // Update the name to match the nested field directly
                className="form-col"
                rules={[{ required: true, message: "State is required" }]}
              >
                <RegionDropdown
                  country={country}
                  value={state}
                  onChange={(val) => setState(val)}
                  style={{ width: "170px" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Mobile number</span>}
                name="additionalPhoneNumbers"
                className="form-col"
              >
                <Input
                  placeholder="Additional Phone Number"
                  style={{ width: "170px" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label="Assign To"
                name="assignedTo"
                rules={[
                  { required: true, message: "Please select a user!" },
                  {
                    validator: (_, value) =>
                      validateAssignedTo()
                        ? Promise.resolve()
                        : Promise.reject(
                            "Invalid user or not a project member with owner, admin, or employee role"
                          ),
                  },
                ]}
              >
                <Select
                  placeholder="Assign to"
                  onChange={(value) => setAssignedToId(value)}
                >
                  {projectMembers?.map((member) => (
                    <Option key={member.user._id} value={member.user._id}>
                      {`${member.user.firstName} ${member.user.lastName}`}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Occupation</span>}
                name="occupation" // Corrected name
                className="form-col"
                rules={[
                  {
                    required: true,
                    message: "Occupation is required",
                  },
                ]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Enter contact occupation"
                  style={{ width: "400px" }}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Address</span>}
                name="contactAddress" // Corrected name
                className="form-col"
                rules={[
                  {
                    required: true,
                    message: "Address is required",
                  },
                ]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Enter contact address"
                  style={{ width: "400px" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col span={16}>
              <Form.Item
                label={<span style={{ fontSize: "12px" }}>Attachments</span>}
              >
                <div>
                  {images.map((image, index) => (
                    <span key={index}>
                      <img
                        src={image}
                        alt="Selected"
                        style={{ maxWidth: "50%", marginTop: "10px" }}
                      />
                      <DeleteOutlined onClick={() => deleteImage(index)} />
                    </span>
                  ))}
                </div>
                <Upload
                  name="files" // Ensure this matches the field name expected by the backend
                  showUploadList={false}
                  onChange={(info) => {
                    const fileList = info.fileList;
                    setFiles(fileList); // Update the files state
                    setImages(
                      fileList.map((file) =>
                        URL.createObjectURL(file.originFileObj)
                      )
                    ); // Use originFileObj for preview URL
                  }}
                  multiple={true} // Allow multiple file uploads
                >
                  <Button icon={<PlusOutlined />} />
                </Upload>
              </Form.Item>
            </Col>
          </Row>
        </>
      </Form>
    </Modal>
  );
};

export default AddContactModal;
