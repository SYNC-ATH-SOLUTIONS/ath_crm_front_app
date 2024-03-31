import React from 'react';
import { Card, Row, Col } from 'antd';
import { getDateFormat } from '../../utils/helpers';

const UserDetailsCard = ({ project, currentUserRole}) => {
  console.log("Project object:", project);
  return (
    <Card>
      <div>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>
          {project?.name}
        </h1>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>{project?.description}</p>
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', color: '#000', marginRight: '5px' }}>Role:</span>
              <span>{currentUserRole}</span>
              
            </div>
          </Col>
          <Col span={12}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', marginRight: '5px' }}>Created At:</span>
              <span>{getDateFormat(project?.createdAt)}</span>
            </div>
          </Col>
          <Col span={24}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', marginRight: '5px' }}>Created By:</span>
              <span>{project?.owner?.firstName} {project?.owner?.lastName}</span>
            </div>
          </Col>
        </Row>
      </div>
    </Card>
  );
};

export default UserDetailsCard;
