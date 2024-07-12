import React from 'react';

const MessageParser = ({ children, actions }) => {
  const parse = (message) => {
    const lowerCaseMessage = message.toLowerCase();

    if (lowerCaseMessage.includes('hello')) {
      actions.handleOptions();
    } else if (lowerCaseMessage.includes('full name')) {
      actions.handleFullName();
    } else if (lowerCaseMessage.includes('email and phone number')) {
      actions.handleEmailAndPhone();
    } else if (lowerCaseMessage.includes('onboarding')) {
      actions.handleUserOption('onboarding');
    } else if (lowerCaseMessage.includes('customer service')) {
      actions.handleUserOption('customer service');
    } else if (lowerCaseMessage.includes('product documentation')) {
      actions.handleUserOption('product documentation');
    } else if (lowerCaseMessage.includes('yes')) {
      actions.handleMoreQuestions('yes');
    } else if (lowerCaseMessage.includes('no')) {
      actions.handleMoreQuestions('no');
    }
  };

  return (
    <div>
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, {
          parse: parse,
          actions,
        });
      })}
    </div>
  );
};

export default MessageParser;
