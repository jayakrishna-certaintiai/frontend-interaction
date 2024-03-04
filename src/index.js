import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { NotificationProvider } from "./context/NotificationContext";
import { AuthProvider } from "./context/AuthProvider";
import { ClientProvider } from "./context/ClientContext";
import { ProjectProvider } from "./context/ProjectContext";
import { DocumentProvider } from "./context/DocumentContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import { TimesheetProvider } from "./context/TimesheetContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ClientProvider>
          <TimesheetProvider>
            <PortfolioProvider>
              <ProjectProvider>
                <DocumentProvider>
                  <NotificationProvider>
                    <App />
                  </NotificationProvider>
                </DocumentProvider>
              </ProjectProvider>
            </PortfolioProvider>
          </TimesheetProvider>
        </ClientProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
