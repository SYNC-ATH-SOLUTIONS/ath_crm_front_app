import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { GetProjectById } from '../../apicalls/projects';
import { ChatBotInteract } from '../../apicalls/chatbot';
import { setLoading } from '../../redux/loadersSlice';
import toast from 'react-hot-toast';
import EmbeddedChatbot from '../../components/syncbot/EmbeddedChatbot.jsx'; // Import the EmbeddedChatbot component

const SyncBots = () => {
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const { buttonLoading } = useSelector((state) => state.loaders);
  const [projectMembers, setProjectMembers] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [session, setSession] = useState({});
  const [loading, setLoading] = useState(false);
  const [project, setProject] = useState(null);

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

  useEffect(() => {
    const initChat = async () => {
      try {
        const response = await ChatBotInteract({
          projectId,
          message: '',
          session: {},
        });
        const botMessage = response.response;
        setMessages([{ sender: 'bot', text: botMessage }]);
        setSession(response.session);
      } catch (error) {
        console.error('Error initializing chatbot:', error);
        toast.error('Failed to initialize chatbot');
      }
    };

    initChat();
  }, [projectId]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages([...messages, { sender: 'user', text: input }]);
    setLoading(true);

    try {
      const response = await ChatBotInteract({
        projectId,
        message: input,
        session,
      });

      const botMessage = response.response;
      setMessages((prevMessages) => [
        ...prevMessages,
        { sender: 'bot', text: botMessage },
      ]);
      setSession(response.session);
    } catch (error) {
      console.error('Error interacting with chatbot:', error);
      toast.error('Failed to send message');
    }

    setInput('');
    setLoading(false);
  };

  return (
    <div>
      <div style={styles.chatbotContainer}>
        <div style={styles.chatbotWindow}>
          {messages.map((message, index) => (
            <div
              key={index}
              style={{
                ...styles.chatbotMessage,
                ...(message.sender === 'user'
                  ? styles.userMessage
                  : styles.botMessage),
              }}
            >
              {message.text}
            </div>
          ))}
          {loading && (
            <div style={styles.chatbotMessage}>Typing...</div>
          )}
        </div>
        <div style={styles.chatbotInputContainer}>
          <input
            style={styles.chatbotInput}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') sendMessage();
            }}
          />
          <button
            style={styles.chatbotButton}
            onClick={sendMessage}
            disabled={loading}
          >
            Send
          </button>
        </div>
      </div>
      
      {/* Include EmbeddedChatbot component here */}
      <EmbeddedChatbot projectId={projectId} />
    </div>
  );
};

const styles = {
  chatbotContainer: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    width: '300px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    backgroundColor: '#fff',
  },
  chatbotWindow: {
    height: '200px',
    overflowY: 'scroll',
    padding: '10px',
    backgroundColor: '#f9f9f9',
  },
  chatbotMessage: {
    padding: '5px 10px',
    margin: '5px 0',
    borderRadius: '5px',
  },
  userMessage: {
    backgroundColor: '#007bff',
    color: '#fff',
    alignSelf: 'flex-end',
  },
  botMessage: {
    backgroundColor: '#e1e1e1',
    color: '#000',
    alignSelf: 'flex-start',
  },
  chatbotInputContainer: {
    display: 'flex',
  },
  chatbotInput: {
    flex: '1',
    padding: '10px',
    border: 'none',
    borderTop: '1px solid #ccc',
  },
  chatbotButton: {
    padding: '10px',
    border: 'none',
    backgroundColor: '#007bff',
    color: '#fff',
    cursor: 'pointer',
  },
};

export default SyncBots;
