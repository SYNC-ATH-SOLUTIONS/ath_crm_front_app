import React, { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Upload,
  Button,
  Row,
  Col,
  Typography,
  Space,
  Card,
} from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { UpdateProduct, DeleteProductImage } from "../../apicalls/product";
import { toast } from "react-hot-toast";
import { GetAllCategories } from "../../apicalls/category";
import { GetAllDiscounts } from "../../apicalls/discount";
import { setLoading } from "../../redux/loadersSlice";
import { useDispatch, useSelector } from "react-redux";
import { GetProjectById } from "../../apicalls/projects";
import { useParams } from "react-router-dom";

const { Option } = Select;
const { Text } = Typography;

const EditProductModal = ({ showModal, handleClose, reloadData, product }) => {
  const [form] = Form.useForm();
  const { projectId } = useParams();
  const [categories, setCategories] = useState([]);
  const [discounts, setDiscounts] = useState([]);
  const [files, setFiles] = useState([]);
  const [images, setImages] = useState([]);
  const dispatch = useDispatch();
  const [project, setProject] = useState(null);
  const { user } = useSelector((state) => state.users);
  const [products, setProducts] = useState([]);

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

  const fetchCategories = async () => {
    try {
      const response = await GetAllCategories({ project: project?._id });
      if (response.success) {
        setCategories(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  const fetchDiscounts = async () => {
    try {
      const response = await GetAllDiscounts({ project: project?._id });
      if (response.success) {
        setDiscounts(response.data);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  
  useEffect(() => {
    if (project) {
      fetchCategories();
      fetchDiscounts();
    }
  }, [project]);
  

  useEffect(() => {
    if (product) {
      form.setFieldsValue({
        productName: product.productName,
        quantity: product.quantity,
        price: product.price,
        productSize: product.productSize,
        productColor: product.productColor,
        categories: product.categories.map((category) => category._id),
        discounts: product.discounts.map((discount) => discount._id),
        productDescription: product.productDescription,
      });

      setImages(product.attachments || []);
    }
  }, [form, product]);
  

  const onFinish = async (values) => {
    try {
      console.log("Updating product...");

      const formData = new FormData();
      const categories = Array.isArray(values.categories) ? values.categories : [values.categories];
      const discounts = Array.isArray(values.discounts) ? values.discounts : [values.discounts];

      formData.append("categories", JSON.stringify(categories));
      formData.append("discounts", JSON.stringify(discounts));

      Object.entries(values).forEach(([key, value]) => {
        if (key !== "categories" && key !== "discounts") {
          formData.append(key, value);
        }
      });

      formData.append('updatedBy', user._id); // Set the updatedBy field
      files.forEach((file) => formData.append("attachments", file));

      console.log("Submitting form data:", formData); // Log the form data before sending

      const response = await UpdateProduct(product._id, formData);
      if (response.success) {
        console.log("Product updated successfully:", response); // Log the success response
        toast.success("Product updated successfully!");
        setProducts()
        handleClose();
        reloadData();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Error updating product:", error); // Log the error
      toast.error(error.message);
    }
  };

  const handleBeforeUpload = (file) => {
    setFiles((prevFiles) => [...prevFiles, file]);
    return false; // Prevent automatic upload
  };

  const handleRemove = (file) => {
    setFiles((prevFiles) => prevFiles.filter((f) => f.uid !== file.uid));
  };

  const handleDeleteImage = async (index) => {
    const imageToDelete = images[index];
    try {
      await DeleteProductImage(product._id, imageToDelete);
      setImages((prevImages) => prevImages.filter((_, i) => i !== index));
      toast.success("Image deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete image");
    }
  };

  return (
    <Modal
      title="Edit Product"
      visible={showModal}
      onCancel={handleClose}
      onOk={() => form.submit()}
      width={800}
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Product Name"
              name="productName"
              rules={[
                { required: true, message: "Please enter product name!" },
              ]}
            >
              <Input placeholder="Product name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Product Quantity"
              name="quantity"
              rules={[
                { required: true, message: "Please enter product quantity!" },
              ]}
            >
              <Input placeholder="Product quantity" type="number" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Product Price"
              name="price"
              rules={[
                { required: true, message: "Please enter product price!" },
              ]}
            >
              <Input placeholder="Product price" type="number" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Product Size"
              name="productSize"
              rules={[
                { required: true, message: "Please enter product size!" },
              ]}
            >
              <Input placeholder="Product size" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Product Color"
              name="productColor"
              rules={[
                { required: true, message: "Please enter product color!" },
              ]}
            >
              <Input placeholder="Product color" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Discounts" name="discounts">
              <Select mode="multiple" placeholder="Select discounts">
                {discounts.map((discount) => (
                  <Option key={discount._id} value={discount._id}>
                    {discount.discountCode} ({discount.discountPercentage}%)
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Categories"
              name="categories"
              rules={[{ required: true, message: "Please select categories!" }]}
            >
              <Select mode="multiple" placeholder="Select categories">
                {categories.map((category) => (
                  <Option key={category._id} value={category._id}>
                    {category.categoryName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={16}>
          <Col span={24}>
            <Form.Item
              label="Description"
              name="productDescription"
              rules={[{ required: true, message: "Please enter description!" }]}
            >
              <Input.TextArea rows={4} placeholder="Product description" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item label="Upload Images">
          <Upload
            listType="picture-card"
            fileList={files}
            beforeUpload={(file) => {
              handleBeforeUpload(file);
              return false; // Prevent automatic upload
            }}
            onRemove={handleRemove}
          >
            {(files && files.length >= 8) || files === undefined ? null : (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 }}>Select Files</div>
              </div>
            )}
          </Upload>
          {(images && images.length > 0) || images === undefined ? (
            <div>
              <Text>Images</Text>
              <Space wrap style={{ marginTop: 10 }}>
                {images.map((image, index) => (
                  <Card
                    key={index}
                    hoverable
                    cover={
                      <img
                        src={image}
                        alt={`image-${index}`}
                        style={{ width: "100%", height: "100%" }}
                      />
                    }
                    actions={[
                      <Button
                        danger
                        shape="circle"
                        icon={<DeleteOutlined />}
                        size="small"
                        onClick={() => handleDeleteImage(index)}
                      />,
                    ]}
                    style={{ width: 120, height: 120, position: "relative" }}
                  />
                ))}
              </Space>
            </div>
          ) : null}
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditProductModal;
