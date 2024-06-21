import React, { useState, useEffect } from 'react';
import { Steps } from 'antd';
import { GetAllPipelines} from '../../apicalls/pipeline';
import { useDispatch } from 'react-redux';
import { setLoading } from "../../redux/loadersSlice";
import toast from "react-hot-toast";
import { useParams } from 'react-router-dom';
import { GetProjectById } from '../../apicalls/projects';

const Pipeline = () => {
  const { projectId } = useParams();
  const [projectPipelines, setProjectPipelines] = useState([]);
  const [project, setProject] = useState(null);
  const dispatch = useDispatch();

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

  useEffect(() => {
    const fetchPipelines = async () => {
      try {
        if (!project) return;
        dispatch(setLoading(true));
        const response = await GetAllPipelines({ project: project._id });
        if (response.success) {
          setProjectPipelines(response.data);
        } else {
          throw new Error(response.message);
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error(error.message);
      }
    };

    if (project) {
      fetchPipelines();
    }
  }, [dispatch, project]);

  if (projectPipelines.length === 0) {
    return <p>Loading pipeline data...</p>;
  }

  // Sort pipelines by progressPercentage from lowest to highest
  const sortedPipelines = projectPipelines.slice().sort((a, b) => a.progressPercentage - b.progressPercentage);

  const steps = sortedPipelines.map((pipeline, index) => {
    let status = 'process';
    if (pipeline.progressPercentage === 100) {
      status = 'finish';
    } else if (index === 0) {
      status = 'wait';
    }

    return {
      title: pipeline.pipelineName,
      description: pipeline.progressPercentage ? `${pipeline.progressPercentage}%` : '',
      status,
    };
  });

  // Custom CSS for connecting lines
  const stepLines = steps.map((step, index) => {
    if (index === 0) return null; // No line before the first step
    const lineStyle = {
      height: '20px', // Adjust based on your design
      margin: '0 4px', // Adjust spacing between steps
    };
    return <div key={index} style={lineStyle}></div>;
  });

  return (
    <div className='container shadow'>
      <p>Pipeline Steps</p>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Steps current={steps.findIndex(step => step.status === 'process')} direction="horizontal">
          {steps.map((step, index) => (
            <Steps.Step
            className='fs-2 display-8'
              key={index}
              title={step.title}
              description={step.description}
              status={step.status}
              icon={step.status === 'finish' ? <span>&#10003;</span> : null}
            />
          ))}
        </Steps>
        {stepLines}
      </div>
    </div>
  );
};

export default Pipeline;
