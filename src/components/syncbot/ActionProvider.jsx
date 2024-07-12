import React, { useState } from "react";

const ActionProvider = ({ createChatBotMessage, setState, children }) => {
  const [userOption, setUserOption] = useState(null);

  const handleOptions = () => {
    const botMessage = createChatBotMessage("Hello how can I help you today?", {
      widget: "options",
    });

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleFullName = () => {
    const botMessage = createChatBotMessage("Please your full name?", {
      widget: "fullNameInput",
    });

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleEmailAndPhone = () => {
    const botMessage = createChatBotMessage(
      "Please enter your email and phone number.",
      {
        widget: "emailPhone",
      }
    );

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleUserOption = (option) => {
    setUserOption(option);
    handleFullName();
  };

  const handleNextStep = (name, email, phone) => {
    switch (userOption) {
      case "onboarding":
        handleOnboarding();
        break;
      case "customer service":
        handleCustomerService();
        break;
      case "product documentation":
        handleProductDocumentation();
        break;
      default:
        break;
    }

    const botMessage = createChatBotMessage(
      "Do you have any more questions?",
      {
        widget: "moreQuestions",
      }
    );

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleOnboarding = () => {
    const botMessage = createChatBotMessage(
      "Here is a link for booking an onboarding session: [Onboarding Link](#)"
    );

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleCustomerService = () => {
    const botMessage = createChatBotMessage(
      "Please wait while we connect you to an online representative."
    );

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleProductDocumentation = () => {
    const botMessage = createChatBotMessage(
      "Here is a link to our product documentation: [Product Documentation](#)"
    );

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  const handleMoreQuestions = (answer) => {
    const botMessage =
      answer.toLowerCase() === "yes"
        ? createChatBotMessage("Please hold, our online representative will reach out to you.")
        : createChatBotMessage("Thank you!");

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, botMessage],
    }));
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, {
          actions: {
            handleOptions,
            handleFullName,
            handleEmailAndPhone,
            handleUserOption,
            handleNextStep,
            handleMoreQuestions,
          },
        });
      })}
    </div>
  );
};

export default ActionProvider;
