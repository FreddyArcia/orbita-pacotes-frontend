import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
// import { Connector } from './hooks/mqtt-react-hooks/'

import "./index.css";

declare global {
  function render(): void;
}

globalThis.render = () => {
  // const mqttBroker = `ws://${window.location.host}/mqtt`;
  // console.log("mqttBroker", mqttBroker);
  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    // <Connector brokerUrl={mqttBroker} options={
    //   {
    //     clientId: `mqttjs_ + ${Math.random().toString(16)}`,
    //     keepalive: 60,
    //     protocolId: 'MQTT',
    //     protocolVersion: 4,
    //     clean: true,
    //     reconnectPeriod: 1000,
    //     connectTimeout: 30 * 1000,
    //     // will: {
    //     //   topic: `WillMsg/mqttjs_ + ${Math.random().toString(16)}`,
    //     //   payload: 'Connection Closed abnormally..!',
    //     //   qos: 0,
    //     //   retain: false
    //     // },
    //     rejectUnauthorized: false
    //   }
    //   }>
    <React.StrictMode>
      <App />
    </React.StrictMode>
    // </Connector>
  );
}
if (import.meta.env.MODE === "development") {
  console.log("Running in development mode");
  console.log("Start Render App");
  globalThis.render()
}