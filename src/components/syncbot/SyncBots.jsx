import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { GetProjectById } from "../../apicalls/projects";
import { ChatBotInteract } from "../../apicalls/chatbot";
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import EmbeddedChatbot from "../../components/syncbot/EmbeddedChatbot";
import { CreateLead } from "../../apicalls/lead";


const SyncBots = () => {
  const dispatch = useDispatch();
  const { projectId } = useParams();
  const { buttonLoading } = useSelector((state) => state.loaders);
  const [projectMembers, setProjectMembers] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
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

  const sendMessage = async () => {
    try {
      setLoading(true);
      console.log("Sending message to chatbot with input:", input);
      const response = await ChatBotInteract({
        projectId,
        message: input,
        session,
      });
  
      if (!response.success) {
        throw new Error(response.message);
      }
  
      // Check if all required fields are present in response.data
      const requiredFields = ["name", "email", "phoneNumber", "subject"];
      const collectedFields = requiredFields.every(
        (field) => response.data[field] && response.data[field].trim() !== ""
      );
  
      if (collectedFields) {
        // Create lead based on collected responses
        const leadData = {
          leadCustomerName: response.data.name,
          leadEmail: response.data.email,
          leadPhoneNumber: response.data.phoneNumber,
          leadSubject: response.data.subject,
        };
  
        console.log("Creating lead with data:", leadData);
        const leadResponse = await CreateLead(leadData);
        if (leadResponse.success) {
          console.log("Lead created successfully:", leadResponse);
          toast.success("Lead created successfully based on chatbot interaction");
        } else {
          throw new Error(leadResponse.message);
        }
      } else {
        toast.warning("Please complete all required fields to create a lead.");
      }
    } catch (error) {
      console.error("Failed to interact with chatbot or create lead:", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  
  

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-8">
          <div className="chat-container">
            <EmbeddedChatbot
              projectId={projectId}
              messages={messages}
              input={input}
              setInput={setInput}
              session={session}
              sendMessage={sendMessage}
              loading={loading || buttonLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SyncBots;
