import React, { useState } from "react";
import { Button, Input } from "antd";

const CustomMessage = ({ payload }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleNextStep = () => {
    payload.actions.handleNextStep(fullName, email, phone);
  };

  switch (payload.type) {
    case "options":
      return (
        <div>
          <Button
            type="primary"
            onClick={() => payload.actions.handleUserOption("onboarding")}
          >
            Onboarding
          </Button>
          <Button
            type="primary"
            onClick={() => payload.actions.handleUserOption("customer service")}
          >
            Customer Service
          </Button>
          <Button
            type="primary"
            onClick={() =>
              payload.actions.handleUserOption("product documentation")
            }
          >
            Product Documentation
          </Button>
        </div>
      );
    case "fullNameInput":
      return (
        <div>
          <Input
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{ marginBottom: "8px" }}
          />
          <Button
            type="primary"
            onClick={() => payload.actions.handleEmailAndPhone()}
          >
            Next
          </Button>
        </div>
      );
    case "emailPhone":
      return (
        <div>
          <Input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginBottom: "8px" }}
          />
          <Input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ marginBottom: "8px" }}
          />
          <Button type="primary" onClick={handleNextStep}>
            Next
          </Button>
        </div>
      );
    case "moreQuestions":
      return (
        <div>
          <Button
            type="primary"
            onClick={() => payload.actions.handleMoreQuestions("yes")}
          >
            Yes
          </Button>
          <Button
            type="primary"
            onClick={() => payload.actions.handleMoreQuestions("no")}
          >
            No
          </Button>
        </div>
      );
    default:
      return null;
  }
};

export default CustomMessage;
