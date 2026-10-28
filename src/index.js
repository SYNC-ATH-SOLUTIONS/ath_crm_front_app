import React from "react";
import ReactDOM from "react-dom/client";
import "./global.css";
import App from "./App";
import { ConfigProvider } from "antd";


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(

<>

   <ConfigProvider prefixCls="custom" >
      <App />
    </ConfigProvider>
    </>

);
