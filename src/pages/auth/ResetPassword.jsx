import React from "react";
import "./auth.css";
import { Button, Form, Input } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { getAntdFormInputRules } from "../../utils/helpers";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const { buttonLoading } = useSelector((state) => state.loaders);
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const onFinish = async () => {
    try {
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="container col-xl-10 col-xxl-8 px-4 py-5">
        <div className="row align-items-center g-lg-5 py-5">
          <div className="col-lg-7 text-center text-lg-start">
            <h1 className="display-5 fw-bold lh-1 text-body-emphasis mb-3">
              Reset your password
            </h1>
            <p className="col-lg-10 fs-4">
           One more step and you 
            </p>
          </div>
          <div className="col-md-10 mx-auto col-lg-5">
            <Form
              className="p-4 p-md-5 border rounded-3 bg-body-transparent bg-transparent shadow"
              onFinish={onFinish}
            >
             <div className="form-floating mb-3">
                <Form.Item
                  name="password"
                  label="New Password"
                  rules={getAntdFormInputRules}
                >
                  <Input.Password placeholder="Password" />
                </Form.Item>
              </div>

              <div className="form-floating mb-3">
                <Form.Item
                  name="password"
                  label="Confirm Password"
                  rules={getAntdFormInputRules}
                >
                  <Input.Password placeholder="Password" />
                </Form.Item>
              </div>

              <div className="d-flex justify-content-center ">
                <Button
                  type="primary"
                  className="btn-lg"
                  htmlType="submit"
                  loading={buttonLoading}
                >
                  {buttonLoading ? "loading" : "Reset"}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
