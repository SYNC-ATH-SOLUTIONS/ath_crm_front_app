import React from 'react';
import { Steps } from 'antd';


const Pipeline = () => {
  return (
    <>
  <Steps
    size="small"
    current={1}
    items={[
      {
        title: 'Lead',
      },
      {
        title: 'KYC',
      },
      {
        title: 'Paid',
      },
      {
        title: 'Delivery',
      },
      {
        title: 'Installation',
      },
      {
        title: 'Onboarding',
      },
      {
        title: 'Customer Success',
      },
      {
        title: 'Deal Closed',
      },
    ]}
  />

    </>
  )
}

export default Pipeline;