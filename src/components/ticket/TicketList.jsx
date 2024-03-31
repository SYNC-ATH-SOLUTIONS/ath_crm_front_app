import React from 'react';
import { Table as AntTable, Space, Tag, Button } from 'antd';
import { NavLink, useParams } from 'react-router-dom';
import { EyeOutlined, UserAddOutlined, FacebookOutlined, InstagramOutlined, TikTokOutlined, GlobalOutlined, WhatsAppOutlined, TwitterOutlined } from '@ant-design/icons';

const { Column } = AntTable;

const TicketList = ({ tickets }) => {
  const { projectId } = useParams();
  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
    },
  };

  return (
    <AntTable
      dataSource={tickets.map(ticket => ({ ...ticket, key: ticket.id }))} // Ensure each ticket has a unique 'key' property
      pagination={false}
      rowKey="id" // Assuming 'id' is the unique identifier for each ticket
      rowSelection={rowSelection}
    >
      <Column title="Ticket ID" dataIndex="id" key="id" />
      <Column title="Customer Name" dataIndex="customerName" key="customerName" />
      <Column title="Subject" dataIndex="subject" key="subject" />
      <Column
        title="Source"
        dataIndex="source"
        key="source"
        render={(source) => {
          let icon;
          switch (source.toLowerCase()) {
            case 'facebook':
              icon = <FacebookOutlined />;
              break;
            case 'instagram':
              icon = <InstagramOutlined />;
              break;
            case 'tiktok':
              icon = <TikTokOutlined />;
              break;
            case 'website':
              icon = <GlobalOutlined />;
              break;
              case 'whatsapp':
                icon = <WhatsAppOutlined />;
                break;
                case 'x':
                icon = <TwitterOutlined />;
                break;
            default:
              icon = null;
          }
          return (
            <Space>
              {icon} {/* Render the icon */}
              {source} {/* Render the source name */}
            </Space>
          );
        }}
      />
      <Column
        title="Status"
        dataIndex="status"
        key="status"
        render={status => (
          <Tag color={status === 'Open' ? 'green' : status === 'Closed' ? 'red' : 'orange'} key={status}>
            {status.toUpperCase()}
          </Tag>
        )}
      />
      <Column
        title="Action"
        key="action"
        render={(text, record) => (
          <Space size="middle">
            <Button type="primary" icon={<UserAddOutlined />} />
            <NavLink to={`/ticket/detail/${projectId}`}> 
              <Button type="danger" icon={<EyeOutlined />} />
            </NavLink>
          </Space>
        )}
      />
    </AntTable>
  );
};

export default TicketList;
