import React from 'react';
import {  Table as AntTable, Space, Tag, Button } from 'antd';
import { NavLink } from 'react-router-dom';
import { EyeOutlined, UserAddOutlined } from '@ant-design/icons';

const { Column } = AntTable;

const TicketList = ({ tickets }) => {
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
          title="Status"
          dataIndex="status"
          key="status"
          render={status => (
            <Tag color={status === 'Open' ? 'blue' : 'green'} key={status}>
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
              <NavLink to='/ticket/detail'>
                <Button type="danger" icon={<EyeOutlined />} />
              </NavLink>
            </Space>
          )}
        />
      </AntTable>
    );
  };
  
  
export default TicketList;
