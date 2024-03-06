import React, { useEffect } from "react";
import { NavLink, useNavigate} from "react-router-dom";
import { message, Form, Input, Button } from "antd";
import { RegisterUser } from "../../apicalls/users";
import toast from "react-hot-toast";
import "./auth.css";


const Register = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const response = await RegisterUser(values);

      if (response.success) {
        toast.success(response.message);
        navigate('/dashboard');
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (localStorage.getItem('token')){
      navigate('/dashboard')
    }
    }, [])

  return (
    <div>
      <div className="container col-xl-10 col-xxl-8 px-4 py-5">
        <div className="row align-items-center g-lg-5 py-5">
          <div className="col-lg-7 text-center text-lg-start">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis mb-3">
              Vertically centered hero sign-up form
            </h1>
            <p className="col-lg-10 fs-4">
              Below is an example form built entirely with Bootstrap’s form
              controls. Each required form group has a validation state that can
              be triggered by attempting to submit the form without completing
              it.
            </p>
          </div>
          <div className="col-md-10 mx-auto col-lg-5">
            <Form
              name="register-form"
              className="p-4 p-md-5 border rounded-3 bg-body-tertiary"
              onFinish={onFinish}
            >
              <Form.Item
                name="firstName"
                label="First Name"
                rules={[{ required: true, message: "Please input your first name!" }]}
              >
                <Input placeholder="John" />
              </Form.Item>

              <Form.Item
                name="lastName"
                label="Last Name"
                rules={[{ required: true, message: "Please input your last name!" }]}
              >
                <Input placeholder="Doe" />
              </Form.Item>

              <Form.Item
                name="company"
                label="Company"
                rules={[{ required: true, message: "Please input your company name!" }]}
              >
                <Input placeholder="brand name .CO" />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email address"
                rules={[
                  { required: true, message: "Please input your email address!" },
                  { type: "email", message: "Please enter a valid email address!" },
                ]}
              >
                <Input placeholder="name@example.com" />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[{ required: true, message: "Please input your password!" }]}
              >
                <Input.Password placeholder="Password" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" className="w-100 btn-lg">
                  Register
                </Button>
              </Form.Item>

              <hr className="my-4" />
              <div className="text-center mx-auto">
                <small className="text-body-secondary">
                  By clicking Sign up, you agree to the terms of use.
                </small>
              </div>
              <div className="text-center mx-auto">
                <small className="text-body-secondary">
                  Already registered ?{" "}
                  <span>
                    {" "}
                    <NavLink to="/login">Login</NavLink>{" "}
                  </span>
                </small>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
