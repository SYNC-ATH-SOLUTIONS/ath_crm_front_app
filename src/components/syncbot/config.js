import {
  createChatBotMessage,
} from 'react-chatbot-kit';
import CustomMessage from './CustomMessage';

const botName = 'DocsBot';

const config = {
  botName: botName,
  initialMessages: [
    createChatBotMessage('Hello how can I help you today?', {
      widget: 'options',
    }),
  ],
  customStyles: {
    botMessageBox: {
      backgroundColor: '#376B7E',
    },
    chatButton: {
      backgroundColor: '#5ccc9d',
    },
  },
  state: {},
  customComponents: {},
  widgets: [
    {
      widgetName: 'options',
      widgetFunc: (props) => <CustomMessage {...props} payload={{ type: 'options', actions: props.actions }} />,
    },
    {
      widgetName: 'fullNameInput',
      widgetFunc: (props) => <CustomMessage {...props} payload={{ type: 'fullNameInput', actions: props.actions }} />,
    },
    {
      widgetName: 'emailPhone',
      widgetFunc: (props) => <CustomMessage {...props} payload={{ type: 'emailPhone', actions: props.actions }} />,
    },
    {
      widgetName: 'moreQuestions',
      widgetFunc: (props) => <CustomMessage {...props} payload={{ type: 'moreQuestions', actions: props.actions }} />,
    },
  ],
};

export default config;
